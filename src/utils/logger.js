const LOG_LEVELS = {
  ERROR: 'ERROR',
  WARN: 'WARN',
  INFO: 'INFO',
  DEBUG: 'DEBUG',
}

class Logger {
  constructor() {
    this.isDevelopment = process.env.NODE_ENV === 'development'
  }

  error(message, meta = {}) {
    console.error(`[ERROR] ${message}`, meta)
  }

  warn(message, meta = {}) {
    console.warn(`[WARN] ${message}`, meta)
  }

  info(message, meta = {}) {
    if (this.isDevelopment) {
      console.info(`[INFO] ${message}`, meta)
    }
  }

  debug(message, meta = {}) {
    if (this.isDevelopment) {
      console.debug(`[DEBUG] ${message}`, meta)
    }
  }
}

export const logger = new Logger()
