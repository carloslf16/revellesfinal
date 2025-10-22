# Rafael Revelles Abogados - Landing IRPH

## Descripción del Proyecto

Landing page profesional para captación de clientes de reclamaciones IRPH (Índice de Referencia de Préstamos Hipotecarios). El sitio permite a los usuarios solicitar una valoración gratuita de su caso y subir documentación hipotecaria.

## Estructura del Proyecto (Simplificada)

```
├── public/              # Frontend estático (HTML, CSS, JS)
│   ├── index.html      # Página principal con SEO completo
│   ├── styles.css      # Estilos profesionales
│   ├── script.js       # Funcionalidad del formulario y FAQ
│   └── assets/         # Logo e imágenes
├── server/             # Backend Express + TypeScript
│   ├── index.ts        # Servidor principal
│   ├── routes.ts       # API de leads
│   └── storage.ts      # Almacenamiento en memoria
├── shared/             # Esquemas Zod compartidos
│   └── schema.ts       # Validación de datos
└── uploads/            # Archivos subidos por usuarios
```

## Tecnologías

- **Frontend**: HTML5, CSS3, JavaScript vanilla
- **Backend**: Node.js + Express + TypeScript
- **Validación**: Zod
- **Email**: Nodemailer
- **Uploads**: Multer

## API Endpoints

### POST /api/lead/irph
Crear nuevo lead de reclamación IRPH

**Campos del formulario:**
- `name` (string, requerido)
- `phone` (string, requerido)
- `email` (string, requerido)
- `mortgageYear` (string, opcional)
- `indexType` (string, opcional)
- `file` (archivo, opcional - PDF/JPG/PNG hasta 10MB)
- `rgpdConsent` (string, requerido - debe ser "true")

**Respuesta exitosa:**
```json
{
  "success": true,
  "leadId": "uuid",
  "message": "Solicitud recibida correctamente"
}
```

### GET /api/leads
Obtener todos los leads almacenados

## SEO Implementado

✅ Meta tags optimizados para "reclamar IRPH Granada"
✅ JSON-LD schemas: LegalService, LocalBusiness, FAQPage
✅ Open Graph y Twitter Cards
✅ Canonical URLs
✅ robots.txt y sitemap.xml
✅ Preconnect a Google Fonts
✅ Favicon optimizado

## Funcionalidades

- ✅ Formulario de contacto con validación
- ✅ Subida de archivos (escrituras hipotecarias)
- ✅ Email automático a administracion@revellesabogados.es
- ✅ FAQ con accordion interactivo
- ✅ Click-to-call responsive
- ✅ Botón WhatsApp flotante
- ✅ Scroll suave
- ✅ Consentimiento RGPD obligatorio
- ✅ Mobile-first responsive design

## Variables de Entorno (Opcionales)

```env
# Email (solo necesario si quieres notificaciones)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-email@gmail.com
SMTP_PASS=tu-contraseña-app

# Puerto (por defecto 5000)
PORT=5000
```

## Comandos

```bash
# Desarrollo
npm run dev

# Producción
npm run build
npm start
```

## Datos de Contacto

- **Nombre:** Rafael Revelles Abogados
- **Dirección:** Acera del Darro, 72, 3º Izq — 18005 Granada
- **Teléfono:** +34 958 52 20 02
- **Email:** administracion@revellesabogados.es
- **Horario:** Lunes a Viernes, 9:00-14:00 | 16:00-19:00

## Configuración en Replit

El proyecto está configurado y funcionando:
- ✅ Servidor Express en puerto 5000
- ✅ Archivos estáticos servidos desde /public
- ✅ API funcionando en /api/lead/irph
- ✅ Workflow configurado
- ✅ Deployment configurado para Autoscale

## Deploy a Hostinger

1. Sube todos los archivos vía FTP/Git
2. Instala Node.js en tu hosting
3. Ejecuta `npm install`
4. Ejecuta `npm run build && npm start`
5. Configura las variables de entorno si quieres email

## Próximas Mejoras

- Panel admin para gestionar leads
- Base de datos PostgreSQL para persistencia
- Calculadora IRPH funcional
- Integración con CRM
- Páginas satélite SEO (/irph/como-reclamar, etc)
