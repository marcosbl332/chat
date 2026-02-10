export function log(level, message, data = null) {
  const timestamp = new Date().toISOString();
  const prefix = `[${timestamp}] [${level}]`;
  
  if (data) {
    console.log(`${prefix} ${message}`, data);
  } else {
    console.log(`${prefix} ${message}`);
  }
}

export function logInfo(message, data = null) {
  log('INFO', message, data);
}

export function logError(message, error = null) {
  log('ERROR', message, error);
}

export function logWarning(message, data = null) {
  log('WARN', message, data);
}
