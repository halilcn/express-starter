import joi from 'joi'

import validator from '../../utils/validator'

const forgetPasswordValidation = joi.object({
  email: joi.string().email().required(),
})

export default validator(forgetPasswordValidation)
