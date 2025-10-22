# Landing IRPH - Rafael Revelles Abogados

Landing page profesional para captación de clientes de reclamaciones IRPH en Granada.

## 📁 Estructura del Proyecto

```
├── public/              # Archivos estáticos (HTML, CSS, JS, imágenes)
│   ├── index.html      # Página principal
│   ├── styles.css      # Estilos CSS
│   ├── script.js       # JavaScript del frontend
│   └── assets/         # Imágenes y recursos
├── server/             # Backend Express.js
│   ├── index.ts        # Servidor principal
│   ├── routes.ts       # Rutas API
│   ├── storage.ts      # Almacenamiento de datos
│   └── vite.ts         # Utilidades
├── shared/             # Código compartido
│   └── schema.ts       # Esquemas de validación Zod
└── uploads/            # Archivos subidos por usuarios

```

## 🚀 Instalación y Uso

### Desarrollo

```bash
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5000`

### Producción

```bash
npm install
npm run build
npm start
```

## 📋 Variables de Entorno

Crea un archivo `.env` con:

```env
# Email (opcional - para notificaciones)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-email@gmail.com
SMTP_PASS=tu-contraseña-de-aplicación

# Puerto (opcional, por defecto 5000)
PORT=5000
```

## 🌐 Subir a Hostinger

### Opción 1: FTP/SFTP

1. Sube todos los archivos del proyecto a tu carpeta `public_html`
2. Instala Node.js en tu hosting (desde cPanel o panel de control)
3. Ejecuta `npm install` en el servidor
4. Ejecuta `npm run build && npm start`

### Opción 2: Git Deploy

1. Conecta tu repositorio Git desde el panel de Hostinger
2. Configura el build command: `npm install && npm run build`
3. Configura el start command: `npm start`

## 📬 API Endpoints

- `POST /api/lead/irph` - Crear nuevo lead de reclamación IRPH
  - Campos: name, phone, email, mortgageYear (opcional), indexType (opcional), file (opcional)
  - Sube archivos PDF, JPG o PNG hasta 10MB
  - Envía email a administracion@revellesabogados.es

- `GET /api/leads` - Obtener todos los leads

## 📞 Contacto

**Rafael Revelles Abogados**
- Dirección: Acera del Darro, 72, 3º Izq — 18005 Granada
- Teléfono: +34 958 52 20 02
- Email: administracion@revellesabogados.es

## 📄 Licencia

© 2025 Rafael Revelles Abogados. Todos los derechos reservados.
