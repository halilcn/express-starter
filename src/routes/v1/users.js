import { Router } from 'express'

import errorCatcher from '../../errorCatcher.js'
import auth from '../../middlewares/auth.js'
import changePasswordValidation from '../../validations/users/changePasswordValidation.js'
import forgetPasswordValidation from '../../validations/users/forgetPasswordValidation.js'
import registerValidation from '../../validations/users/registerValidation.js'
import updatePasswordValidation from '../../validations/users/updatePasswordValidation.js'
import userController from './../../controllers/userController.js'
import loginValidation from './../../validations/users/loginValidation.js'

const router = Router()

router.post('/register', registerValidation, errorCatcher(userController.register))
router.post('/login', loginValidation, errorCatcher(userController.login))
router.post('/forget-password', forgetPasswordValidation, errorCatcher(userController.forgetPassword))
router.post('/change-password', changePasswordValidation, errorCatcher(userController.changePassword))
router.post('/logout', auth, errorCatcher(userController.logout))
router.post('/delete-account', auth, errorCatcher(userController.deleteAccount))
router.get('/me', auth, errorCatcher(userController.me))
router.put('/me/password', auth, updatePasswordValidation, errorCatcher(userController.updatePassword))

export default router
