export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('pt-BR').format(new Date(date));
}

export function formatReport(vendas, despesas) {
  const lucro = vendas - despesas;
  const margemLucro = vendas > 0 ? ((lucro / vendas) * 100).toFixed(1) : 0;

  return `📊 *RESUMO FINANCEIRO*

💰 Vendas: ${formatCurrency(vendas)}
💸 Despesas: ${formatCurrency(despesas)}
📈 Lucro: ${formatCurrency(lucro)}
📊 Margem: ${margemLucro}%`;
}

export function sanitizeResponse(text) {
  // Remover caracteres especiais que possam quebrar XML
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
