# ⚡ INÍCIO RÁPIDO

## 1️⃣ Copie o arquivo .env
```bash
cp whatsapp-finance-bot/.env.example whatsapp-finance-bot/.env
```

## 2️⃣ Edite as variáveis de ambiente
Abra `whatsapp-finance-bot/.env` e preencha:
- `OPENAI_API_KEY`: Sua chave da OpenAI
- `TWILIO_SID`: Seu SID do Twilio
- `TWILIO_TOKEN`: Seu token do Twilio

## 3️⃣ Inicie o servidor
```bash
npm start          # Produção
npm run dev        # Desenvolvimento (com reload)
```

## 4️⃣ Configure o Webhook no Twilio
URL: `https://seu-dominio.com/whatsapp/message`
Método: `POST`

## 5️⃣ Teste enviando uma mensagem no WhatsApp!

---

### 🔗 Links Úteis
- [OpenAI API](https://platform.openai.com/account/api-keys)
- [Twilio Console](https://console.twilio.com)
- [Documentação Completa](./SETUP.md)
- [README](./whatsapp-finance-bot/README.md)

### 💬 Exemplos de Mensagens

```
✅ Vendi 2 cortes a 40
✅ Gastei 150 em produtos
✅ Qual foi meu lucro?
✅ Resumo deste mês
```

---
Pronto para começar? Veja [SETUP.md](./SETUP.md) para mais detalhes!
