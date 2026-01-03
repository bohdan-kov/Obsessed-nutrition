/**
 * Application-wide constants
 * All magic numbers and configuration values
 */

// Google Gemini API Free Tier Limits
export const GEMINI_LIMITS = {
  REQUESTS_PER_MINUTE: 15,
  REQUESTS_PER_DAY: 1500,
  TOKENS_PER_MINUTE: 1_000_000,
}

// User Rate Limiting
export const USER_LIMITS = {
  MAX_MENUS_PER_DAY: 5,
  MAX_PROFILE_UPDATES_PER_HOUR: 3,
}

// Nutrition Calculation Constants
export const NUTRITION = {
  MIN_CALORIES: 1200,
  MAX_CALORIES: 5000,
  PROTEIN_MULTIPLIERS: {
    bulk: 2.2,
    cut: 2.5,
    maintain: 2.0,
  },
  FAT_MULTIPLIER: 1.0,
  ACTIVITY_MULTIPLIERS: {
    sedentary: 1.2,
    moderate: 1.55,
    active: 1.9,
  },
  CALORIE_ADJUSTMENTS: {
    bulk: 300,
    cut: -500,
    maintain: 0,
  },
}

// User Input Validation Ranges
export const VALIDATION = {
  WEIGHT: { min: 30, max: 300 },
  HEIGHT: { min: 100, max: 250 },
  AGE: { min: 14, max: 100 },
}

// Retry Configuration
export const RETRY = {
  MAX_ATTEMPTS: 3,
  INITIAL_DELAY: 1000,
  BACKOFF_FACTOR: 2,
}

// Conversation Timeouts
export const TIMEOUTS = {
  PROFILE_WIZARD: 300_000,
  MENU_GENERATION: 30_000,
}
