# 📝 Guia: Colocar Online em 5 Minutos

## ✅ RESUMO
1. Criar conta no Replit
2. Fazer upload do código
3. Configurar variáveis (OPENAI_KEY, TWILIO_SID, TWILIO_TOKEN)
4. Rodar
5. Ligar Webhook no Twilio

---

## 🚀 PASSO A PASSO REPLIT

### 1. Criar Conta (2 min)
```
https://replit.com → Sign up com Google → Pronto!
```

### 2. Upload do Código (1 min)
**Opção A: Drag & Drop**
- Vá para https://replit.com/new
- Selecione "Node.js"
- Faça upload da pasta `whatsapp-finance-bot/`

**Opção B: Git (Recomendado)**
```bash
# No seu terminal local:
cd whatsapp-finance-bot
git init
git add .
git commit -m "whatsapp bot"

# Copie a URL do Replit e:
git push replit main
```

### 3. Configurar Variáveis (1 min)
No Replit:
1. Clique no cadeado 🔒 (Secrets)
2. Adicione 3 variáveis:
   ```
   OPENAI_API_KEY = sk-xxx...
   TWILIO_SID = AC...
   TWILIO_TOKEN = xxx...
   PORT = 3000
   ```
3. Salvar

### 4. Rodar Bot (1 min)
No Replit, clique "Run" (ou terminal):
```bash
npm install
npm start
```

Você verá:
```
✅ Banco de dados inicializado
🚀 Servidor rodando em http://localhost:3000
📱 Aguardando mensagens do WhatsApp...
```

### 5. Configurar Twilio (1 min)
Copy esta URL do Replit:
```
https://seu-projeto.USUARIO.repl.co
```

Vá ao Twilio Console:
1. Messaging → Settings → Sandbox
2. **Webhook URL**:
   ```
   https://seu-projeto.USUARIO.repl.co/whatsapp/message
   ```
3. Método: POST
4. Salvar

✅ **Pronto! Bot online 24/7!**

---

## 🌐 URLs Importantes

| O quê | Onde |
|------|------|
| Replit | https://replit.com |
| Twilio Console | https://console.twilio.com |
| OpenAI API Keys | https://platform.openai.com/api-keys |
| Deploy Docs | [DEPLOY.md](./DEPLOY.md) |
| Arquitetura | [ARQUITETURA.md](./ARQUITETURA.md) |

---

## 💬 Testar

Envie uma mensagem no WhatsApp para o número do Twilio:

```
Você: "Vendi 100 reais"
Bot: ✅ Venda registrada! 💰 R$100,00

Você: "Qual foi meu lucro?"
Bot: 📊 RESUMO...
```

---

## 🆘 Se não funcionar

**Check:**
- [ ] Variáveis configuradas no Replit?
- [ ] Webhook URL está correta no Twilio?
- [ ] Servidor está rodando (verde em Replit)?
- [ ] Veja logs clicando "Logs" em Replit

**Erro comum:**
```
❌ Variáveis faltando
→ Você esqueceu de adicionar as Secrets no Replit
```

---

## 🎯 Próximas Melhorias

- [ ] Adicione mais funcionalidades
- [ ] Customize o prompt de AI
- [ ] Configure backup do banco

---

**Parabéns! Bot online!** 🎉
