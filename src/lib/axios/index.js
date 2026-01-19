import axios from 'axios'

import { BadRequestError } from '../../errors'

const sendRequest = async (payload = {}) => {
  try {
    const { data: resData, status } = await axios({
      timeout: 20000,
      ...payload,
    })

    return {
      data: resData,
      status,
    }
  } catch (err) {
    const error = {
      data: 'An error occurred while processing the request',
      res: {
        data: err?.response?.data,
        status: err?.response?.status,
      },
    }

    throw new BadRequestError(JSON.stringify(error))
  }
}

export default {
  sendRequest,
}
