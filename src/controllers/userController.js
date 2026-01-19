import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { v4 as uuidv4 } from 'uuid'

import { BadRequestError, UnauthorizedError } from '../errors'
import { renderEmailTemplate } from '../lib/email/utils'
import userService from '../services/userService'
import email from './../lib/email'

const prisma = new PrismaClient()

const handleLoginProcess = async user => {
  const userToken = user.userToken

  const newToken = jwt.sign({ userId: user.id }, process.env.JWT_TOKEN)
  const allTokens = [...userToken.tokens, newToken]
  await prisma.userToken.update({
    where: {
      id: userToken.id,
    },
    data: {
      tokens: allTokens,
    },
  })

  return newToken
}

const login = async (req, res, next) => {
  const { password, email } = req.body

  const user = await prisma.user.findUnique({ where: { email }, include: { userToken: true } })
  if (!user) throw new UnauthorizedError('Password or email is not correct')

  const isCorrectPassword = await bcrypt.compare(password, user.password)
  if (!isCorrectPassword) throw new UnauthorizedError('Password or email is not correct')

  const newToken = await handleLoginProcess(user)

  return res.json({
    status: 201,
    data: {
      token: newToken,
    },
  })
}

const register = async (req, res, next) => {
  const { name, email, phone, password } = req.body

  await userService.registerUser({
    name,
    email,
    phone,
    password,
  })

  return res.status(201).json({
    status: 201,
    data: 'User was created!',
  })
}

const logout = async (req, res, next) => {
  const userId = req.user.id

  const userToken = await prisma.userToken.findUnique({
    where: {
      userId,
    },
  })

  const updatedUserTokens = userToken.tokens.filter(token => token !== req.headers.token)
  await prisma.userToken.update({
    where: {
      userId: req.user.id,
    },
    data: {
      tokens: updatedUserTokens,
    },
  })

  return res.json({
    status: 200,
    data: 'User is logout',
  })
}

const me = async (req, res, next) => {
  const user = await prisma.user.findUnique({
    where: {
      id: req.user.id,
    },
    select: {
      id: true,
      name: true,
      phone: true,
      email: true,
      image: true,
      register_type: true,
      isSuperUser: true,
    },
  })

  return res.json({
    status: 200,
    data: {
      user,
    },
  })
}

const forgetPassword = async (req, res, next) => {
  const { email: userEmail } = req.body

  const user = await prisma.user.findUnique({
    where: {
      email: userEmail,
    },
  })
  if (!user) throw new BadRequestError('There is not an user related to the email')

  const userForget = await prisma.userForgetPassword.findFirst({
    where: {
      userId: user.id,
    },
  })
  if (userForget) {
    await prisma.userForgetPassword.delete({
      where: {
        userId: user.id,
      },
    })
  }

  const randomString = uuidv4()
  const changePasswordUrl = `${process.env.FRONTEND_BASE_URL}/change-password/${randomString}`

  await prisma.userForgetPassword.create({
    data: {
      userId: user.id,
      token: randomString,
    },
  })

  await email.sendEmail({
    to: userEmail,
    subject: 'Reset Your Password',
    html: renderEmailTemplate('userForgetPasswordTemplate', { userName: user.name, forgetPasswordUrl: changePasswordUrl }),
  })

  return res.status(201).json({
    status: 201,
    data: 'Email was sent',
  })
}

const changePassword = async (req, res, next) => {
  const { token, password } = req.body

  const userForgetPassword = await prisma.userForgetPassword.findFirst({
    where: {
      token,
    },
    include: { user: true },
  })
  if (!userForgetPassword) throw new BadRequestError('There is not an user related to this token.')

  const hashedPassword = userService.hashPassword(password)
  await prisma.user.update({
    where: {
      id: userForgetPassword.userId,
    },
    data: {
      password: hashedPassword,
    },
  })

  email.sendEmail({
    to: userForgetPassword.user.email,
    subject: 'Your Password Has Been Successfully Reset',
    html: renderEmailTemplate('userPasswordChangedTemplate'),
  })

  await prisma.userForgetPassword.delete({
    where: {
      id: userForgetPassword.id,
    },
  })

  return res.status(200).json({
    status: 200,
    data: 'Password was changed',
  })
}

const deleteAccount = async (req, res, next) => {
  return res.json({ status: 200, data: 'Account was deleted' })
}

const updatePassword = async (req, res, next) => {
  const { password, currentPassword } = req.body
  const reqUser = req.user

  const isCorrectPassword = await bcrypt.compare(currentPassword, reqUser.password)
  if (!isCorrectPassword) throw new BadRequestError('The password is not correct')

  const hashedPassword = userService.hashPassword(password)
  await prisma.user.update({
    where: {
      id: reqUser.id,
    },
    data: {
      password: hashedPassword,
      userToken: {
        update: {
          tokens: [req.currentToken],
        },
      },
    },
  })

  email.sendEmail({
    to: reqUser.email,
    subject: 'Your Password Has Been Successfully Changed',
    html: renderEmailTemplate('userPasswordUpdatedTemplate'),
  })

  return res.json({ status: 200, data: 'Password was updated' })
}

export default {
  login,
  register,
  logout,
  me,
  forgetPassword,
  changePassword,
  deleteAccount,
  updatePassword,
}
