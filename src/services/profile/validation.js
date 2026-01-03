import { VALIDATION } from '../../config/constants.js'
import { ValidationError } from '../../utils/error-handler.js'

export function validateWeight(weight) {
  const w = parseFloat(weight)
  if (isNaN(w) || w < VALIDATION.WEIGHT.min || w > VALIDATION.WEIGHT.max) {
    throw new ValidationError(
      `❌ Некоректна вага. Має бути між ${VALIDATION.WEIGHT.min} та ${VALIDATION.WEIGHT.max} кг.`
    )
  }
  return w
}

export function validateHeight(height) {
  const h = parseFloat(height)
  if (isNaN(h) || h < VALIDATION.HEIGHT.min || h > VALIDATION.HEIGHT.max) {
    throw new ValidationError(
      `❌ Некоректний зріст. Має бути між ${VALIDATION.HEIGHT.min} та ${VALIDATION.HEIGHT.max} см.`
    )
  }
  return h
}

export function validateAge(age) {
  const a = parseInt(age)
  if (isNaN(a) || a < VALIDATION.AGE.min || a > VALIDATION.AGE.max) {
    throw new ValidationError(
      `❌ Некоректний вік. Має бути між ${VALIDATION.AGE.min} та ${VALIDATION.AGE.max} років.`
    )
  }
  return a
}

export function validateGoal(goal) {
  const validGoals = ['bulk', 'cut', 'maintain']
  if (!validGoals.includes(goal)) {
    throw new ValidationError('❌ Некоректна ціль')
  }
  return goal
}

export function validateActivityLevel(level) {
  const validLevels = ['sedentary', 'moderate', 'active']
  if (!validLevels.includes(level)) {
    throw new ValidationError('❌ Некоректний рівень активності')
  }
  return level
}

export function validateCookingStyle(style) {
  const validStyles = ['quick', 'traditional', 'no_cooking']
  if (!validStyles.includes(style)) {
    throw new ValidationError('❌ Некоректний стиль готування')
  }
  return style
}
