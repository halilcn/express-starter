import joi from 'joi'

import validator from '../../utils/validator'

const updatePasswordValidation = joi.object({
  password: joi.string().required(),
  currentPassword: joi.string().required(),
})

export default validator(updatePasswordValidation)
