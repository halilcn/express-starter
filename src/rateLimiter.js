import rateLimit from 'express-rate-limit'

const rateLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 500, // Max 500 requests per windowMs per IP
  message: {
    error: 'Too many requests sent, please try again later.',
    retryAfter: 300, // 5 minutes = 300 seconds
  },
  standardHeaders: true, // Return rate limit info in the RateLimit headers
  legacyHeaders: false, // Disable the X-RateLimit headers
})

export default rateLimiter
