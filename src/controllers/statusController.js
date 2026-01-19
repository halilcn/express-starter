const index = (req, res, next) => {
  return res.status(200).json({
    status: 200,
    data: 'API is active!',
  })
}

export default {
  index,
}
