import { generateMenu } from '../../services/ai/menu-generator.js'
import { formatMenuMessage } from '../../utils/formatters.js'
import { logger } from '../../utils/logger.js'

export async function menuCommand(ctx) {
  logger.debug('Menu command - session:', ctx.session)
  const profile = ctx.session.profile

  if (!profile) {
    logger.warn('No profile found in session', { userId: ctx.from.id })
    return ctx.reply('❌ Спочатку налаштуйте профіль: /profile')
  }

  logger.info('Profile found', { userId: ctx.from.id, profile })

  await ctx.reply('⏳ Генерую меню... Це може зайняти 10-15 секунд.')

  try {
    const menu = await generateMenu(profile)
    const formattedMenu = formatMenuMessage(menu)
    await ctx.reply(formattedMenu, { parse_mode: 'Markdown' })
  } catch (error) {
    logger.error('Menu generation error:', error)
    await ctx.reply('❌ Помилка генерації меню. Спробуйте пізніше.')
  }
}
