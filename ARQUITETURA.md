# 🏗️ Arquitetura do Projeto

## Visão Geral

```
┌─────────────────────┐
│   WhatsApp/Twilio   │
└──────────┬──────────┘
           │ POST /whatsapp/message
           ↓
┌─────────────────────────────────┐
│  Express Server (index.js)       │
│  - Receita de mensagens         │
│  - Middleware de erro           │
└──────────┬──────────────────────┘
           │
           ↓
┌─────────────────────────────────┐
│  Message Controller             │
│  - Processa requisição          │
│  - Orquestra os serviços        │
└──────────┬──────────────────────┘
           │
      ┌────┴────┬──────────────┐
      ↓         ↓              ↓
   ┌──────┐  ┌──────┐    ┌───────────┐
   │ AI   │  │ DB   │    │ Validators│
   │Service│ │Service│   │ & Utils   │
   └──────┘  └──────┘    └───────────┘
      ↓         ↓
  ┌────────────────────┐
  │ Banco de Dados SQL │
  │ (SQLite)           │
  └────────────────────┘
```

## Componentes

### 1. Config (`src/config/`)

**database.js**
- Inicializa conexão SQLite
- Cria tabelas automaticamente
- Fornece wrapat para async queries: `run()`, `get()`, `all()`

**openai.js**
- Inicializa cliente OpenAI
- Exporta instância singleton
- Fallback para placeholder em dev

### 2. Services (`src/services/`)

**aiService.js**
- Interpreta mensagens naturais com GPT
- Classifica tipo: venda, despesa, relatório, outro
- Extrai: valor, descrição, categoria
- System prompt otimizado para pequenos negócios

**transactionService.js**
- CRUD de usuários
- CRUD de transações
- Geração de relatórios
- Filtros por período: hoje, semana, mês, total
- Agrupamento por categoria

### 3. Controllers (`src/controllers/`)

**messageController.js**
- Handler principal para mensagens
- Orquestra: AI → Validação → DB → Resposta
- Formatação de respostas
- Tratamento de erros

### 4. Routes (`src/routes/`)

**whatsapp.js**
- `POST /whatsapp/message` - Recebe mensagens (Twilio)
- `GET /whatsapp/health` - Health check

### 5. Middleware (`src/middleware/`)

**errorHandler.js**
- Middleware global de erros
- Função wrap para async/await
- Logging com context

### 6. Utils (`src/utils/`)

**validators.js**
- Validação de número WhatsApp
- Validação de transações
- Validação de resposta AI

**formatters.js**
- Formatação de moeda (BRL)
- Formatação de datas
- Escape de caracteres XML (Twilio)
- Formatação de relatórios

**logger.js**
- Log estruturado com timestamp
- Níveis: INFO, ERROR, WARN

## Fluxo de Dados

### Receber Mensagem
```javascript
// 1. Twilio envia POST para /whatsapp/message
{
  Body: "Vendi 2 cortes a 40",
  From: "whatsapp:+551199999999"
}

// 2. messageController recebe
// 3. Pega ou cria usuário
// 4. Passa para aiService
// 5. AI retorna:
{
  tipo: "venda",
  valor: 80,
  descricao: "2 cortes",
  categoria: "serviço"
}

// 6. Valida resposta
// 7. Salva no banco
// 8. Retorna resposta XML para Twilio
<Response>
  <Message>✅ Venda registrada: R$80,00</Message>
</Response>
```

### Gerar Relatório
```javascript
// 1. Usuário: "Qual foi meu lucro?"
// 2. AI retorna: { tipo: "relatorio", periodo: "total" }
// 3. BD retorna:
{
  vendas: 500,
  despesas: 200,
  lucro: 300,
  transacoesPorcategoria: [...]
}

// 4. Formata e retorna:
📊 RESUMO FINANCEIRO
💰 Vendas: R$500,00
💸 Despesas: R$200,00
📈 Lucro: R$300,00
📊 Margem: 60.0%

Vendas por Categoria:
• Serviço: R$500,00 (5x)

Despesas por Categoria:
• Produto: R$200,00 (2x)
```

## Banco de Dados

### Tabela: users
```sql
id (int, PK)
phone (text, UNIQUE) -- whatsapp:+551199999999
business_name (text)
created_at (datetime)
```

### Tabela: transactions
```sql
id (int, PK)
user_id (int, FK)
tipo (text) -- "venda" ou "despesa"
valor (real)
descricao (text)
categoria (text)
data (datetime)
```

### Tabela: categories
```sql
id (int, PK)
user_id (int, FK)
nome (text)
tipo (text)
UNIQUE(user_id, nome, tipo)
```

## Segurança

### ✅ Implementado
- Validação de entrada (AI + validators)
- Isolamento de usuários por phone
- Variáveis sensíveis em .env
- Escape de XML para Twilio resposta

### ⚠️ Futuros
- Rate limiting por usuário
- Autenticação por PIN
- Criptografia de dados sensíveis
- Auditoria de transações
- Backup automático

## Escalabilidade

### Melhorias Possíveis
1. **Cache**: Redis para relatórios frequentes
2. **Queue**: Bull para processar mensagens em background
3. **Microserviços**: Separar AI, DB, Twilio
4. **Multi-DB**: PostgreSQL para produção
5. **Workers**: Processamento paralelo de mensagens
6. **CDN**: Para distribuição global

## Variáveis de Ambiente

```env
# Obrigatórias
OPENAI_API_KEY=sk-...
TWILIO_SID=AC...
TWILIO_TOKEN=...

# Opcionais
PORT=3000 (default)
NODE_ENV=development|production
DB_PATH=./data/finance.db (default)
```

## Logs

Estrutura padrão:
```
[TIMESTAMP] [LEVEL] MESSAGE [DATA]
[2026-02-10T20:45:15] [INFO] Novo usuário criado: whatsapp:+551199999999
[2026-02-10T20:45:16] [ERROR] Erro ao salvar transação {...}
```

---

**Pronto para desenvolver? Comece pelo [README.md](./whatsapp-finance-bot/README.md)!**
