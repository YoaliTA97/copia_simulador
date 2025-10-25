# 🚀 Guía de Deploy a Firebase Hosting

**Fecha:** 15 de Octubre, 2025
**Proyecto:** Multi-Site Deploy (3 apps independientes)

---

## 📋 **Pre-requisitos**

Antes de deployar, asegúrate de tener:

- [x] Node.js instalado (18+)
- [x] npm/pnpm instalado
- [x] Cuenta de Google
- [ ] Firebase CLI instalado
- [ ] Proyecto Firebase creado
- [ ] 3 sites configurados en Firebase

---

## 🔧 **Paso 1: Instalar Firebase CLI** (5 min)

### Si usas npm:
```bash
npm install -g firebase-tools
```

### Si usas pnpm:
```bash
pnpm add -g firebase-tools
```

### Verificar instalación:
```bash
firebase --version
# Debe mostrar: 13.x.x o superior
```

---

## 🔐 **Paso 2: Login a Firebase** (2 min)

```bash
firebase login
```

Esto abrirá tu navegador para autenticarte con Google.

---

## 🏗️ **Paso 3: Crear Proyecto en Firebase** (10 min)

### Opción A: Desde la consola web
1. Ve a https://console.firebase.google.com
2. Click en "Agregar proyecto"
3. Nombre: `datalpine-multi-site` (o el que prefieras)
4. Deshabilita Google Analytics (opcional)
5. Click en "Crear proyecto"

### Opción B: Desde CLI
```bash
firebase projects:create datalpine-multi-site
```

### Copiar el Project ID
Una vez creado, copia el **Project ID** (ej: `datalpine-multi-site-a1b2c`)

---

## 🌐 **Paso 4: Crear los 3 Sites** (10 min)

Usa el Project ID que copiaste:

```bash
# Configurar proyecto actual
firebase use datalpine-multi-site-a1b2c

# Crear los 3 sites
firebase hosting:sites:create simulador-datalpine
firebase hosting:sites:create datalpine-web
firebase hosting:sites:create teseo-data-lab
```

**Output esperado:**
```
✔ Created site simulador-datalpine
✔ Created site datalpine-web
✔ Created site teseo-data-lab
```

---

## ⚙️ **Paso 5: Actualizar .firebaserc** (2 min)

Abre el archivo `.firebaserc` y reemplaza `tu-proyecto-firebase-id` con tu Project ID real:

```json
{
  "projects": {
    "default": "datalpine-multi-site-a1b2c"
  },
  "targets": {
    "datalpine-multi-site-a1b2c": {
      "hosting": {
        "simulador": ["simulador-datalpine"],
        "datalpine": ["datalpine-web"],
        "teseo": ["teseo-data-lab"]
      }
    }
  }
}
```

---

## 🏗️ **Paso 6: Build de las Apps** (5 min)

```bash
# Build de las 3 apps
npm run build:all

# O individualmente:
npm run build:simulador
npm run build:datalpine
npm run build:teseo
```

**Verifica que se crearon las carpetas:**
```bash
ls dist/
# Debe mostrar: simulador/  datalpine/  teseo/
```

---

## 🚀 **Paso 7: Deploy** (5 min)

### Deploy de las 3 apps a la vez:
```bash
firebase deploy --only hosting
```

### O deploy individual:
```bash
# Solo simulador
firebase deploy --only hosting:simulador-datalpine

# Solo datalpine
firebase deploy --only hosting:datalpine-web

# Solo teseo
firebase deploy --only hosting:teseo-data-lab
```

**Output esperado:**
```
✔ Deploy complete!

Project Console: https://console.firebase.google.com/project/datalpine-multi-site-a1b2c

Hosting URLs:
- simulador-datalpine: https://simulador-datalpine.web.app
- datalpine-web: https://datalpine-web.web.app
- teseo-data-lab: https://teseo-data-lab.web.app
```

---

## 🌍 **Paso 8: Configurar Dominios Personalizados** (30 min)

Ahora que tus apps están desplegadas, configura tus dominios reales.

### En Firebase Console:

1. Ve a **Hosting** en la consola
2. Para cada site, click en "Agregar dominio personalizado"
3. Sigue el wizard:

#### **Site 1: simulador-datalpine**
- Dominio: `simulador.datalpine.mx`
- Firebase te dará registros DNS para configurar
- Agrega esos registros en tu proveedor de DNS (Hostgator, GoDaddy, etc.)

#### **Site 2: datalpine-web**
- Dominio: `datalpine.mx`
- También agrega `www.datalpine.mx` (opcional)
- Configura los registros DNS proporcionados

#### **Site 3: teseo-data-lab**
- Dominio: `teseodata.com`
- También agrega `www.teseodata.com` (opcional)
- Configura los registros DNS proporcionados

### Ejemplo de registros DNS a agregar:

Para `datalpine.mx`:
```
Tipo: A
Nombre: @
Valor: 151.101.1.195 (o el que Firebase te indique)
TTL: 3600

Tipo: TXT
Nombre: @
Valor: firebase-hosting=xyz123... (el que Firebase te dé)
TTL: 3600
```

**Nota:** La propagación DNS puede tardar de 5 minutos a 48 horas.

---

## 🔄 **Paso 9: Workflow de Deploy Continuo**

De ahora en adelante, para actualizar tus sitios:

```bash
# 1. Hacer cambios en el código
# 2. Build
npm run build:all

# 3. Deploy
firebase deploy --only hosting

# O deploy selectivo si solo cambiaste una app:
firebase deploy --only hosting:datalpine-web
```

---

## 🎯 **URLs Finales Esperadas**

Después de configurar dominios:

| App | URL Temporal (Firebase) | URL Final (Tu Dominio) |
|-----|-------------------------|------------------------|
| **Simulador** | simulador-datalpine.web.app | simulador.datalpine.mx |
| **DatAlpine** | datalpine-web.web.app | datalpine.mx |
| **Teseo** | teseo-data-lab.web.app | teseodata.com |

---

## 🐛 **Troubleshooting**

### Error: "Firebase CLI not found"
```bash
npm install -g firebase-tools
```

### Error: "Project not found"
Verifica que el Project ID en `.firebaserc` sea correcto:
```bash
firebase projects:list
```

### Error: "Site already exists"
Los sites ya están creados, puedes omitir ese paso.

### Error: "Deploy failed"
Verifica que existan las carpetas:
```bash
ls dist/simulador
ls dist/datalpine
ls dist/teseo
```

Si no existen, corre:
```bash
npm run build:all
```

### Dominio no resuelve
- Verifica registros DNS en tu proveedor
- Espera hasta 48 horas para propagación
- Usa https://dnschecker.org para verificar

---

## 🔒 **Seguridad: Variables de Entorno**

Para conectar con tu backend en Hostgator, crea archivos `.env`:

### `.env.production`
```bash
VITE_API_URL=https://api.datalpine.mx
VITE_CDN_URL=https://cdn.datalpine.mx
VITE_ENVIRONMENT=production
```

### `.env.development`
```bash
VITE_API_URL=http://localhost:3000
VITE_CDN_URL=http://localhost:3000
VITE_ENVIRONMENT=development
```

**Importante:**
- NO subas `.env` a Git
- Agrega `.env*` a tu `.gitignore`

---

## 📊 **Monitoreo Post-Deploy**

Después del deploy:

1. **Verifica las URLs temporales** (*.web.app)
2. **Verifica que los dominios resuelvan** (después de DNS)
3. **Prueba la navegación** en cada sitio
4. **Verifica en diferentes dispositivos** (mobile, desktop)
5. **Checa Google PageSpeed Insights**
6. **Revisa Firebase Console** → Hosting → Uso

---

## ✅ **Checklist de Deploy**

- [ ] Firebase CLI instalado
- [ ] Login a Firebase completado
- [ ] Proyecto Firebase creado
- [ ] 3 sites creados
- [ ] `.firebaserc` actualizado con Project ID real
- [ ] `npm run build:all` ejecutado
- [ ] Build exitoso (carpetas en `dist/`)
- [ ] `firebase deploy` ejecutado
- [ ] Deploy exitoso
- [ ] URLs temporales funcionando (*.web.app)
- [ ] Dominios personalizados configurados
- [ ] Registros DNS agregados
- [ ] Dominios funcionando (después de propagación)

---

## 🆘 **Soporte**

Si tienes problemas:

1. Revisa los logs de deploy:
   ```bash
   firebase deploy --debug
   ```

2. Verifica el estado del proyecto:
   ```bash
   firebase projects:list
   firebase hosting:sites:list
   ```

3. Consulta la documentación oficial:
   - https://firebase.google.com/docs/hosting
   - https://firebase.google.com/docs/hosting/multisites

---

**Siguiente Paso:** Ejecutar Paso 1 - Instalar Firebase CLI
