import joi from 'joi'

import validator from '../../utils/validator'

const registerValidation = joi.object({
  name: joi.string().required(),
  password: joi.string().required(),
  email: joi.string().email().required(),
  phone: joi.string(),
})

export default validator(registerValidation)
