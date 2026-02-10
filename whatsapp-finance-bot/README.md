# 💰 WhatsApp Finance Bot

Um bot inteligente para gerenciar despesas e faturamentos de pequenos negócios via WhatsApp, usando IA para interpretar mensagens naturais.

## ✨ Funcionalidades

- 📱 **Integração WhatsApp** - Comunique via WhatsApp
- 🤖 **IA Inteligente** - Reconhece vendas, despesas e requisições de relatórios
- 💾 **Banco de Dados Local** - SQLite (totalmente gratuito)
- 📊 **Relatórios Automáticos** - Resumo de vendas, despesas e lucro
- 📈 **Categorização** - Organiza transações por categoria
- 🆓 **Gratuito** - Usa tecnologias open-source e APIs gratuitas

## 🎯 Casos de Uso

Perfeito para:
- ✂️ Barbearias
- 💅 Salões de beleza
- 🍕 Pizzarias
- 🍷 Adegas
- 📚 Pequenas lojas
- E qualquer pequeno negócio!

## 🚀 Início Rápido

### Pré-requisitos
- Node.js 16+ 
- npm ou yarn
- Conta OpenAI (free tier funciona)
- Conta Twilio (free tier com R$15)

### Instalação

1. Clone o repositório
```bash
git clone <seu-repo>
cd whatsapp-finance-bot
```

2. Instale as dependências
```bash
npm install
```

3. Configure as variáveis de ambiente
```bash
cp whatsapp-finance-bot/.env.example whatsapp-finance-bot/.env
# Edite .env com suas credenciais
```

4. Inicie o servidor
```bash
npm run dev
```

## 📋 Configuração Detalhada

### OpenAI API
1. Vá em [platform.openai.com](https://platform.openai.com)
2. Crie uma conta e pegue sua API key
3. Adicione a chave ao `.env`:
```
OPENAI_KEY=sk-...
```

### Twilio (WhatsApp)
1. Vá em [twilio.com](https://twilio.com)
2. Crie uma conta (ganha R$15 de crédito)
3. Configure o Sandbox do WhatsApp
4. Adicione ao `.env`:
```
TWILIO_SID=AC...
TWILIO_TOKEN=...
TWILIO_WHATSAPP_NUMBER=whatsapp:+551199999999
```

5. **Configurar Webhook**:
   - No console Twilio, vá para "Messaging > Settings"
   - Configure o webhook para: `https://seu-dominio.com/whatsapp/message`
   - Método: POST

## 💬 Como Usar

Envie mensagens naturais ao bot:

**Registrar Vendas:**
- "Vendi 2 cortes a 40"
- "Recebi 500 em serviços"
- "Venda: 3 produtos por 150"

**Registrar Despesas:**
- "Gastei 200 em produtos"
- "Aluguel de 1500"
- "Despesa: 80 em limpeza"

**Gerar Relatórios:**
- "Qual foi meu lucro hoje?"
- "Quanto ganhei neste mês?"
- "Resumo semanal"
- "Quanto gastei em produtos?"

## 📁 Estrutura do Projeto

```
whatsapp-finance-bot/
├── src/
│   ├── config/
│   │   ├── database.js      # Configuração SQLite
│   │   └── openai.js        # Configuração OpenAI
│   ├── controllers/
│   │   └── messageController.js  # Lógica de processamento
│   ├── services/
│   │   ├── aiService.js     # Integração com IA
│   │   └── transactionService.js # Operações do banco
│   ├── routes/
│   │   └── whatsapp.js      # Rotas da API
│   ├── middleware/
│   │   └── errorHandler.js  # Tratamento de erros
│   ├── utils/
│   │   ├── validators.js    # Validações
│   │   ├── formatters.js    # Formatação de dados
│   │   └── logger.js        # Logging
│   └── index.js             # Arquivo principal
├── data/                    # Banco de dados (criado automaticamente)
├── .env                     # Variáveis de ambiente
├── .env.example             # Exemplo de .env
├── package.json
└── README.md
```

## 💾 Banco de Dados

O projeto usa **SQLite** com as seguintes tabelas:

- **users**: Dados dos proprietários/empresas
- **transactions**: Vendas e despesas registradas
- **categories**: Categorias de transações

Tudo é salvo localmente em `data/finance.db`.

## 🔌 API Endpoints

### POST `/whatsapp/message`
Recebe mensagens do Twilio

**Corpo (Twilio envia automaticamente):**
```
Body: "Vendi 2 cortes a 40"
From: "whatsapp:+5511999999999"
```

### GET `/whatsapp/health`
Verifica status do servidor
```json
{
  "status": "ok",
  "timestamp": "2026-02-10T10:30:00.000Z"
}
```

## 🛠️ Desenvolvimento

### Scripts disponíveis:
```bash
npm start    # Iniciar em produção
npm run dev  # Iniciar com hot-reload (nodemon)
npm test     # Rodar testes (ainda não implementados)
```

## 💡 Próximas Melhorias

- [ ] Exportar relatórios em PDF
- [ ] Gráficos de tendências
- [ ] Backup automático do banco
- [ ] Suporte a múltiplas moedas
- [ ] Alertas de despesas altas
- [ ] Integração com Stripe/PayPal
- [ ] App web para visualização

## 🐛 Troubleshooting

### "OPENAI_KEY não definida"
- Verifique se `.env` existe e tem a chave correta

### "Database locked"
- Reinicie o servidor
- Verifique se há outros processos usando `data/finance.db`

### Webhook do Twilio não conecta
- Garanta que o servidor está público (use ngrok para desenvolvimento)
- Verifique a URL no console Twilio
- Confira se o método é POST

## 📄 Licença

MIT - Livre para usar e modificar

## 🤝 Contribuições

Pull requests são bem-vindos! Abra uma issue para discutir grandes mudanças.

## 📞 Suporte

Dúvidas? Abra uma issue no GitHub ou me contacte.

---

**Desenvolvido com ❤️ para pequenos negócios brasileiros**
