import openai from '../config/openai.js';
import { logInfo, logError } from '../utils/logger.js';
import { validateAIResponse } from '../utils/validators.js';

const SYSTEM_PROMPT = `Você é um assistente financeiro especializado para pequenos negócios brasileiros (barbearias, salões, adegas, pizzarias, etc).

Sua função é classificar mensagens e extrair informações financeiras.

Você deve:
1. Entender contexto informal de pequenos negócios
2. Extrair valores mesmo quando escritos informalmente (ex: "vendi dois cortes a 40" = 2 × R$40)
3. Ser amigável e prático
4. Sempre responder em JSON puro, sem markdown

Classificações possíveis:
- "venda": registrar vendas/receitas
- "despesa": registrar gastos/despesas
- "relatorio": gerar relatórios financeiros
- "outro": não é transação financeira

Para "venda" e "despesa", OBRIGATORIAMENTE retorne:
- tipo: "venda" ou "despesa"
- valor: número em reais
- descricao: descrição clara
- categoria: categoria inferida (ex: "corte", "produto", "aluguel", etc)

Para "relatorio", retorne:
- tipo: "relatorio"
- periodo: "hoje", "semana", "mes" ou "total"
- descricao: o que foi solicitado

Para "outro", retorne apenas tipo: "outro"`;

export async function interpretMessage(message) {
  try {
    logInfo(`🤖 Interpretando mensagem: "${message}"`);

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: message }
      ],
      temperature: 0.3,
      max_tokens: 200
    });

    const content = response.choices[0].message.content.trim();
    
    // Tentar extrair JSON se houver markdown
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const jsonContent = jsonMatch ? jsonMatch[0] : content;
    
    const result = JSON.parse(jsonContent);

    // Validar resposta
    const validation = validateAIResponse(result);
    if (!validation.isValid) {
      logError('Resposta AI inválida:', validation.error);
      result.tipo = 'outro';
    }

    logInfo(`✅ Interpretação OK: ${result.tipo}`, result);
    return result;
  } catch (error) {
    logError('Erro ao interpretar mensagem:', error);
    // Retornar tipo "outro" em caso de erro
    return { tipo: 'outro' };
  }
}
