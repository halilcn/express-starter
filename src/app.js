import * as Sentry from '@sentry/node'
import express from 'express'

import bootstrap from './bootstrap'
import errorHandler from './errorHandler'
import allDefaultMiddlewares from './middlewares/allDefaultMiddlewares'
import notFoundErrorHandler from './notFoundErrorHandler'
import rateLimiter from './rateLimiter'
import router from './routes'

const app = express()

bootstrap()
allDefaultMiddlewares(app)

app.use(rateLimiter)
app.use('/', router)

app.use(Sentry.Handlers.errorHandler())
app.use(notFoundErrorHandler)
app.use(errorHandler)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Express backend listening at port: ${PORT}`))

export default app
