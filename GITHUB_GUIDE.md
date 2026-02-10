# 📤 Guia: Enviar para GitHub

Para fazer deploy em **Railway** ou **Render**, você precisa colocar seu código no GitHub.

## 1️⃣ Criar Repositório no GitHub

### Opção A: Via GitHub Web (Mais fácil)
1. Vá para https://github.com/new
2. Nome: `whatsapp-finance-bot`
3. Descrição: `Bot de WhatsApp para gerenciar finanças de pequenos negócios`
4. **Private** (opcional, mas recomendado)
5. Clique "Create repository"

### Opção B: Via GitHub CLI
```bash
gh repo create whatsapp-finance-bot --public --source=. --remote=origin --push
```

---

## 2️⃣ Fazer Push do Código

No seu terminal, na pasta raiz do projeto:

```bash
# Entrar na pasta
cd whatsapp-finance-bot

# Inicializar git (se não tiver)
git init

# Adicionar todos os arquivos
git add .

# Fazer commit
git commit -m "Initial commit: WhatsApp Finance Bot"

# Adicionar remote GitHub
git remote add origin https://github.com/SEU-USUARIO/whatsapp-finance-bot.git

# Fazer push
git branch -M main
git push -u origin main
```

Pronto! Código está no GitHub! ✅

---

## 3️⃣ Verificar no GitHub

1. Vá para https://github.com/seu-usuario/whatsapp-finance-bot
2. Você deve ver todos os arquivos
3. Veja se `.env` NÃO está lá (bom sinal!)

---

## 4️⃣ Fazer Deploy em Railway/Render

### Railway
```
1. Vá para https://railway.app
2. Clique "New Project"
3. "Deploy from GitHub"
4. Autorize e selecione seu repositório
5. Railway faz tudo automaticamente! ✨
```

### Render
```
1. Vá para https://render.com
2. Clique "New" → "Web Service"
3. Conecte GitHub
4. Selecione seu repositório
5. Deploy automático! ✨
```

---

## 5️⃣ Atualizar Código

Quando quiser fazer mudanças:

```bash
# Fazer mudança nos arquivos

# Adicionar mudanças
git add .

# Commit
git commit -m "Descrição da mudança"

# Push
git push origin main
```

**Railway/Render farão deploy automaticamente!** 🚀

---

## ⚠️ NÃO fazer push de:

- ❌ `.env` - Arquivo com senhas
- ❌ `node_modules/` - Dependências (npm install refaz)
- ❌ `data/` - Banco de dados local

**Protegidos por .gitignore** ✅

---

## 🔐 Proteger Tokens

1. **Nunca colocar no código**: `const token = "xyz"`
2. **Usar variáveis de ambiente**: `process.env.TWILIO_TOKEN`
3. **Secrets no Railway/Render/Replit**: Cada plataforma tem um lugar seguro

---

## ✅ Checklist

- [ ] Repositório criado no GitHub
- [ ] Código foi feito push
- [ ] `.env` NÃO está no repositório
- [ ] `.env.example` SIM está no repositório
- [ ] Railway/Render está sincronizado
- [ ] Webhook do Twilio aponta para URL correta

---

## 🎉 Pronto!

Seu bot está:
✅ Online
✅ Sincronizado com GitHub
✅ Atualiza automaticamente
✅ Rodando 24/7

**Próximo**: [DEPLOY.md](./DEPLOY.md) para opções de plataforma
