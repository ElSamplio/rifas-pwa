#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🎯 Configurando Rifas PWA...\n');

// Crear archivo .env.local si no existe
const envPath = path.join(process.cwd(), '.env.local');
if (!fs.existsSync(envPath)) {
  const envExample = fs.readFileSync(path.join(process.cwd(), 'env.example'), 'utf8');
  fs.writeFileSync(envPath, envExample);
  console.log('✅ Archivo .env.local creado');
} else {
  console.log('⚠️  El archivo .env.local ya existe');
}

console.log('\n📋 Próximos pasos:');
console.log('1. Configura tu proyecto en Firebase Console');
console.log('2. Habilita Authentication (Email, Google, Facebook)');
console.log('3. Habilita Realtime Database');
console.log('4. Copia la configuración a .env.local');
console.log('5. Ejecuta: npm run dev');
console.log('\n🚀 ¡Listo para comenzar!');

