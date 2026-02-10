# ⚡ QUICK REFERENCE - Cola Rápida

## 🎯 COMEÇAR AGORA (5 MINUTOS)

```
1. https://replit.com → Sign up
2. New project → Node.js
3. Arraste pasta aqui
4. 🔒 Secrets. Adicione:
   - OPENAI_API_KEY = sk-...
   - TWILIO_SID = AC...
   - TWILIO_TOKEN = ...
5. npm install && npm start
6. Copie URL: https://seu-projeto.repl.co
7. Twilio Console → Messaging → Webhook:
   https://seu-projeto.repl.co/whatsapp/message
8. PRONTO! ✅
```

---

## 📋 VARIÁVEIS DE AMBIENTE

```env
# OBRIGATÓRIO
OPENAI_API_KEY=sk-sua-chave-aqui
TWILIO_SID=seu-sid-aqui
TWILIO_TOKEN=seu-token-aqui

# OPCIONAL
PORT=3000
NODE_ENV=development
DB_PATH=./data/finance.db
```

---

## 🔗 LINKS ESSENCIAIS

| Item | URL |
|------|-----|
| OpenAI Keys | https://platform.openai.com/api-keys |
| Twilio Console | https://console.twilio.com |
| Replit | https://replit.com |
| Railway | https://railway.app |
| GitHub | https://github.com |

---

## 📁 COMANDOS GIT

```bash
# Setup inicial
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/seu-user/...
git push -u origin main

# Depois cada mudança
git add .
git commit -m "Descrição"
git push origin main
```

---

## 💻 COMANDOS NODE

```bash
# Setup
npm install

# Rodar localmente
npm start                 # Produção
npm run dev              # Desenvolvimento (reload)

# Verificar errors
npm run lint             # Se tiver eslint

# Deploy
# Replit/Railway faz automático!
```

---

## 📊 PLATAFORMS

| | Replit | Railway | Vercel | Render |
|---|--------|---------|---------|---------|
| Custo | Grátis | $5/mês | Grátis | Grátis |
| Online | ✅ | ✅ | ⚠️ | ⚠️ |
| Setup | 5 min | 10 min | 10 min | 15 min |
| Recomendado | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐ |

---

## 🧪 TESTAR

```bash
# Localmente
curl http://localhost:3000

# Online
curl https://seu-url.com/whatsapp/health

# Resposta esperada
{"status":"ok","timestamp":"2026-02-10T..."}
```

---

## 🐛 ERROS COMUNS

| Erro | Solução |
|------|---------|
| "OPENAI_KEY missing" | Adicione em Secrets/Env |
| "Port in use" | Mudar porta no .env |
| "Database locked" | Reiniciar servidor |
| "Webhook invalid" | Revisar URL no Twilio |
| "Bot não responde" | Veja logs em plataform |

---

## 📝 ESTRUTURA

```
whatsapp-finance-bot/
├── src/
│   ├── config/          # DB, OpenAI
│   ├── controllers/     # Logic
│   ├── middleware/      # Errors
│   ├── routes/          # API
│   ├── services/        # AI, BD
│   ├── utils/           # Helpers
│   └── index.js         # Start
├── .env                 # Secrets (não fazer push!)
├── .env.example         # Template
├── package.json         # Deps
└── README.md            # Docs
```

---

## 🔐 SEGURANÇA

```
❌ NÃO fazer PUSH:
   - .env
   - node_modules/
   - data/ (banco)

✅ FAZER PUSH:
   - .env.example
   - Código fonte
   - Documentação
   - package.json
```

---

## 🎛️ TWILIO SETUP

```
1. https://twilio.com → Sign up
2. Console → Messaging → Settings
3. Sandbox → "Join with: [palavra]"
4. Copiar ACCOUNT_SID + AUTH_TOKEN
5. Webhook URL: seu-app/whatsapp/message
```

---

## 🤖 MENSAGENS TESTE

```
Envie ao bot:
✅ "Vendi 100 reais"
✅ "Gastei 50 em produtos"
✅ "Qual foi meu lucro?"
✅ "Resumo deste mês"

Bot deve responder! ✨
```

---

## 📚 DOCUMENTAÇÃO

| Doc | Conteúdo |
|-----|----------|
| [START_HERE.md](./START_HERE.md) | Mapa visual |
| [GO_ONLINE_NOW.md](./GO_ONLINE_NOW.md) | Deploy em 5 min |
| [REPLIT_TUTORIAL.md](./REPLIT_TUTORIAL.md) | Guia Replit |
| [README_MAIN.md](./README_MAIN.md) | Overview |
| [ARQUITETURA.md](./ARQUITETURA.md) | Código |
| [GITHUB_GUIDE.md](./GITHUB_GUIDE.md) | Git |
| [DEPLOY.md](./DEPLOY.md) | Todas plataforms |
| [INDEX.md](./INDEX.md) | Tudo |

---

## ⏱️ TIMELINE

```
5 min    → Bot rodando localmente
10 min   → Conta Replit criada
15 min   → Código online
20 min   → Twilio configurado
25 min   → Bot responde no WhatsApp ✅
```

---

## 🚀 PRÓXIMOS PASSOS

1. [START_HERE.md](./START_HERE.md)
2. [GO_ONLINE_NOW.md](./GO_ONLINE_NOW.md)
3. Escolha plataform
4. Siga passo-a-passo
5. Bot online! 🎉

---

## 💡 DICAS PRO

```javascript
// Customize AI
src/services/aiService.js → SYSTEM_PROMPT

// Adicione features
src/services/transactionService.js

// Customize resposta
src/controllers/messageController.js → reply

// Adicione rotas
src/routes/whatsapp.js → router.post()
```

---

**COMECE AGORA:** [GO_ONLINE_NOW.md](./GO_ONLINE_NOW.md) 🚀
