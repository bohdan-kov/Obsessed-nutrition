export function handleBotError(err, ctx) {
  console.error('Bot error:', {
    error: err.message,
    stack: err.stack,
    userId: ctx.from?.id,
    chatId: ctx.chat?.id,
  })

  const userMessage = getUserErrorMessage(err)
  ctx.reply(userMessage).catch(console.error)
}

function getUserErrorMessage(err) {
  if (err.message.includes('API key') || err.message.includes('GOOGLE_API_KEY')) {
    return '❌ Помилка налаштування API. Зверніться до адміністратора.'
  }

  if (err.message.includes('quota') || err.message.includes('rate limit')) {
    return '❌ Перевищено ліміт запитів. Спробуйте через 1 хвилину.'
  }

  if (err.message.includes('Gemini') || err.message.includes('generateContent')) {
    return '❌ Проблема з AI-сервісом. Спробуйте пізніше.'
  }

  if (err.message.includes('network') || err.message.includes('fetch')) {
    return '❌ Проблема з інтернетом. Перевірте з\'єднання.'
  }

  if (err.message.includes('JSON')) {
    return '❌ Помилка обробки даних. Спробуйте ще раз.'
  }

  return '❌ Щось пішло не так. Спробуйте ще раз.'
}

export class ValidationError extends Error {
  constructor(message) {
    super(message)
    this.name = 'ValidationError'
  }
}

export class AIServiceError extends Error {
  constructor(message, originalError) {
    super(message)
    this.name = 'AIServiceError'
    this.originalError = originalError
  }
}
