import { PrismaClient } from '@prisma/client'
import jwt from 'jsonwebtoken'

import { UnauthorizedError } from '../errors'

const prisma = new PrismaClient()

export default async (req, res, next) => {
  try {
    const token = req.headers.token

    const verifiedToken = jwt.verify(token, process.env.JWT_TOKEN)
    const user = await prisma.user.findUnique({ where: { id: verifiedToken.userId }, include: { userToken: true } })

    if (!user.userToken.tokens.includes(token)) throw new UnauthorizedError()

    req.user = user
    req.currentToken = token

    next()
  } catch (err) {
    next(new UnauthorizedError())
  }
}
