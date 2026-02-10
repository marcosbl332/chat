FROM node:20-alpine

WORKDIR /app

# Copiar packages
COPY package*.json ./

# Instalar dependências
RUN npm install --production

# Copiar código
COPY . .

# Expor porta
EXPOSE 3000

# Iniciar
CMD ["npm", "start"]
