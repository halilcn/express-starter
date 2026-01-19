import { Router } from 'express'

import status from './status'
import users from './users'

const router = Router()

router.use('/users', users)

router.use('/status', status)

export default router
