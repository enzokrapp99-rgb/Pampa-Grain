# Pampa Grain Consulting · Portal de clientes

Prototipo de aplicación web (instalable en el celular) para clientes de Pampa Grain Consulting.

## Funciones
- Disponible en español, inglés y portugués
- Inicio de sesión con validación de usuario y contraseña
- Cotizaciones del dólar en vivo (dolarapi.com, cada 60 s)
- Precios de granos y calculadora FAS
- Seguimiento de cargas por cliente
- Mapa interactivo con documentación de exportación por país
- Noticias de Argentina y el mundo
- Contacto por correo

## Usuarios de prueba
| Correo | Contraseña |
|---|---|
| agro.delsur@demo.com | pampa2026 |
| cooperativa.norte@demo.com | granos123 |

## Publicar en GitHub Pages
1. Subí todos los archivos a un repositorio (todos sueltos, sin carpetas).
2. En el repositorio: **Settings → Pages → Branch: main / (root) → Save**.
3. En un minuto la app queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
4. Desde el celular: abrí ese link y elegí **Agregar a pantalla de inicio**.

## Archivos
```
index.html      Página principal
styles.css      Estilos (colores y tipografías de la marca)
app.js          Lógica: login, dólar, FAS, cargas, mapa, noticias
i18n.js         Traducciones (español, inglés y portugués)
logo.svg        Logo de la marca
icon-192.png    Ícono de la app (Android)
icon-512.png    Ícono de la app (Android, alta resolución)
apple-touch-icon.png  Ícono de la app (iPhone)
manifest.json   Configuración para instalarla como app
sw.js           Service worker (funciona sin conexión)
```
Todos los archivos van sueltos en la raíz del repositorio.

## Nota
Usuarios, precios de granos, cargas y noticias son datos de demostración dentro de `app.js`.
Para producción conviene conectar un backend con autenticación real.

## Instalar como app
La instalación solo funciona desde el link de GitHub Pages (https), no abriendo el archivo en la computadora.
- **Android (Chrome):** menú ⋮ → *Instalar aplicación*.
- **iPhone (Safari):** botón Compartir → *Agregar a pantalla de inicio*.
- **Computadora (Chrome/Edge):** ícono de instalar en la barra de direcciones.
