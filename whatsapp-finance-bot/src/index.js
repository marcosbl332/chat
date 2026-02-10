import 'dotenv/config';
import express from 'express';
import { initializeDatabase } from './config/database.js';
import { errorHandler, wrap } from './middleware/errorHandler.js';
import whatsappRoutes from './routes/whatsapp.js';
import { logInfo, logError } from './utils/logger.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Verificar variáveis de ambiente obrigatórias
const requiredEnvVars = ['OPENAI_API_KEY', 'TWILIO_SID', 'TWILIO_TOKEN'];
const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  logError(`❌ Variáveis de ambiente faltando: ${missingEnvVars.join(', ')}`);
  logError('📝 Copie .env.example para .env e preencha com seus valores');
  logError('Documentação: https://github.com/seu-repo/README.md');
  process.exit(1);
}

// Inicializar aplicação
async function initApp() {
  try {
    // Inicializar banco de dados
    await initializeDatabase();

    // Rotas
    app.use('/whatsapp', whatsappRoutes);

    // Rota de root
    app.get('/', (req, res) => {
      res.json({
        message: 'WhatsApp Finance Bot 💰',
        version: '1.0.0',
        status: 'running'
      });
    });

    // 404 handler
    app.use((req, res) => {
      res.status(404).json({ error: 'Rota não encontrada' });
    });

    // Error handler
    app.use(errorHandler);

    // Iniciar servidor
    const server = app.listen(PORT, () => {
      logInfo(`🚀 Servidor rodando em http://localhost:${PORT}`);
      logInfo(`📱 Aguardando mensagens do WhatsApp...`);
      logInfo(`🔗 Configure o webhook do Twilio para: http://seu-url.com/whatsapp/message`);
    });

    // Tratamento de erros não capturados
    process.on('unhandledRejection', (reason, promise) => {
      logError('Promise rejection não tratada:', reason);
    });

    process.on('uncaughtException', (error) => {
      logError('Exceção não capturada:', error);
      process.exit(1);
    });

  } catch (error) {
    logError('Erro ao inicializar aplicação:', error);
    process.exit(1);
  }
}

initApp();

export default app;
