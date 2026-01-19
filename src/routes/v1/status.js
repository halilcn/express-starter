import { Router } from 'express'

import statusController from '../../controllers/statusController'
import errorCatcher from '../../errorCatcher'

const router = Router()

router.get('/', errorCatcher(statusController.index))

export default router
