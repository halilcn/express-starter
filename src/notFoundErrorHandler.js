import { NotFoundError } from './errors'

export default (req, res, next) => {
  next(new NotFoundError())
}
