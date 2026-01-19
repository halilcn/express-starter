import { BadRequestError, CustomError } from './errors'

export default (err, req, res, next) => {
  const isCustomError = err instanceof CustomError

  // to see error on dev env
  if (!isCustomError && process.env.NODE_ENV === 'DEV') {
    console.log(err)
  }

  const { status, message: _message } = isCustomError ? err : new BadRequestError('An unknown error occurred')

  let message = _message
  try {
    message = JSON.parse(_message)
  } catch (err) {
    
  }

  return res.status(status).json({
    status,
    message,
  })
}
