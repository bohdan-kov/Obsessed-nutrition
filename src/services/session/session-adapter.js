/**
 * Abstract session storage interface
 * Implementations: MemoryStorage (MVP), FirebaseStorage (v2.0)
 */
export class SessionAdapter {
  async get(key) {
    throw new Error('Not implemented')
  }

  async set(key, value) {
    throw new Error('Not implemented')
  }

  async delete(key) {
    throw new Error('Not implemented')
  }
}
