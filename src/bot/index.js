import { Bot, session } from 'grammy'
import { conversations, createConversation } from '@grammyjs/conversations'
import { profileConversation } from './conversations/profile.js'
import { startCommand } from './commands/start.js'
import { helpCommand } from './commands/help.js'
import { menuCommand } from './commands/menu.js'
import { profileCommand } from './commands/profile.js'
import { handleBotError } from '../utils/error-handler.js'
import { logger } from '../utils/logger.js'
import { FirebaseSessionStorage } from '../services/session/firebase-storage.js'
import { config } from '../config/env.js'

export function createBot(token) {
  const bot = new Bot(token)

  // Використовуємо Firebase Firestore для надійного збереження сесій
  const storage = new FirebaseSessionStorage({
    projectId: config.firebase.projectId,
    clientEmail: config.firebase.clientEmail,
    privateKey: config.firebase.privateKey,
  })

  bot.use(
    session({
      initial: () => ({ profile: null }),
      storage: storage,
    })
  )

  bot.use(conversations())
  bot.use(createConversation(profileConversation, 'profileConversation'))

  bot.command('start', startCommand)
  bot.command('help', helpCommand)
  bot.command('menu', menuCommand)
  bot.command('profile', profileCommand)

  bot.catch(err => {
    handleBotError(err, err.ctx)
  })

  logger.info('Bot initialized successfully')

  return bot
}
