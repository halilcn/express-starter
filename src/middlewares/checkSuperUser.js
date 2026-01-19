import errorCatcher from '../errorCatcher'
import { ForbiddenError } from '../errors'

export default errorCatcher(async (req, res, next) => {
  if (!req.user.isSuperUser) {
    throw new ForbiddenError()
  }

  next()
})
