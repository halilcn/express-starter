import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: process.env.MAIL_PORT,
  auth: {
    user: process.env.MAIL_AUTH_USER,
    pass: process.env.MAIL_AUTH_PASS,
  },
})

const sendEmail = async (mailOptions = {}) => {
  const allMailOptions = {
    from: process.env.MAIL_FROM || 'noreply@example.com',
    ...mailOptions,
  }

  try {
    await transporter.sendMail(allMailOptions)
  } catch (err) {
    throw err
  }
}

export default {
  sendEmail,
}
