# 🚀 Guia de Instalação e Configuração

## Pré-requisitos

- ✅ Node.js 16+ (você já tem v24.13.1 instalado)
- ✅ npm (já instalado)
- Uma conta no [OpenAI](https://openai.com)
- Uma conta no [Twilio](https://twilio.com)

## Passo 1: Configurar OpenAI API

1. Vá para [platform.openai.com](https://platform.openai.com/account/api-keys)
2. Faça login ou crie uma conta
3. Clique em "API keys" no menu lateral
4. Clique em "Create new secret key"
5. Copie a chave (ela começa com `sk-`)
6. **Guarde em um lugar seguro!** Você não poderá ver novamente

## Passo 2: Configurar Twilio (WhatsApp)

### Criar Conta no Twilio
1. Vá para [twilio.com](https://twilio.com)
2. Clique em "Sign up" e crie uma conta
3. Você ganhará R$15 de crédito (suficiente para testes!)
4. Após logar, vá para [console.twilio.com](https://console.twilio.com)

### Obter SID e Token
1. No Twilio Console, você verá:
   - "Account SID" (algo como `ACxxxxxxxxx...`)
   - "Auth Token" (uma string aleatória grande)
2. Copie ambos

### Configurar WhatsApp Sandbox
1. No Twilio Console, vá para "Messaging > Settings"
2. Clique em "Sandbox"
3. Você verá um número tipo `+1 415-...`
4. Envie uma mensagem WhatsApp para este número com a mensagem: **"join [palavra-chave]"** (ex: "join elephant-book")
5. Você receberá uma confirmação de que foi adicionado ao sandbox

## Passo 3: Configurar Variáveis de Ambiente

1. Abra o arquivo `.env` na raiz do projeto:
```bash
OPENAI_API_KEY=sk-sua-chave-aqui
TWILIO_SID=ACsua-sid-aqui
TWILIO_TOKEN=seu-token-aqui
TWILIO_WHATSAPP_NUMBER=whatsapp:+1-sua-numero-twilio
```

2. Substitua os valores pelos seus dados reais

## Passo 4: Executar o Servidor

```bash
# Para desenvolvimento (com reload automático):
npm run dev

# Para produção:
npm start
```

Você deve ver:
```
✅ Banco de dados inicializado
🚀 Servidor rodando em http://localhost:3000
📱 Aguardando mensagens do WhatsApp...
```

## Passo 5: Configurar Webhook do Twilio

Se você quer testar via WhatsApp real:

### Opção A: Usar ngrok (Recomendado para Desenvolvimento)
```bash
# 1. Baixe ngrok em ngrok.com
# 2. Execute:
ngrok http 3000

# Você verá algo como:
# Forwarding https://ABC123.ngrok.io -> http://localhost:3000
```

### Opção B: Deploy para a Nuvem
- Use Heroku, Replit, Railway, ou Vercel
- Configure a URL pública

### Configurar URL no Twilio
1. No Twilio Console, vá para "Messaging > Settings"
2. Em "Webhook URL", adicione: `https://seu-url.com/whatsapp/message`
3. Método: **POST**
4. Salvar

## Passo 6: Testar o Bot

Agora envie mensagens para o número do Twilio:

**Exemplos de Mensagens:**
```
- Vendi 2 cortes a 40 reais
- Gastei 150 em produtos de limpeza
- Qual foi meu lucro neste mês?
- Resumo das vendas de hoje
```

O bot deve responder com confirmação e resumo!

## 🆘 Troubleshooting

### "OPENAI_API_KEY não está configurada"
- Verifique se o `.env` está no diretório raiz do projeto
- Certifique-se de usar `OPENAI_API_KEY` (não `OPENAI_KEY`)
- Reinicie o servidor

### "Banco de dados locked"
- Pode haver outra instância do servidor rodando
- Abra o terminal e execute: `lsof -i :3000` (Mac/Linux) ou no Windows: `netstat -ano | findstr :3000`
- Mate o processo: `kill -9 <PID>` ou `taskkill /PID <PID> /F`

### Webhook do Twilio não conecta
- Certifique-se de que o servidor está rodando
- Se usando ngrok, a URL muda toda vez - atualize no Twilio
- Verifique a URL no Twilio Console: "Webhooks" deve ter sua URL
- Teste com: curl -X POST http://localhost:3000/whatsapp/health

### Nenhuma resposta do bot
- Verifique se a API do Twilio está funcionando
- Veja os logs do servidor para erros
- Confirme que o sandbox do Whatsapp está configurado

## 📁 Estrutura do Projeto

```
whatsapp-finance-bot/
├── src/
│   ├── config/          # Configurações (DB, OpenAI)
│   ├── controllers/     # Lógica de controle
│   ├── middleware/      # Middleware Express
│   ├── routes/          # Rotas da API
│   ├── services/        # Serviços de AI e DB
│   ├── utils/           # Utilitários
│   └── index.js         # Arquivo principal
├── data/                # Banco de dados SQLite
├── .env                 # Variáveis locais (NÃO fazer push!)
├── .env.example         # Modelo de .env
├── package.json         # Dependências
└── README.md            # Documentação
```

## 📚 Próximos Passos

1. **Customizar prompts da IA**: Edite `src/services/aiService.js`
2. **Criar categorias padrão**: Adicione no banco de dados
3. **Implementar autenticação**: Adicione login por WhatsApp
4. **Deploy**: Use Heroku, Railway, ou Replit
5. **Backups**: Configure backup automático do banco SQLite

## 🎯 Dicas de Uso

- **Para vendas informais**: "Vendi" é suficiente, o bot entende contexto
- **Para um resumo completo**: "Me mostra tudo", "Como está meu faturamento?"
- **Para filtrar por período**: "Esta semana", "este mês", "hoje"
- **Para ver por categoria**: "Quanto gastei em aluguel?"

---

**Tudo pronto? Mande uma mensagem para o bot e comece a gerenciar suas finanças!** 🎉
