# 🚀 Guía de Instalación en Hostinger

Esta guía te ayudará a subir tu landing page IRPH a Hostinger.

## 📋 Requisitos Previos

1. Cuenta de Hostinger con Node.js habilitado
2. Acceso FTP/SFTP o Git (recomendado)
3. Panel de control de Hostinger (hPanel)

## 🔧 Opción 1: Subida por FTP/SFTP (Recomendado para principiantes)

### Paso 1: Preparar los archivos

Antes de subir, en tu computadora local ejecuta:

```bash
npm install
npm run build
```

Esto creará una carpeta `dist/` con el servidor compilado.

### Paso 2: Conectar por FTP

1. Abre FileZilla (o tu cliente FTP preferido)
2. Usa las credenciales FTP de Hostinger:
   - Host: `ftp.tudominio.com`
   - Usuario: Tu usuario de Hostinger
   - Contraseña: Tu contraseña de Hostinger
   - Puerto: 21

### Paso 3: Subir archivos

Sube estos archivos y carpetas a `public_html/`:
- `public/` (toda la carpeta)
- `dist/` (toda la carpeta)
- `server/` (toda la carpeta)
- `shared/` (toda la carpeta)
- `uploads/` (carpeta vacía, se llenará automáticamente)
- `package.json`
- `package-lock.json`

**NO subas:**
- `node_modules/` (se instalará en el servidor)
- `.git/`
- `.cache/`
- `.env` (lo crearás en el servidor)

### Paso 4: Instalar Node.js en Hostinger

1. Entra a tu hPanel de Hostinger
2. Ve a **Avanzado** → **Selector de Node.js**
3. Selecciona **Node.js 20.x**
4. Establece la ruta de la aplicación: `/home/usuario/public_html`
5. Guarda los cambios

### Paso 5: Instalar dependencias

1. En hPanel, ve a **Avanzado** → **Terminal SSH**
2. Ejecuta:

```bash
cd public_html
npm install --production
```

### Paso 6: Configurar variables de entorno

1. Crea un archivo `.env` en el servidor:

```bash
nano .env
```

2. Añade (si quieres emails):

```env
PORT=5000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=administracion@revellesabogados.es
SMTP_PASS=tu-contraseña-de-aplicacion
```

3. Guarda con `Ctrl+O`, Enter, `Ctrl+X`

### Paso 7: Iniciar la aplicación

En el Selector de Node.js de hPanel:
- **Archivo de aplicación**: `dist/index.js`
- **Modo de aplicación**: Producción
- **Puerto**: 5000

Haz clic en **Reiniciar aplicación**

## 🔧 Opción 2: Despliegue con Git (Recomendado para desarrolladores)

### Paso 1: Conectar repositorio Git

1. En hPanel, ve a **Git** → **Crear**
2. Pega la URL de tu repositorio (GitHub, GitLab, etc.)
3. Selecciona la rama: `main` o `master`
4. Ruta de destino: `/home/usuario/public_html`

### Paso 2: Configurar scripts de despliegue

En hPanel, en la sección de Git:

**Script de instalación:**
```bash
npm install --production
npm run build
```

**Script de inicio:**
```bash
npm start
```

### Paso 3: Desplegar

Haz clic en **Pull** para descargar y desplegar automáticamente.

## 🌐 Configurar dominio

1. En hPanel, ve a **Dominios**
2. Selecciona tu dominio
3. En **Gestión de DNS**, asegúrate de que apunta a tu hosting
4. En **Configuración de dominio**, establece la carpeta raíz: `public_html`

## 📧 Configurar Email (Opcional)

Si quieres recibir notificaciones de los leads:

### Con Gmail:

1. Ve a https://myaccount.google.com/apppasswords
2. Crea una contraseña de aplicación
3. Usa esa contraseña en tu `.env` como `SMTP_PASS`

### Con email de Hostinger:

```env
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=587
SMTP_USER=administracion@tudominio.com
SMTP_PASS=tu-contraseña-email
```

## 🔍 Verificar que funciona

1. Visita `https://tudominio.com`
2. Deberías ver la landing page
3. Prueba el formulario de contacto
4. Verifica que los emails llegan (si configuraste SMTP)

## 📊 Ver logs de la aplicación

En hPanel → Terminal SSH:

```bash
cd public_html
pm2 logs
```

O revisa los logs en **hPanel** → **Logs de errores**

## ⚠️ Solución de Problemas

### La página no carga

1. Verifica que Node.js está activo en el Selector de Node.js
2. Revisa los logs de error
3. Asegúrate de que el puerto es 5000

### El formulario no envía emails

1. Verifica que el archivo `.env` existe y tiene las credenciales correctas
2. Si usas Gmail, asegúrate de usar una contraseña de aplicación
3. Revisa los logs: `pm2 logs`

### Error 500

1. Ejecuta `npm run build` de nuevo
2. Verifica que todas las dependencias están instaladas: `npm install`
3. Revisa los logs para ver el error específico

## 🎯 Checklist Final

- [ ] Archivos subidos correctamente
- [ ] Node.js 20.x seleccionado en hPanel
- [ ] `npm install` ejecutado
- [ ] `npm run build` ejecutado
- [ ] `.env` configurado (si quieres emails)
- [ ] Aplicación iniciada desde el Selector de Node.js
- [ ] Dominio apuntando correctamente
- [ ] Página carga sin errores
- [ ] Formulario funciona
- [ ] Emails llegan (si configuraste SMTP)

## 📞 Soporte

Si tienes problemas, contacta con soporte de Hostinger o revisa su documentación:
https://support.hostinger.com/es/

---

¡Tu landing IRPH debería estar funcionando perfectamente! 🎉
