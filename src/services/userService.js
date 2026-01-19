import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

import { defaultLanguage } from '../constants'
import { BadRequestError } from '../errors'
import emailLib from '../lib/email'
import { renderEmailTemplate } from '../lib/email/utils'

const prisma = new PrismaClient()

const hashPassword = password => bcrypt.hashSync(String(password), 10)

const registerUser = async user => {
  const { name, phone, email, password, language = defaultLanguage } = user

  const alreadyExistEmail = await prisma.user.count({
    where: {
      email,
    },
  })
  if (!!alreadyExistEmail) throw new BadRequestError('This user has already been added')

  const hashedPassword = hashPassword(password)

  const createdUser = await prisma.user.create({
    data: {
      password: hashedPassword,
      name,
      phone,
      email,
      language,
    },
  })

  emailLib.sendEmail({
    to: createdUser.email,
    subject: 'Welcome!',
    html: renderEmailTemplate('userCreatedTemplate', { name: createdUser.name }),
  })

  return createdUser
}

export default {
  registerUser,
  hashPassword,
}
