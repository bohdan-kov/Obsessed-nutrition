import { createBot } from './src/bot/index.js'
import { validateEnv, config } from './src/config/env.js'
import { logger } from './src/utils/logger.js'

async function main() {
  try {
    validateEnv()
    logger.info('Environment variables validated')

    const bot = createBot(config.telegram.botToken)

    logger.info('Starting bot...')
    await bot.start()
    logger.info('Bot is running!')
  } catch (error) {
    logger.error('Failed to start bot', { error: error.message })
    process.exit(1)
  }
}

process.on('SIGINT', () => {
  logger.info('Stopping bot...')
  process.exit(0)
})

process.on('SIGTERM', () => {
  logger.info('Stopping bot...')
  process.exit(0)
})

main()
