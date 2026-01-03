import {
  validateWeight,
  validateHeight,
  validateAge,
} from '../../services/profile/validation.js'
import { validateProfile } from '../../models/user-profile.js'
import { formatProfileMessage } from '../../utils/formatters.js'
import { logger } from '../../utils/logger.js'

export async function profileConversation(conversation, ctx) {
  await ctx.reply('📝 Почнемо налаштування вашого профілю.')

  await ctx.reply('Яка ваша ціль?', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '💪 Набір маси', callback_data: 'goal_bulk' }],
        [{ text: '🔥 Схуднення', callback_data: 'goal_cut' }],
        [{ text: '⚖️ Підтримка ваги', callback_data: 'goal_maintain' }],
      ],
    },
  })

  const goalResponse = await conversation.waitForCallbackQuery(/^goal_/)
  const goal = goalResponse.callbackQuery.data.replace('goal_', '')
  await goalResponse.answerCallbackQuery()
  await ctx.reply(`✅ Обрано: ${getGoalLabel(goal)}`)

  await ctx.reply('Яка ваша вага? (кг)')
  let weight
  while (true) {
    const weightResponse = await conversation.waitFor('message:text')
    try {
      weight = validateWeight(weightResponse.message.text)
      await ctx.reply(`✅ Вага: ${weight} кг`)
      break
    } catch (error) {
      await ctx.reply(error.message)
    }
  }

  await ctx.reply('Який ваш зріст? (см)')
  let height
  while (true) {
    const heightResponse = await conversation.waitFor('message:text')
    try {
      height = validateHeight(heightResponse.message.text)
      await ctx.reply(`✅ Зріст: ${height} см`)
      break
    } catch (error) {
      await ctx.reply(error.message)
    }
  }

  await ctx.reply('Скільки вам років?')
  let age
  while (true) {
    const ageResponse = await conversation.waitFor('message:text')
    try {
      age = validateAge(ageResponse.message.text)
      await ctx.reply(`✅ Вік: ${age} років`)
      break
    } catch (error) {
      await ctx.reply(error.message)
    }
  }

  await ctx.reply('Який ваш рівень активності?', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '🪑 Сидячий спосіб життя', callback_data: 'activity_sedentary' }],
        [
          {
            text: '🏃 Помірна активність (3-5 тренувань/тиждень)',
            callback_data: 'activity_moderate',
          },
        ],
        [
          {
            text: '💪 Висока активність (6-7 тренувань/тиждень)',
            callback_data: 'activity_active',
          },
        ],
      ],
    },
  })

  const activityResponse = await conversation.waitForCallbackQuery(/^activity_/)
  const activityLevel = activityResponse.callbackQuery.data.replace('activity_', '')
  await activityResponse.answerCallbackQuery()
  await ctx.reply(`✅ Обрано: ${getActivityLabel(activityLevel)}`)

  await ctx.reply('Який стиль готування вам підходить?', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '⚡ Швидко (до 15 хвилин)', callback_data: 'cooking_quick' }],
        [
          {
            text: '🍲 Традиційно (класичні рецепти)',
            callback_data: 'cooking_traditional',
          },
        ],
        [
          {
            text: '🥗 Без готування (салати, сендвічі)',
            callback_data: 'cooking_no_cooking',
          },
        ],
      ],
    },
  })

  const cookingResponse = await conversation.waitForCallbackQuery(/^cooking_/)
  const cookingStyle = cookingResponse.callbackQuery.data.replace('cooking_', '')
  await cookingResponse.answerCallbackQuery()
  await ctx.reply(`✅ Обрано: ${getCookingLabel(cookingStyle)}`)

  await ctx.reply(
    'Чи є у вас дієтичні обмеження? (алергії, вегетаріанство, релігійні)\n\nНапишіть обмеження або надішліть "-" якщо немає.'
  )
  const restrictionsResponse = await conversation.waitFor('message:text')
  const restrictions =
    restrictionsResponse.message.text === '-' ? '' : restrictionsResponse.message.text

  const userId = ctx.from.id.toString()

  const profile = {
    userId,
    goal,
    weight,
    height,
    age,
    activityLevel,
    cookingStyle,
    restrictions,
    createdAt: ctx.session.profile?.createdAt || Date.now(),
    updatedAt: Date.now(),
  }

  const validation = validateProfile(profile)
  if (!validation.valid) {
    await ctx.reply(`❌ Помилка валідації: ${validation.errors.join(', ')}`)
    return
  }

  // Зберігаємо в основну сесію
  ctx.session.profile = profile

  // Також зберігаємо в conversation session для сумісності
  conversation.session.profile = profile

  console.log('=== PROFILE SAVED ===')
  console.log('User ID:', userId)
  console.log('Profile:', JSON.stringify(profile, null, 2))
  console.log('ctx.session.profile exists:', !!ctx.session.profile)
  console.log('=== END PROFILE ===')

  logger.info('Profile saved', {
    userId,
    hasProfile: !!ctx.session.profile,
    profileGoal: ctx.session.profile?.goal
  })

  const profileMessage = formatProfileMessage(profile)
  await ctx.reply(profileMessage)
  await ctx.reply(
    '✅ Профіль збережено! Використовуйте /menu для генерації плану харчування.'
  )
}

function getGoalLabel(goal) {
  const labels = {
    bulk: '💪 Набір маси',
    cut: '🔥 Схуднення',
    maintain: '⚖️ Підтримка ваги',
  }
  return labels[goal] || goal
}

function getActivityLabel(level) {
  const labels = {
    sedentary: '🪑 Сидячий спосіб життя',
    moderate: '🏃 Помірна активність',
    active: '💪 Висока активність',
  }
  return labels[level] || level
}

function getCookingLabel(style) {
  const labels = {
    quick: '⚡ Швидко',
    traditional: '🍲 Традиційно',
    no_cooking: '🥗 Без готування',
  }
  return labels[style] || style
}
