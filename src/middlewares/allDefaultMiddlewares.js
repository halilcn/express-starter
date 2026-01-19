import * as Sentry from '@sentry/node'
import bodyParser from 'body-parser'
import cors from 'cors'

import { LANGUAGES } from '../constants'

const reqLanguageMiddleware = (req, res, next) => {
  const _acceptLanguage = req.headers['accept-language']
  const acceptLanguage = Object.values(LANGUAGES).includes(_acceptLanguage) ? _acceptLanguage : LANGUAGES.EN

  req.currentAcceptLanguage = acceptLanguage
  next()
}

export default app => {
  // Trust proxy to handle X-Forwarded-For headers correctly
  app.set('trust proxy', 1)

  app.use(Sentry.Handlers.requestHandler())
  app.use(cors())
  app.use(bodyParser.json({ limit: '50mb', extended: true }))
  app.use(reqLanguageMiddleware)
}
