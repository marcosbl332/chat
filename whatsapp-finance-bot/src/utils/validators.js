export function validatePhoneNumber(phone) {
  // Validar formato WhatsApp
  const whatsappRegex = /^whatsapp:\+\d{10,15}$/;
  return whatsappRegex.test(phone);
}

export function validateTransaction(data) {
  const errors = [];

  if (!['venda', 'despesa'].includes(data.tipo)) {
    errors.push('Tipo deve ser "venda" ou "despesa"');
  }

  if (typeof data.valor !== 'number' || data.valor <= 0) {
    errors.push('Valor deve ser um número positivo');
  }

  if (!data.descricao || data.descricao.trim().length === 0) {
    errors.push('Descrição é obrigatória');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

export function validateAIResponse(response) {
  try {
    const { tipo, valor, descricao, categoria } = response;
    
    if (!tipo || !['venda', 'despesa', 'relatorio', 'outro'].includes(tipo)) {
      return { isValid: false, error: 'Tipo inválido' };
    }

    if (tipo !== 'relatorio' && typeof valor !== 'number') {
      return { isValid: false, error: 'Valor deve ser um número' };
    }

    return { isValid: true };
  } catch (error) {
    return { isValid: false, error: 'Resposta AI malformada' };
  }
}
