import fs from 'fs'

const getGlobalValues = () => ({
  appName: process.env.APP_NAME || 'Your App',
  appUrl: process.env.FRONTEND_BASE_URL || '',
  year: new Date().getFullYear(),
})

export const renderEmailTemplate = (emailTemplateName, dynamicValues = {}, configs = {}) => {
  const { shouldBeWrapped = true } = configs

  const html = fs.readFileSync(`${__dirname}/templates/${emailTemplateName}.html`, 'utf8')

  const allValues = { ...getGlobalValues(), ...dynamicValues }

  const processedHtml = Object.entries(allValues).reduce((acc, [key, value]) => {
    return acc.replaceAll(`{${key}}`, value).replaceAll(`{{${key}}}`, value)
  }, html)

  if (shouldBeWrapped) {
    const wrapperHtml = fs.readFileSync(`${__dirname}/template-wrappers/general.html`, 'utf8')
    const wrappedHtml = wrapperHtml.replace('{content}', processedHtml)

    return Object.entries(allValues).reduce((acc, [key, value]) => {
      return acc.replaceAll(`{${key}}`, value).replaceAll(`{{${key}}}`, value)
    }, wrappedHtml)
  }

  return processedHtml
}
