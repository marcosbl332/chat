import { run, get, all } from '../config/database.js';
import { logInfo, logError } from '../utils/logger.js';

export async function getOrCreateUser(phone, businessName = null) {
  try {
    let user = await get('SELECT id FROM users WHERE phone = ?', [phone]);

    if (!user) {
      const result = await run(
        'INSERT INTO users (phone, business_name) VALUES (?, ?)',
        [phone, businessName]
      );
      user = { id: result.id };
      logInfo(`📝 Novo usuário criado: ${phone}`);
    }

    return user;
  } catch (error) {
    logError('Erro ao criar/buscar usuário:', error);
    throw error;
  }
}

export async function saveTransaction(userId, transactionData) {
  try {
    const result = await run(
      `INSERT INTO transactions (user_id, tipo, valor, descricao, categoria)
       VALUES (?, ?, ?, ?, ?)`,
      [
        userId,
        transactionData.tipo,
        transactionData.valor,
        transactionData.descricao,
        transactionData.categoria || 'Geral'
      ]
    );

    logInfo(`✅ Transação salva: ${transactionData.tipo} - R$${transactionData.valor}`);
    return { id: result.id, ...transactionData };
  } catch (error) {
    logError('Erro ao salvar transação:', error);
    throw error;
  }
}

export async function getSummary(userId, periodo = 'total') {
  try {
    let query = `
      SELECT 
        SUM(CASE WHEN tipo = 'venda' THEN valor ELSE 0 END) as vendas,
        SUM(CASE WHEN tipo = 'despesa' THEN valor ELSE 0 END) as despesas
      FROM transactions
      WHERE user_id = ?
    `;

    let params = [userId];

    // Filtrar por período
    if (periodo === 'hoje') {
      query += ' AND DATE(data) = DATE("now")';
    } else if (periodo === 'semana') {
      query += ' AND data >= datetime("now", "-7 days")';
    } else if (periodo === 'mes') {
      query += ' AND strftime("%Y-%m", data) = strftime("%Y-%m", "now")';
    }

    const result = await get(query, params);

    return {
      vendas: result?.vendas || 0,
      despesas: result?.despesas || 0,
      lucro: (result?.vendas || 0) - (result?.despesas || 0)
    };
  } catch (error) {
    logError('Erro ao buscar resumo:', error);
    throw error;
  }
}

export async function getTransactionsByCategory(userId, tipo = 'venda') {
  try {
    const results = await all(
      `SELECT categoria, SUM(valor) as total, COUNT(*) as count
       FROM transactions
       WHERE user_id = ? AND tipo = ?
       GROUP BY categoria
       ORDER BY total DESC`,
      [userId, tipo]
    );

    return results || [];
  } catch (error) {
    logError('Erro ao buscar transações por categoria:', error);
    throw error;
  }
}

export async function getRecentTransactions(userId, limit = 5) {
  try {
    const results = await all(
      `SELECT tipo, valor, descricao, categoria, data
       FROM transactions
       WHERE user_id = ?
       ORDER BY data DESC
       LIMIT ?`,
      [userId, limit]
    );

    return results || [];
  } catch (error) {
    logError('Erro ao buscar transações recentes:', error);
    throw error;
  }
}
