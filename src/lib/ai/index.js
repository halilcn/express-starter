import OpenAI from 'openai'

const geminiAI = new OpenAI({
  apiKey: process.env.AI_GEMINI_KEY,
  baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/',
})

export const createChat = async ({ prompt, userMessage, payload = {} }) => {
  const response = await geminiAI.chat.completions.create({
    model: 'gemini-2.0-flash',
    messages: [
      { role: 'system', content: prompt },
      {
        role: 'user',
        content: userMessage,
      },
    ],
    ...payload,
  })

  return response
}
