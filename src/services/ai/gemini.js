import { GoogleGenerativeAI } from '@google/generative-ai'
import { config } from '../../config/env.js'

class GeminiClient {
  constructor(apiKey) {
    this.genAI = new GoogleGenerativeAI(apiKey)
    this.model = this.genAI.getGenerativeModel({
      model: config.gemini.model,
    })
  }

  async generateContent(prompt, options = {}) {
    const generationConfig = {
      temperature: options.temperature || config.gemini.temperature,
      maxOutputTokens: options.maxOutputTokens || config.gemini.maxOutputTokens,
      topP: options.topP || 0.95,
      topK: options.topK || 40,
    }

    console.log('Gemini config:', generationConfig)
    console.log('Prompt length:', prompt.length)

    const result = await this.model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig,
    })

    const response = result.response
    console.log('Finish reason:', response.candidates?.[0]?.finishReason)
    console.log('Safety ratings:', response.candidates?.[0]?.safetyRatings)

    return response.text()
  }

  async generateJSON(prompt, options = {}) {
    let text = await this.generateContent(prompt, options)

    console.log('=== GEMINI RAW RESPONSE (length:', text.length, ') ===')
    // Виводимо повний текст по частинах
    for (let i = 0; i < text.length; i += 1000) {
      console.log(text.substring(i, i + 1000))
    }
    console.log('=== END RESPONSE ===')

    // Видаляємо markdown теги, якщо є
    text = text.replace(/```json\s*/g, '').replace(/```\s*/g, '')

    // Шукаємо JSON - від першої { до останньої }
    const firstBrace = text.indexOf('{')
    const lastBrace = text.lastIndexOf('}')

    if (firstBrace === -1 || lastBrace === -1 || firstBrace >= lastBrace) {
      console.error('No JSON braces found in response')
      throw new Error('No valid JSON found in response')
    }

    const jsonStr = text.substring(firstBrace, lastBrace + 1)
    console.log('Extracted JSON length:', jsonStr.length)

    try {
      const parsed = JSON.parse(jsonStr)

      // Перевіряємо що є тільки 3 потрібні страви
      const requiredKeys = ['breakfast', 'lunch', 'dinner']
      const hasRequired = requiredKeys.every(key => parsed[key])

      if (!hasRequired) {
        throw new Error('Missing required meals (breakfast, lunch, or dinner)')
      }

      // Видаляємо зайві ключі (snack1, snack2 тощо)
      const filteredMenu = {
        breakfast: parsed.breakfast,
        lunch: parsed.lunch,
        dinner: parsed.dinner
      }

      return filteredMenu
    } catch (error) {
      console.error('JSON parse error:', error.message)
      console.error('First 500 chars:', jsonStr.substring(0, 500))
      throw new Error(`Failed to parse JSON: ${error.message}`)
    }
  }
}

export const geminiClient = new GeminiClient(config.gemini.apiKey)
