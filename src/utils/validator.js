import { UnprocessableEntityError } from '../errors'

export default validationFunc => async (req, res, next) => {
  try {
    const validated = await validationFunc.validateAsync(req.body, {
      abortEarly: false,
    })
    req.body = validated

    next()
  } catch (err) {
    if (err.isJoi) {
      console.log('err.details', err.details)
      next(new UnprocessableEntityError(JSON.stringify(err.details)))
    }
  }
}
