import joi from 'joi'

import validator from '../../utils/validator'

const loginValidation = joi.object({
  email: joi.string().email().required(),
  password: joi.string().required(),
})

export default validator(loginValidation)
