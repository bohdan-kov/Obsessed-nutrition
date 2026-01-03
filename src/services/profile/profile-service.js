import { validateProfile } from '../../models/user-profile.js'
import { logger } from '../../utils/logger.js'

/**
 * Create or update user profile
 */
export function saveProfile(ctx, profileData) {
  const userId = ctx.from.id.toString()

  const profile = {
    userId,
    ...profileData,
    createdAt: ctx.session.profile?.createdAt || Date.now(),
    updatedAt: Date.now(),
  }

  const validation = validateProfile(profile)
  if (!validation.valid) {
    throw new Error(`Invalid profile: ${validation.errors.join(', ')}`)
  }

  ctx.session.profile = profile
  logger.info('Profile saved', { userId })

  return profile
}

/**
 * Get user profile from session
 */
export function getProfile(ctx) {
  return ctx.session.profile || null
}

/**
 * Check if user has a profile
 */
export function hasProfile(ctx) {
  return !!ctx.session.profile
}

/**
 * Delete user profile
 */
export function deleteProfile(ctx) {
  const userId = ctx.from.id.toString()
  ctx.session.profile = null
  logger.info('Profile deleted', { userId })
}
