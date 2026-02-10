# 🚄 Deploy no RAILWAY em 10 Minutos

## ⏱️ Roadmap

```
1. GitHub (5 min)
2. Railway (2 min)
3. Variáveis (2 min)
4. Deploy ✅ (1 min)
```

---

## 🎯 PASSO 1: Enviar para GitHub (5 MIN)

### 1.1 Criar Repositório
```
→ https://github.com/new
→ Nome: whatsapp-finance-bot
→ Descrição: WhatsApp bot para gerenciar finanças
→ Public ou Private (sua escolha)
→ Create repository
```

### 1.2 Executar esses Comandos

Copie e cole tudo de uma vez no PowerShell:

```powershell
cd c:\Users\Breno\whatsapp-finance-bot

git init
git add .
git commit -m "Initial commit: WhatsApp Finance Bot"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/whatsapp-finance-bot.git
git push -u origin main
```

⚠️ **Substitua `SEU-USUARIO` pela URL que GitHub te deu!**

### 1.3 Verificar
```
Vá para https://github.com/seu-usuario/whatsapp-finance-bot
Veja se o código está lá ✅
```

---

## 🚄 PASSO 2: Conectar Railway (2 MIN)

### 2.1 Criar Conta
```
→ https://railway.app
→ Clique "Login"
→ Clique GitHub logo
→ Autorize Railway
```

### 2.2 Criar Novo Projeto
```
→ Dashboard Railway
→ "New Project"
→ "Deploy from GitHub"
```

### 2.3 Selecionar Repositório
```
→ Autorize GitHub se pedir
→ Procure "whatsapp-finance-bot"
→ Clique nele
→ "Deploy"
```

Railway começa a fazer deploy automaticamente! 🎉

---

## 🔑 PASSO 3: Variáveis de Ambiente (2 MIN)

### 3.1 Ir para Settings
```
→ Dashboard Railway
→ Seu projeto → "whatsapp-finance-bot"
→ Aba "Variables"
```

### 3.2 Adicionar Variáveis
Clique "New Variable" e adicione 3:

```
Variável 1:
Key: OPENAI_API_KEY
Value: sk-seu-token-aqui

Variável 2:
Key: TWILIO_SID
Value: ACseu-sid-aqui

Variável 3:
Key: TWILIO_TOKEN
Value: seu-token-aqui

(Opcional)
Key: NODE_ENV
Value: production

Key: PORT
Value: 3000
```

### 3.3 Salvar
Clique "Save" após cada uma!

---

## ✅ PASSO 4: Deploy (1 MIN)

Railway faz deploy automático!

### 4.1 Esperar Terminar
```
Dashboard → Seu projeto
Veja a aba "Deployments"
Quando ficar "RUNNING" (verde), está pronto!
```

### 4.2 Pegar URL
```
Clique no deployment
Vá para "Logs"
Procure por algo como:
"🚀 Servidor rodando em http://..."

OU

Na aba "Settings" → "Domains"
Railroad gera uma URL automática
(algo como: seu-projeto-production.up.railway.app)
```

### 4.3 Confirmar Status
```bash
curl https://seu-projeto-production.up.railway.app/whatsapp/health

Resposta esperada:
{"status":"ok","timestamp":"..."}
```

---

## 🔗 PASSO 5: Configurar Twilio (1 MIN)

### 5.1 Pegar URL do Railway
```
Dashboard Railway → Projeto → View Logs
Procure linhas como:
[INFO] 🚀 Servidor rodando em http://localhost:3000
[INFO] 🔗 Configure o webhook do Twilio para: http://seu-url.com/whatsapp/message

Copie a URL pública gerada pelo Railway
```

### 5.2 Configurar no Twilio
```
→ https://console.twilio.com
→ Messaging → Settings → Sandbox
→ Webhook URL:
   https://seu-projeto-production.up.railway.app/whatsapp/message
→ Método: POST
→ Salvar
```

---

## 🧪 TESTAR

Envie mensagem no WhatsApp:

```
Você: "Vendi 100 reais"
Bot: ✅ Venda registrada! 💰 R$100,00
```

✅ **PRONTO! Bot online!**

---

## 📊 O que Railway Faz

```
✅ Hospeda seu código
✅ Roda 24/7 (sempre online)
✅ Auto-restart se cair
✅ Deploy automático (quando você faz git push)
✅ Logs em tempo real
✅ Variáveis de ambiente seguras
✅ SSL/HTTPS automático
```

---

## 💰 Custo

```
Free:   $5 créditos/mês (suficiente!)
Pago:   $5/mês de crédito + uso adicional
```

Para esse bot: **$0-5/mês** 🎉

---

## 🔄 Atualizar Código

Quando quiser fazer mudanças:

```bash
# Edite os arquivos locais

# Adicione ao git
git add .

# Commit
git commit -m "Descrição da mudança"

# Push
git push origin main

# Railway detecta automaticamente e faz deploy!
```

Você vê o novo deployment em: Dashboard → Deployments

---

## 🆘 Problemas?

### ❌ Deployment falhou
```
→ Dashboard → Logs
→ Procure por erros em vermelho
→ Mais comum: Variáveis faltando
```

### ❌ Bot não responde
```
→ Webhook URL correta no Twilio?
→ Variáveis configuradas?
→ Ver logs: Dashboard → Logs
```

### ❌ Precisa de mais RAM/CPU
```
Railway escala automaticamente
Se ficar caro, considere Replit ou alterar plano
```

---

## 📚 Links Úteis

| O quê | Link |
|------|------|
| Railway Dashboard | https://railway.app/dashboard |
| Logs em tempo real | https://railway.app/project/[id]/deployments |
| Documentação | https://docs.railway.app |
| Pricing | https://railway.app/pricing |

---

## ✨ CHECKLIST FINAL

```
[ ] Repositório criado no GitHub
[ ] Código enviado (git push)
[ ] Conta Railway criada
[ ] Projeto conectado ao GitHub
[ ] Deployment RUNNING (verde)
[ ] Variáveis configuradas
[ ] Twilio Webhook atualizado
[ ] Teste WhatsApp respondeu
```

---

## 🎉 PRONTO!

```
✅ Código no GitHub
✅ Deploy automático no Railway
✅ Bot online 24/7
✅ Auto-update (git push = deploy)
✅ Custo: $5/mês (ou menos)
```

### Próximos passos:
1. **Monitorar**: Railway Dashboard
2. **Atualizar**: git push (auto-deploy)
3. **Escalar**: Quando crescer

---

**Comece agora em 10 minutos! 🚀**

Precisando de ajuda? Volte aqui!
