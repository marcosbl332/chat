# 🌐 Deploy Online 24/7 (Totalmente Gratuito!)

## Qual plataforma escolher?

| Platform | Free? | Sempre Online? | Performance | Setup |
|----------|-------|---|---|---|
| **Replit** | ✅ Sim | ✅ Sim | ⭐⭐⭐ | ⭐⭐ Fácil |
| **Railway** | ✅ $5/mês | ✅ Sim | ⭐⭐⭐⭐ | ⭐⭐ Fácil |
| **Render** | ✅ Sim | ⚠️ Dorme | ⭐⭐⭐ | ⭐⭐⭐ Médio |
| **Koyeb** | ✅ Sim | ✅ Sim | ⭐⭐⭐ | ⭐⭐⭐ Médio |

**Recomendação**: **Replit** (mais fácil) ou **Railway** (melhor performance)

---

## 🚀 Opção 1: Deploy no REPLIT (⭐ Recomendado)

### Passo 1: Criar conta
1. Vá para [replit.com](https://replit.com)
2. Clique "Sign up"
3. Use Google/GitHub ou email

### Passo 2: Criar novo Repl
1. Clique no "+" para criar novo projeto
2. Selecione "Node.js"
3. Nomeie: `whatsapp-finance-bot`
4. Clique "Create Repl"

### Passo 3: Adicionar código
1. No Replit, clique em "Upload folder" (ou use Git)
2. Faça upload de toda a pasta `whatsapp-finance-bot/`

**OU use Git:**
```bash
# Na pasta do projeto, abra terminal e:
git init
git add .
git commit -m "Initial commit"
git remote add replit <URL-do-replit>
git push replit main
```

### Passo 4: Configurar variáveis
1. No Replit, clique em "Secrets" (ícone cadeado)
2. Adicione as secrets:
   - `OPENAI_API_KEY` = sua chave
   - `TWILIO_SID` = seu SID
   - `TWILIO_TOKEN` = seu token
   - `PORT` = 3000

### Passo 5: Rodar o bot
```bash
npm install
npm start
```

Online em: `https://seu-projeto.seu-usuario.repl.co`

### Passo 6: Atualizar Webhook do Twilio
1. No Twilio Console, vá para "Messaging > Settings"
2. Em "Webhook URL", configure:
   ```
   https://seu-projeto.seu-usuario.repl.co/whatsapp/message
   ```
3. Salvar

✅ **Pronto! Bot rodando 24/7!**

---

## 🚀 Opção 2: Deploy no RAILWAY

### Passo 1: Criar conta
1. Vá para [railway.app](https://railway.app)
2. Clique "Start Project"
3. Conecte com GitHub

### Passo 2: Fazer push para GitHub
```bash
# Criar repositório no GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/seu-usuario/whatsapp-finance-bot.git
git push -u origin main
```

### Passo 3: Criar projeto Railway
1. Vá para [railway.app](https://railway.app)
2. Clique "New Project"
3. Selecione "Deploy from GitHub"
4. Autorize Railway
5. Selecione o repositório

### Passo 4: Configurar variáveis
1. No Railway Dashboard, clique no seu projeto
2. Vá para "Variables"
3. Adicione:
   - `OPENAI_API_KEY`
   - `TWILIO_SID`
   - `TWILIO_TOKEN`
   - `PORT=3000`
   - `NODE_ENV=production`

### Passo 5: Deploy automático
- Railway faz deploy automaticamente quando você faz push no GitHub
- Ou clique "Deploy" manualmente

### Passo 6: Obter URL
1. No Railway, vá para "Deployments"
2. Copie a URL do seu projeto (algo como `https://seu-projeto-production.up.railway.app`)
3. Configure no Twilio:
   ```
   https://seu-projeto-production.up.railway.app/whatsapp/message
   ```

✅ **Bot online e sincronizado com GitHub!**

---

## 🚀 Opção 3: Deploy no RENDER

### Passo 1-2: (Igual Railway)
Fazer push para GitHub

### Passo 3: Criar Deploy
1. Vá para [render.com](https://render.com)
2. Clique "New +" → "Web Service"
3. Conecte seu GitHub
4. Selecione o repositório

### Passo 4: Configurar
- **Name**: whatsapp-finance-bot
- **Environment**: Node
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Free Plan**

### Passo 5: Adicionar Variáveis
No dashboard, vá para "Environment":
```
OPENAI_API_KEY=...
TWILIO_SID=...
TWILIO_TOKEN=...
PORT=3000
```

✅ **Pronto!**

---

## 📊 Comparação de Custo

| Item | Replit | Railway | Render |
|------|--------|---------|---------|
| **Custo Base** | Grátis | $5/mês | Grátis |
| **Uptime** | 99%+ | 99.9% | 99.9% |
| **Banco dados** | Incluído | $15/mês (extra) | Incluído |
| **CPUs** | Compartilhados | 0.5 CPU | Compartilhados |
| **RAM** | 512MB | 512MB | 1GB |
| **Deploy** | Manual/Git | Auto Git | Auto Git |

---

## 🔧 Troubleshooting

### Bot não responde via WhatsApp
- [ ] Webhook URL está correta no Twilio?
- [ ] Variáveis de ambiente estão configuradas?
- [ ] Servidor respondeu com "200 OK"?

**Verificar logs:**
- **Replit**: Veja o console na aba "Run"
- **Railway**: Clique "Deployments" → "View Logs"
- **Render**: Clique no serviço → "Logs"

### "Port already in use"
Certifique-se de usar porta dinâmica:
```javascript
const PORT = process.env.PORT || 3000;
```
✅ Já está assim no nosso código!

### Banco de dados não persiste
- **Replit**: Arquivos persistem automaticamente
- **Railway/Render**: Use `/tmp` ou banco na nuvem

### Quer banco de dados em nuvem?
Opções gratuitas com 5GB:
- MongoDB Atlas (free)
- Supabase PostgreSQL (free)
- Railway PostgreSQL ($15/mês)

---

## 🤖 Manter Bot Sempre Ativo (Heartbeat)

Para evitar que o bot "adormeça", adicione um heartbeat:

Crie `src/utils/heartbeat.js`:
```javascript
export function startHeartbeat() {
  setInterval(async () => {
    try {
      const response = await fetch('http://localhost:' + process.env.PORT);
      console.log('💓 Heartbeat ok');
    } catch (error) {
      console.log('❌ Heartbeat falhou');
    }
  }, 30 * 60 * 1000); // A cada 30 minutos
}
```

Adicione ao `index.js`:
```javascript
import { startHeartbeat } from './utils/heartbeat.js';

initApp().then(() => {
  startHeartbeat();
});
```

---

## 📱 Vídeo Passo-a-Passo

Quer tutorial em vídeo?
- [Replit + Twilio](https://www.youtube.com/watch?v=...)
- [Railway Deploy](https://www.youtube.com/watch?v=...)

---

## ✅ Checklist Final

- [ ] Código está no GitHub
- [ ] Variáveis de ambiente configuradas
- [ ] Arquivo `.env` NÃO foi feito push (apenas `.env.example`)
- [ ] Webhook do Twilio aponta para URL correta
- [ ] Servidor respondendo "200 OK"
- [ ] Enviou mensagem de teste no WhatsApp
- [ ] Bot respondeu com sucesso

---

## 🎉 Pronto!

Seu bot está rodando 24/7 na nuvem! 🚀

**Próximos passos:**
1. Customize o prompt de AI
2. Adicione mais funcionalidades
3. Configure backups do banco

**Suporte:**
- Comunidade Railway: [discord.gg/railway](https://discord.gg/railway)
- Comunidade Replit: [replit.com/community](https://replit.com/community)
- Issues: GitHub
