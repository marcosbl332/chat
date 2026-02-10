#!/usr/bin/env node

import 'dotenv/config';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('🔍 WhatsApp Finance Bot - Verificação de Setup\n');

// Verificar Node.js version
const nodeVersion = process.version;
console.log(`✅ Node.js: ${nodeVersion}`);

// Verificar variáveis de ambiente
console.log('\n📋 Variáveis de Ambiente:');
console.log(`  OPENAI_API_KEY: ${process.env.OPENAI_API_KEY ? '✅ Configurada' : '❌ Não configurada'}`);
console.log(`  TWILIO_SID: ${process.env.TWILIO_SID ? '✅ Configurada' : '❌ Não configurada'}`);
console.log(`  TWILIO_TOKEN: ${process.env.TWILIO_TOKEN ? '✅ Configurada' : '❌ Não configurada'}`);
console.log(`  PORT: ${process.env.PORT || 3000}`);

// Verificar dependências
console.log('\n📦 Dependências:');
try {
  import('express').then(() => console.log('  ✅ express'));
  import('openai').then(() => console.log('  ✅ openai'));
  import('sqlite3').then(() => console.log('  ✅ sqlite3'));
  import('dotenv').then(() => console.log('  ✅ dotenv'));
  import('twilio').then(() => console.log('  ✅ twilio'));
} catch (e) {
  console.log('  ❌ Erro ao verificar dependências');
}

// Verificar estrutura de pastas
console.log('\n📁 Estrutura de Pastas:');
import('fs').then(fs => {
  const srcPath = path.join(__dirname, 'src');
  if (fs.default.existsSync(srcPath)) {
    console.log('  ✅ src/');
    const subfolders = ['config', 'controllers', 'middleware', 'routes', 'services', 'utils'];
    subfolders.forEach(folder => {
      const folderPath = path.join(srcPath, folder);
      if (fs.default.existsSync(folderPath)) {
        console.log(`    ✅ ${folder}/`);
      }
    });
  }
});

console.log('\n✨ Setup verificado! Você pode rodar: npm start ou npm run dev\n');
