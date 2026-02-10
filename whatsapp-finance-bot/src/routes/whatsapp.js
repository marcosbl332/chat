import express from 'express';
import { handleMessage } from '../controllers/messageController.js';
import { wrap } from '../middleware/errorHandler.js';

const router = express.Router();

// Rota para receber mensagens do WhatsApp (Twilio)
router.post('/message', wrap(handleMessage));

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default router;
