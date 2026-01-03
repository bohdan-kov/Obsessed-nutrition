import { VALIDATION } from '../config/constants.js'

/**
 * User profile data structure
 * Stored in session (memory or Firebase)
 */
export const UserProfileSchema = {
  userId: 'string',
  goal: 'bulk|cut|maintain',
  weight: 'number',
  height: 'number',
  age: 'number',
  gender: 'male|female',
  activityLevel: 'sedentary|moderate|active',
  cookingStyle: 'quick|traditional|no_cooking',
  restrictions: 'string',
  createdAt: 'timestamp',
  updatedAt: 'timestamp',
}

export function validateProfile(profile) {
  const errors = []

  if (!profile.goal || !['bulk', 'cut', 'maintain'].includes(profile.goal)) {
    errors.push('Invalid goal')
  }

  if (!profile.weight || profile.weight < VALIDATION.WEIGHT.min || profile.weight > VALIDATION.WEIGHT.max) {
    errors.push(`Weight must be between ${VALIDATION.WEIGHT.min}-${VALIDATION.WEIGHT.max} kg`)
  }

  if (!profile.height || profile.height < VALIDATION.HEIGHT.min || profile.height > VALIDATION.HEIGHT.max) {
    errors.push(`Height must be between ${VALIDATION.HEIGHT.min}-${VALIDATION.HEIGHT.max} cm`)
  }

  if (!profile.age || profile.age < VALIDATION.AGE.min || profile.age > VALIDATION.AGE.max) {
    errors.push(`Age must be between ${VALIDATION.AGE.min}-${VALIDATION.AGE.max} years`)
  }

  return { valid: errors.length === 0, errors }
}
