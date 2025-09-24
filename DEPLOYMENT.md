# Guía de Despliegue - Rifas PWA

## 🚀 Despliegue en Vercel (Recomendado)

### 1. Preparación
```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp env.example .env.local
# Editar .env.local con tu configuración de Firebase
```

### 2. Configurar Vercel
1. Ve a [vercel.com](https://vercel.com)
2. Conecta tu repositorio de GitHub
3. Configura las variables de entorno en Vercel:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
   - `NEXT_PUBLIC_FIREBASE_DATABASE_URL`

### 3. Desplegar
```bash
# Vercel se despliega automáticamente al hacer push
git add .
git commit -m "Deploy to Vercel"
git push origin main
```

## 🔥 Despliegue en Firebase Hosting

### 1. Instalar Firebase CLI
```bash
npm install -g firebase-tools
```

### 2. Configurar Firebase
```bash
# Iniciar sesión
firebase login

# Inicializar proyecto
firebase init

# Seleccionar:
# - Hosting
# - Realtime Database
# - Usar proyecto existente
```

### 3. Configurar Next.js para exportación estática
Actualiza `next.config.ts`:
```typescript
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
};
```

### 4. Desplegar
```bash
# Construir para producción
npm run build

# Desplegar
firebase deploy
```

## 🌐 Despliegue en Netlify

### 1. Configurar Netlify
1. Ve a [netlify.com](https://netlify.com)
2. Conecta tu repositorio
3. Configura las variables de entorno en Netlify

### 2. Configurar build
- Build command: `npm run build`
- Publish directory: `out`

### 3. Desplegar
```bash
# Netlify se despliega automáticamente
git push origin main
```

## 📱 Configuración PWA

### 1. Generar iconos
Usa herramientas como [PWA Builder](https://www.pwabuilder.com/) para generar iconos:
- 72x72
- 96x96
- 128x128
- 144x144
- 152x152
- 192x192
- 384x384
- 512x512

### 2. Colocar iconos
Coloca los iconos en `public/icons/` con los nombres:
- `icon-72x72.png`
- `icon-96x96.png`
- etc.

## 🔧 Configuración de Firebase

### 1. Authentication
Habilita los siguientes proveedores:
- Email/Password
- Google
- Facebook
- Phone (opcional)

### 2. Realtime Database
Configura las reglas de seguridad:
```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    },
    "raffles": {
      ".read": true,
      ".write": "auth != null",
      "$raffleId": {
        ".read": true,
        ".write": "auth != null && (data.child('adminId').val() === auth.uid || !data.exists())"
      }
    }
  }
}
```

### 3. Dominios autorizados
En Firebase Console > Authentication > Settings:
- Agrega tu dominio de producción
- Ejemplo: `https://tu-app.vercel.app`

## 🚨 Solución de Problemas

### Error: "Firebase not initialized"
- Verifica que las variables de entorno estén configuradas correctamente
- Asegúrate de que el archivo `.env.local` esté en la raíz del proyecto

### Error: "Permission denied"
- Verifica las reglas de la base de datos
- Asegúrate de que el usuario esté autenticado

### PWA no se instala
- Verifica que el `manifest.json` esté en la carpeta `public`
- Asegúrate de que el service worker esté registrado
- Usa HTTPS en producción

### Problemas de CORS
- Configura los dominios autorizados en Firebase
- Verifica que las URLs estén correctas

## 📊 Monitoreo

### 1. Analytics
- Configura Google Analytics en Firebase
- Monitorea el rendimiento de la PWA

### 2. Errores
- Usa Firebase Crashlytics para monitorear errores
- Revisa los logs de Vercel/Netlify

### 3. Performance
- Usa Lighthouse para auditar la PWA
- Monitorea Core Web Vitals

## 🔄 Actualizaciones

### 1. Actualizar la aplicación
```bash
# Hacer cambios
git add .
git commit -m "Update app"
git push origin main

# Vercel/Netlify se actualiza automáticamente
```

### 2. Actualizar Firebase
```bash
# Actualizar reglas de base de datos
firebase deploy --only database

# Actualizar hosting
firebase deploy --only hosting
```

## 📞 Soporte

Si tienes problemas:
1. Revisa los logs de la plataforma de despliegue
2. Verifica la configuración de Firebase
3. Consulta la documentación de Next.js PWA
4. Abre un issue en el repositorio

