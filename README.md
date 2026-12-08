# Pampa Grain Consulting · Portal de clientes

Prototipo de aplicación web (instalable en el celular) para clientes de Pampa Grain Consulting.

## Funciones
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
logo.svg        Logo / ícono de la app
manifest.json   Configuración para instalarla como app
sw.js           Service worker (funciona sin conexión)
```
Todos los archivos van sueltos en la raíz del repositorio.

## Nota
Usuarios, precios de granos, cargas y noticias son datos de demostración dentro de `app.js`.
Para producción conviene conectar un backend con autenticación real.
