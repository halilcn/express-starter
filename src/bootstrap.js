import * as Sentry from '@sentry/node'
import { configDotenv } from 'dotenv'

export default () => {
  configDotenv()

  if (process.env.NODE_ENV === 'PROD') {
    Sentry.init({
      dsn: process.env.SENTRY_DSN,
      integrations: [],
    })
  }
}
