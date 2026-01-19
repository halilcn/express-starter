import joi from 'joi'

import validator from '../../utils/validator'

const changePasswordValidation = joi.object({
  token: joi.string().required(),
  password: joi.string().required(),
})

export default validator(changePasswordValidation)
