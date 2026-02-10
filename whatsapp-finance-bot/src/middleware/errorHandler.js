import { logError } from '../utils/logger.js';

export function errorHandler(err, req, res, next) {
  logError('Erro não tratado:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method
  });

  res.status(500).json({
    error: 'Erro no servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Ocorreu um erro'
  });
}

export function wrap(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
