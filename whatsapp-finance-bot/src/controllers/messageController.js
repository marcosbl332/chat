import { interpretMessage } from '../services/aiService.js';
import { 
  getOrCreateUser, 
  saveTransaction, 
  getSummary, 
  getTransactionsByCategory,
  getRecentTransactions 
} from '../services/transactionService.js';
import { logInfo, logError } from '../utils/logger.js';
import { formatCurrency, formatReport, sanitizeResponse } from '../utils/formatters.js';
import { validateTransaction } from '../utils/validators.js';

export async function handleMessage(req, res) {
  try {
    const message = req.body.Body?.trim();
    const from = req.body.From;

    if (!message || !from) {
      return res.status(400).json({ error: 'Mensagem ou número inválido' });
    }

    logInfo(`📨 Mensagem recebida de ${from}: "${message}"`);

    // Obter ou criar usuário
    const user = getOrCreateUser(from);

    // Interpretar mensagem com IA
    const aiResult = await interpretMessage(message);

    let reply = '';

    if (aiResult.tipo === 'venda') {
      // Validar dados
      const validation = validateTransaction(aiResult);
      
      if (!validation.isValid) {
        reply = `❌ Erro ao registrar venda:\n${validation.errors.join('\n')}\n\nExemplo: "Vendi um corte por 40 reais"`;
      } else {
        // Salvar transação
        saveTransaction(user.id, aiResult);
        reply = `✅ *Venda Registrada!*\n💰 ${formatCurrency(aiResult.valor)}\n📝 ${aiResult.descricao}`;
      }
    } 
    else if (aiResult.tipo === 'despesa') {
      // Validar dados
      const validation = validateTransaction(aiResult);
      
      if (!validation.isValid) {
        reply = `❌ Erro ao registrar despesa:\n${validation.errors.join('\n')}\n\nExemplo: "Gastei 120 em produtos"`;
      } else {
        // Salvar transação
        saveTransaction(user.id, aiResult);
        reply = `✅ *Despesa Registrada!*\n💸 ${formatCurrency(aiResult.valor)}\n📝 ${aiResult.descricao}`;
      }
    } 
    else if (aiResult.tipo === 'relatorio') {
      const periodo = aiResult.periodo || 'total';
      const summary = getSummary(user.id, periodo);
      reply = formatReport(summary.vendas, summary.despesas);

      // Adicionar detalhes por categoria
      const vendas = getTransactionsByCategory(user.id, 'venda');
      if (vendas.length > 0) {
        reply += '\n\n*Vendas por Categoria:*\n';
        vendas.forEach(cat => {
          reply += `• ${cat.categoria}: ${formatCurrency(cat.total)} (${cat.count}x)\n`;
        });
      }

      const despesas = getTransactionsByCategory(user.id, 'despesa');
      if (despesas.length > 0) {
        reply += '\n*Despesas por Categoria:*\n';
        despesas.forEach(cat => {
          reply += `• ${cat.categoria}: ${formatCurrency(cat.total)} (${cat.count}x)\n`;
        });
      }

      // Mostrar transações recentes
      const recentes = getRecentTransactions(user.id, 3);
      if (recentes.length > 0) {
        reply += '\n*Últimas Movimentações:*\n';
        recentes.forEach(t => {
          const emoji = t.tipo === 'venda' ? '💰' : '💸';
          reply += `${emoji} ${t.descricao}: ${formatCurrency(t.valor)}\n`;
        });
      }
    } 
    else {
      reply = `Oi! 👋 Não entendi o que você quer.\n\n*Exemplos do que posso fazer:*\n` +
              `✏️ "Vendi 2 cortes a 40 cada"\n` +
              `✏️ "Gastei 150 em produtos de limpeza"\n` +
              `✏️ "Qual foi meu lucro este mês?"\n` +
              `✏️ "Quanto gastei em aluguel?"\n\n` +
              `Tente ser mais específico! 😊`;
    }

    // Sanitizar resposta para XML
    const sanitizedReply = sanitizeResponse(reply);

    // Responder via XML (formato Twilio)
    res.set('Content-Type', 'text/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Message>${sanitizedReply}</Message>
</Response>`);

    logInfo(`✅ Resposta enviada para ${from}`);
  } catch (error) {
    logError('Erro ao processar mensagem:', error);
    
    const errorReply = sanitizeResponse('😅 Desculpe, ocorreu um erro. Tente novamente.');
    res.set('Content-Type', 'text/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Message>${errorReply}</Message>
</Response>`);
  }
}
