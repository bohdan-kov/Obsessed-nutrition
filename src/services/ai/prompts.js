import { NUTRITION } from '../../config/constants.js'

/**
 * Build complete prompt for Gemini API
 * Combines system instructions + user context into single prompt
 */
export function buildPrompt(profile) {
  const { goal, weight, height, age, activityLevel, cookingStyle, restrictions } = profile

  const bmr = 10 * weight + 6.25 * height - 5 * age + 5
  const activityMultiplier = getActivityMultiplier(activityLevel)
  const tdee = bmr * activityMultiplier

  let targetCalories = tdee
  if (goal === 'bulk') targetCalories += NUTRITION.CALORIE_ADJUSTMENTS.bulk
  if (goal === 'cut') targetCalories += NUTRITION.CALORIE_ADJUSTMENTS.cut

  const proteinTarget = getProteinTarget(goal, weight)
  const fatTarget = getFatTarget(goal, weight)
  const cookingHint = getCookingStyleHint(cookingStyle)
  const goalLabel =
    goal === 'bulk' ? 'набір маси' : goal === 'cut' ? 'схуднення' : 'підтримка ваги'

  return `Створи меню на день (ТІЛЬКИ 3 страви: breakfast, lunch, dinner).

Ціль: ${goalLabel}, ${weight}кг, ${height}см, ${age}років
Калорії: ${Math.round(targetCalories)}ккал, білки ${proteinTarget}г, жири ${fatTarget}г
${cookingHint}
${restrictions ? `Обмеження: ${restrictions}` : ''}

Відповідь ТІЛЬКИ JSON без тегів:
{
  "breakfast": {"name": "...", "ingredients": ["..."], "recipe": "...", "calories": 0, "protein": 0, "fats": 0, "carbs": 0},
  "lunch": {"name": "...", "ingredients": ["..."], "recipe": "...", "calories": 0, "protein": 0, "fats": 0, "carbs": 0},
  "dinner": {"name": "...", "ingredients": ["..."], "recipe": "...", "calories": 0, "protein": 0, "fats": 0, "carbs": 0}
}

JSON:`}

/**
 * Activity level multipliers for TDEE calculation
 */
function getActivityMultiplier(level) {
  return NUTRITION.ACTIVITY_MULTIPLIERS[level] || NUTRITION.ACTIVITY_MULTIPLIERS.moderate
}

/**
 * Calculate protein target based on goal and weight
 */
function getProteinTarget(goal, weight) {
  const multiplier = NUTRITION.PROTEIN_MULTIPLIERS[goal] || NUTRITION.PROTEIN_MULTIPLIERS.maintain
  return Math.round(weight * multiplier)
}

/**
 * Calculate fat target (constant across all goals)
 */
function getFatTarget(goal, weight) {
  return Math.round(weight * NUTRITION.FAT_MULTIPLIER)
}

/**
 * Get cooking style hints for AI
 */
function getCookingStyleHint(style) {
  const hints = {
    quick: 'Швидке приготування (до 15 хвилин), мінімум інгредієнтів, прості техніки',
    traditional: 'Традиційне приготування, можна готувати довше, класичні рецепти',
    no_cooking:
      'БЕЗ термічної обробки - тільки салати, сендвічі, готові продукти, смузі',
  }
  return hints[style] || hints.quick
}
