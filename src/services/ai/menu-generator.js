import { geminiClient } from './gemini.js'
import { buildPrompt } from './prompts.js'
import { logger } from '../../utils/logger.js'
import { AIServiceError } from '../../utils/error-handler.js'

/**
 * Generate menu based on user profile using Google Gemini
 */
export async function generateMenu(userProfile) {
  try {
    const prompt = buildPrompt(userProfile)

    logger.debug('Generating menu with Gemini', { userId: userProfile.userId })

    const menuData = await geminiClient.generateJSON(prompt)

    logger.debug('Received Gemini response', { menuData })

    validateMenuResponse(menuData)

    return formatMenu(menuData)
  } catch (error) {
    logger.error('Menu generation failed', { error: error.message })
    throw new AIServiceError(`Failed to generate menu: ${error.message}`, error)
  }
}

function validateMenuResponse(menu) {
  const required = ['breakfast', 'lunch', 'dinner']
  for (const meal of required) {
    if (!menu[meal]) {
      throw new Error(`Missing ${meal}`)
    }
    if (!menu[meal].name || menu[meal].calories === undefined) {
      throw new Error(`Invalid ${meal} structure`)
    }
  }
  return true
}

function formatMenu(rawMenu) {
  return {
    breakfast: parseMeal(rawMenu.breakfast),
    lunch: parseMeal(rawMenu.lunch),
    dinner: parseMeal(rawMenu.dinner),
    totals: calculateTotals(rawMenu),
  }
}

function parseMeal(meal) {
  return {
    name: meal.name,
    ingredients: meal.ingredients || [],
    recipe: meal.recipe || '',
    nutrition: {
      calories: meal.calories || 0,
      protein: meal.protein || 0,
      fats: meal.fats || 0,
      carbs: meal.carbs || 0,
    },
  }
}

function calculateTotals(menu) {
  const meals = [menu.breakfast, menu.lunch, menu.dinner]
  return {
    calories: meals.reduce((sum, m) => sum + (m.calories || 0), 0),
    protein: meals.reduce((sum, m) => sum + (m.protein || 0), 0),
    fats: meals.reduce((sum, m) => sum + (m.fats || 0), 0),
    carbs: meals.reduce((sum, m) => sum + (m.carbs || 0), 0),
  }
}
