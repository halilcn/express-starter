export class CustomError extends Error {
  constructor(message) {
    super(message)
  }
}

export class BadRequestError extends CustomError {
  constructor(message = 'An error occurred') {
    super(message)
    this.status = 400
  }
}

export class UnprocessableEntityError extends CustomError {
  constructor(message) {
    super(message)
    this.status = 422
  }
}

export class UnauthorizedError extends CustomError {
  constructor(message = 'Unauthorized error') {
    super(message)
    this.status = 401
  }
}

export class NotFoundError extends CustomError {
  constructor(message = 'Not found error') {
    super(message)
    this.status = 404
  }
}

export class ForbiddenError extends CustomError {
  constructor(message = 'Permission error') {
    super(message)
    this.status = 403
  }
}
