import 'dotenv/config'

const requiredEnvVars = [
  'TELEGRAM_BOT_TOKEN',
  'GOOGLE_API_KEY',
  'FIREBASE_PROJECT_ID',
  'FIREBASE_CLIENT_EMAIL',
  'FIREBASE_PRIVATE_KEY',
]

export function validateEnv() {
  const missing = requiredEnvVars.filter(varName => !process.env[varName])

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`)
  }

  if (process.env.GOOGLE_API_KEY && !process.env.GOOGLE_API_KEY.startsWith('AIza')) {
    console.warn('⚠️  Warning: GOOGLE_API_KEY might be invalid (should start with "AIza")')
  }

  // Validate Firebase credentials
  if (process.env.FIREBASE_PRIVATE_KEY && !process.env.FIREBASE_PRIVATE_KEY.includes('BEGIN PRIVATE KEY')) {
    console.warn('⚠️  Warning: FIREBASE_PRIVATE_KEY might be invalid (should contain "BEGIN PRIVATE KEY")')
  }
}

export const config = {
  telegram: {
    botToken: process.env.TELEGRAM_BOT_TOKEN,
  },
  gemini: {
    apiKey: process.env.GOOGLE_API_KEY,
    model: 'gemini-2.5-flash',
    maxOutputTokens: 8192,
    temperature: 0.7,
  },
  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    // Replace escaped newlines with actual newlines in private key
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  },
  nodeEnv: process.env.NODE_ENV || 'development',
}
