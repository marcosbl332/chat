# 💰 WhatsApp Finance Bot

> **Um bot inteligente para gerenciar despesas e faturamentos de pequenos negócios via WhatsApp**

[![Node.js](https://img.shields.io/badge/Node.js-20.x-green)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-blue)](./LICENSE)
[![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)]()

---

## 🚀 Comece Agora em 5 Minutos

### Online sem seu PC
📖 **[GO_ONLINE_NOW.md](./GO_ONLINE_NOW.md)** ⭐ **LEIA PRIMEIRO!**

- Deploy em **Replit** (5 min, grátis)
- Deploy em **Railway** (10 min, $5/mês)
- Deploy em **Vercel** (10 min, grátis)

### Setup Local
```bash
cd whatsapp-finance-bot
npm install
npm run dev
# Acesso: http://localhost:3000
```

---

## ✨ Funcionalidades

- ✅ **IA Inteligente** - Entende mensa informalmente: "vendi 2 cortes a 40"
- 💰 **Gerenciar Vendas** - Registra vendas e gera relatórios
- 💸 **Controlar Despesas** - Rastreia gastos por categoria
- 📊 **Relatórios** - Lucro, margem, análise por período
- 🤖 **100% Automático** - Roda 24/7 sem você fazer nada
- 🆓 **Gratuito** - Código open-source, banco de dados local
- 📱 **WhatsApp** - Funciona direto no aplicativo

---

## 💻 Tech Stack

| Tecnologia | Descrição |
|-----------|-----------|
| **Node.js + Express** | Backend rápido e leve |
| **SQLite 3** | Banco de dados local/nuvem |
| **OpenAI GPT** | IA para interpretar mensagens |
| **Twilio WhatsApp** | Integração com WhatsApp |
| **dotenv** | Variáveis de ambiente seguras |

---

## 📚 Documentação

### Para Iniciantes
- **[GO_ONLINE_NOW.md](./GO_ONLINE_NOW.md)** - Deploy em 5 min (⭐ COMECE AQUI)
- **[REPLIT_TUTORIAL.md](./REPLIT_TUTORIAL.md)** - Tutorial específico Replit
- **[QUICKSTART.md](./QUICKSTART.md)** - Setup local rápido

### Para Setup Detalhado
- **[SETUP.md](./SETUP.md)** - Configuração completa passo-a-passo
- **[DEPLOY.md](./DEPLOY.md)** - Deploy em várias plataforms
- **[GITHUB_GUIDE.md](./GITHUB_GUIDE.md)** - Como usar GitHub

### Para Desenvolvedores
- **[ARQUITETURA.md](./ARQUITETURA.md)** - Visão técnica e fluxo de dados
- **[INDEX.md](./INDEX.md)** - Índice de toda documentação
- **[whatsapp-finance-bot/README.md](./whatsapp-finance-bot/README.md)** - README do bot

---

## 🎯 Guia Rápido

### 1. Escolha Como Rodar

```mermaid
graph TD
    A["Como você quer rodar?"] --> B["No meu PC"]
    A --> C["Online 24/7"]
    B --> D["QUICKSTART.md"]
    C --> E["GO_ONLINE_NOW.md"]
    style E fill:#90EE90
    style D fill:#87CEEB
```

### 2. 3 Passos para Online

```bash
# 1. Criar conta Replit (2 min)
# https://replit.com → Sign up

# 2. Upload código (1 min)
# Arraste pasta para Replit

# 3. Configurar variáveis (1 min)
# 🔒 Secrets:
#   OPENAI_API_KEY = sk-...
#   TWILIO_SID = AC...
#   TWILIO_TOKEN = ...

# 4. Rodar (30 sec)
npm start

# 5. Webhook Twilio (30 sec)
# URL: https://seu-projeto.repl.co/whatsapp/message
```

---

## 🧪 Testar o Bot

Envie mensagens para o bot no WhatsApp:

```
👤 Você: "Vendi 2 cortes a 40 reais"
🤖 Bot: ✅ Venda registrada! 💰 R$80,00

👤 Você: "Gastei 150 em produtos"
🤖 Bot: ✅ Despesa registrada! 💸 R$150,00

👤 Você: "Qual foi meu lucro neste mês?"
🤖 Bot: 📊 RESUMO FINANCEIRO
        💰 Vendas: R$500,00
        💸 Despesas: R$200,00
        📈 Lucro: R$300,00
        📊 Margem: 60.0%
```

---

## 🏗️ Arquitetura

```
┌─────────────────────────────────┐
│    WhatsApp / Twilio API        │
└────────────────┬────────────────┘
                 │ POST /whatsapp/message
                 ↓
┌─────────────────────────────────┐
│     Express Server (Node.js)    │
│  - Middleware                   │
│  - Controllers                  │
│  - Services (AI, DB)            │
└────┬──────────────┬─────────────┘
     ↓              ↓
┌──────────┐  ┌──────────────┐
│  OpenAI  │  │ SQLite DB    │
│   GPT    │  │ (Local/Cloud)│
└──────────┘  └──────────────┘
```

Mais detalhes: [ARQUITETURA.md](./ARQUITETURA.md)

---

## 📁 Estrutura do Projeto

```
whatsapp-finance-bot/
├── whatsapp-finance-bot/         (Código do bot)
│   ├── src/
│   │   ├── config/               (DB, OpenAI)
│   │   ├── controllers/          (Lógica)
│   │   ├── middleware/           (Erros)
│   │   ├── routes/               (API)
│   │   ├── services/             (AI, BD)
│   │   ├── utils/                (Helpers)
│   │   └── index.js              (Start)
│   ├── .env                      (Variáveis)
│   ├── package.json
│   └── README.md
│
├── Documentação
├── GO_ONLINE_NOW.md              (Deploy rápido)
├── SETUP.md                      (Setup completo)
├── DEPLOY.md                     (Todas plataforms)
├── ARQUITETURA.md                (Técnico)
└── ...
```

---

## 🔐 Segurança

- ✅ Variáveis de ambiente em `.env` (nunca fazer push!)
- ✅ Validação de entrada (AI + validators)
- ✅ Isolamento de usuários por WhatsApp
- ✅ Escape de XML para Twilio
- ✅ Tratamento de erros global

---

## 💡 Customização

### Alterar Prompt de IA
Edite `src/services/aiService.js`:
```javascript
const SYSTEM_PROMPT = `
  Você é um assistente...
  [customize aqui]
`;
```

### Adicionar Categorias
Edite banco de dados em `src/config/database.js`

### Adicionar Funcionalidades
Veja [ARQUITETURA.md](./ARQUITETURA.md)

---

## 🐛 Troubleshooting

**Bot não responde?**
- [ ] Webhook URL correta no Twilio?
- [ ] Variáveis configuradas?
- [ ] Server está rodando?
- [ ] Veja logs em Replit/Railway/Vercel

**Database error?**
- Restart o servidor

**Porta em uso?**
- Nosso código já trata isso com `process.env.PORT`

Mais: [DEPLOY.md](./DEPLOY.md#-troubleshooting)

---

## 🚀 Deploy Rápido

### Replit (⭐ Recomendado)
```
https://replit.com → Node.js → Upload código → Configure vars → Run
```
Veja: [REPLIT_TUTORIAL.md](./REPLIT_TUTORIAL.md)

### Railway
```
https://railway.app → GitHub → Auto
```
Veja: [DEPLOY.md](./DEPLOY.md)

### Vercel / Render
Veja: [DEPLOY.md](./DEPLOY.md)

---

## 📊 Comparação Plataforms

| Plataforma | Custo | Sempre Online | Setup | Performance |
|-----------|-------|---|---|---|
| Replit | Grátis | ✅ | 5 min | ⭐⭐⭐ |
| Railway | $5/mês | ✅ | 10 min | ⭐⭐⭐⭐⭐ |
| Vercel | Grátis | ⚠️ | 10 min | ⭐⭐⭐⭐ |
| Render | Grátis | ⚠️ | 10 min | ⭐⭐⭐ |

---

## 📦 Dependências

```json
{
  "dotenv": "Variáveis de ambiente",
  "express": "Web server",
  "openai": "IA GPT",
  "sqlite3": "Banco de dados",
  "twilio": "WhatsApp API"
}
```

---

## 📝 Variáveis de Ambiente

```env
# Obrigatórias
OPENAI_API_KEY=sk-xxx...          # OpenAI API
TWILIO_SID=ACxxx...               # Twilio Account
TWILIO_TOKEN=xxx...               # Twilio Token

# Opcionais
PORT=3000                         # Porta (default: 3000)
NODE_ENV=development              # Ambiente
DB_PATH=./data/finance.db         # Banco dados
```

Copie `.env.example` para `.env` e preencha!

---

## 🤝 Contribuir

1. Fork o repositório
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit (`git commit -m 'Add some AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📄 Licença

MIT - Veja [LICENSE](./LICENSE) para detalhes

---

## 🎓 Aprenda

### Sobre WhatsApp Bot
- [Twilio WhatsApp API](https://www.twilio.com/docs/whatsapp)
- [WhatsApp Business API](https://developers.facebook.com/docs/whatsapp)

### Sobre Node.js
- [Express Guide](https://expressjs.com)
- [Node.js Docs](https://nodejs.org/docs)

### Sobre IA
- [OpenAI Docs](https://platform.openai.com/docs)
- [GPT Fine-tuning](https://platform.openai.com/docs/guides/fine-tuning)

---

## 🎉 Primeiros Passos

```
1. Leia: GO_ONLINE_NOW.md
2. Escolha plataforma (Replit recomendado)
3. Deploy em 5 minutos
4. Configure Twilio Webhook
5. Envie mensagem de teste
6. Bot responde ✅
```

---

## 🆘 Precisa de Help?

- **Quick Start**: [QUICKSTART.md](./QUICKSTART.md)
- **Online 24/7**: [GO_ONLINE_NOW.md](./GO_ONLINE_NOW.md)
- **Documentação**: [INDEX.md](./INDEX.md)
- **Troubleshooting**: [DEPLOY.md](./DEPLOY.md#-troubleshooting)

---

## 🌟 Créditos

Desenvolvido com ❤️ para pequenos negócios brasileiros.

---

**Ready? Comece com [GO_ONLINE_NOW.md](./GO_ONLINE_NOW.md)! 🚀**
