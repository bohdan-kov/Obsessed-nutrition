import { initializeApp, cert } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { logger } from '../../utils/logger.js'

/**
 * Firebase Storage Adapter for grammY sessions
 * Stores session data in Firestore for persistent, reliable storage
 */
export class FirebaseSessionStorage {
  constructor(serviceAccount, collectionName = 'bot_sessions') {
    try {
      // Initialize Firebase Admin
      initializeApp({
        credential: cert(serviceAccount),
      })

      this.db = getFirestore()
      this.collectionName = collectionName
      logger.info('Firebase storage initialized', { collection: collectionName })
    } catch (error) {
      logger.error('Failed to initialize Firebase', { error: error.message })
      throw error
    }
  }

  /**
   * Read session data from Firestore
   * @param {string} key - Session key (chat ID)
   * @returns {Promise<any>} Session data or undefined
   */
  async read(key) {
    try {
      const docRef = this.db.collection(this.collectionName).doc(String(key))
      const doc = await docRef.get()

      if (!doc.exists) {
        logger.debug('Session not found', { key })
        return undefined
      }

      const data = doc.data()

      // Deserialize session data from JSON string
      if (data && data.sessionData) {
        const sessionData = JSON.parse(data.sessionData)
        logger.debug('Session loaded from Firebase', { key, hasProfile: !!sessionData?.profile })
        return sessionData
      }

      logger.debug('Session loaded from Firebase (empty)', { key })
      return undefined
    } catch (error) {
      logger.error('Failed to read session', { key, error: error.message })
      return undefined
    }
  }

  /**
   * Write session data to Firestore
   * @param {string} key - Session key (chat ID)
   * @param {any} value - Session data to store
   */
  async write(key, value) {
    try {
      const docRef = this.db.collection(this.collectionName).doc(String(key))

      // Serialize session data to JSON string to avoid Firestore nested arrays limitation
      await docRef.set({
        sessionData: JSON.stringify(value),
        updatedAt: new Date().toISOString(),
      })

      logger.debug('Session saved to Firebase', { key, hasProfile: !!value?.profile })
    } catch (error) {
      logger.error('Failed to write session', { key, error: error.message })
      throw error
    }
  }

  /**
   * Delete session data from Firestore
   * @param {string} key - Session key (chat ID)
   */
  async delete(key) {
    try {
      const docRef = this.db.collection(this.collectionName).doc(String(key))
      await docRef.delete()

      logger.debug('Session deleted from Firebase', { key })
    } catch (error) {
      logger.error('Failed to delete session', { key, error: error.message })
      throw error
    }
  }

  /**
   * Check if session exists
   * @param {string} key - Session key (chat ID)
   * @returns {Promise<boolean>}
   */
  async has(key) {
    try {
      const docRef = this.db.collection(this.collectionName).doc(String(key))
      const doc = await docRef.get()
      return doc.exists
    } catch (error) {
      logger.error('Failed to check session existence', { key, error: error.message })
      return false
    }
  }
}

/**
 * Create Firebase session storage instance
 * @param {object} serviceAccount - Firebase service account credentials
 * @returns {FirebaseSessionStorage}
 */
export function createFirebaseStorage(serviceAccount) {
  return new FirebaseSessionStorage(serviceAccount)
}
