# Rifas PWA - Sistema de Rifas en Tiempo Real

Una Progressive Web Application (PWA) desarrollada con Next.js, TypeScript y Firebase para crear y gestionar rifas en tiempo real.

## 🚀 Características

- **PWA Completa**: Instalable en dispositivos móviles y de escritorio
- **Tiempo Real**: Actualizaciones instantáneas del estado de los puestos
- **Responsive**: Funciona perfectamente en móviles, tablets y escritorio
- **Autenticación Múltiple**: Email, Google, Facebook y teléfono
- **Roles de Usuario**: Administradores y participantes
- **Gestión Visual**: Colores intuitivos para el estado de los puestos
- **Participación Anónima**: Los usuarios pueden participar sin registrarse

## 🛠️ Tecnologías

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **UI Components**: PrimeReact
- **Backend**: Firebase (Authentication + Realtime Database)
- **PWA**: next-pwa

## 📋 Requisitos Previos

- Node.js 18+ 
- npm, yarn o pnpm
- Cuenta de Firebase

## ⚙️ Instalación

1. **Clona el repositorio**
```bash
git clone <tu-repositorio>
cd rifas-pwa
```

2. **Instala las dependencias**
```bash
npm install
# o
yarn install
# o
pnpm install
```

3. **Configura Firebase**
   - Ve a [Firebase Console](https://console.firebase.google.com/)
   - Crea un nuevo proyecto
   - Habilita Authentication (Email, Google, Facebook, Phone)
   - Habilita Realtime Database
   - Copia la configuración de tu proyecto

4. **Configura las variables de entorno**
```bash
cp env.example .env.local
```

Edita `.env.local` con tu configuración de Firebase:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=tu_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu_proyecto_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=tu_app_id
NEXT_PUBLIC_FIREBASE_DATABASE_URL=https://tu_proyecto-default-rtdb.firebaseio.com/
```

5. **Ejecuta el servidor de desarrollo**
```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🎯 Uso

### Para Administradores

1. **Registrarse**: Crea una cuenta y marca la opción "Quiero crear rifas"
2. **Crear Rifa**: Completa el formulario con título, descripción, premio, fecha y número de puestos
3. **Compartir**: Copia el link de invitación que se genera automáticamente
4. **Gestionar**: Ve el estado de los puestos en tiempo real y actualiza su estado (separado/pagado)

### Para Participantes

1. **Acceder**: Usa el link de invitación compartido por el administrador
2. **Participar**: Puedes registrarte o participar de forma anónima
3. **Seleccionar Puesto**: Haz clic en un puesto disponible (blanco)
4. **Confirmar**: Ingresa tu nombre para reservar el puesto

## 🎨 Estados de los Puestos

### Para Administradores:
- **Blanco**: Disponible
- **Amarillo**: Separado (reservado)
- **Rojo**: Pagado

### Para Participantes:
- **Blanco**: Disponible
- **Gris**: No disponible

## 📱 PWA

La aplicación es completamente instalable:
- En móviles: Agregar a pantalla de inicio
- En escritorio: Instalar desde el navegador
- Funciona offline (con limitaciones)

## 🚀 Despliegue

### Vercel (Recomendado)
```bash
npm run build
# Despliega en Vercel
```

### Otras plataformas
```bash
npm run build
npm start
```

## 🔧 Configuración de Firebase

### Authentication
Habilita los siguientes proveedores:
- Email/Password
- Google
- Facebook
- Phone (opcional)

### Realtime Database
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
      ".write": "auth != null"
    }
  }
}
```

## 📝 Estructura del Proyecto

```
src/
├── app/                 # Páginas de Next.js
├── components/          # Componentes React
│   ├── auth/           # Componentes de autenticación
│   └── raffle/         # Componentes de rifas
├── contexts/           # Contextos de React
├── lib/                # Configuración de Firebase
└── types/              # Tipos de TypeScript
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🆘 Soporte

Si tienes problemas o preguntas:
1. Revisa la documentación de Firebase
2. Verifica que las variables de entorno estén configuradas correctamente
3. Abre un issue en el repositorio

## 🔄 Próximas Características

- [ ] Notificaciones push
- [ ] Historial de rifas
- [ ] Estadísticas avanzadas
- [ ] Múltiples premios por rifa
- [ ] Sistema de pagos integrado
- [ ] Modo oscuro
