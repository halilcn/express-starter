export default fn =>
  async (...payload) => {
    try {
      await fn(...payload)
    } catch (err) {
      const next = payload[payload.length - 1]
      next(err)
    }
  }
