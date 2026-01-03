import { SessionAdapter } from './session-adapter.js'

class MemoryStorage extends SessionAdapter {
  constructor() {
    super()
    this.storage = new Map()
  }

  async get(key) {
    return this.storage.get(key)
  }

  async set(key, value) {
    this.storage.set(key, value)
  }

  async delete(key) {
    this.storage.delete(key)
  }
}

export const memoryStorage = new MemoryStorage()
