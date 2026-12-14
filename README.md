# Sabina - Pastelería

Landing page estática y adaptable para presentar el catálogo de fiestas y armar pedidos por WhatsApp.

## Probar localmente

Se puede abrir `index.html` directamente en un navegador. Para probarlo como un sitio local, desde esta carpeta ejecutá:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Después abrí `http://localhost:8000`. También podés usar la extensión Live Server de VS Code si ya la tenés.

## Configuración

Editá `js/config.js`:

- `whatsappNumber`: línea principal de WhatsApp, con código de país y área, solo dígitos, sin `+`, espacios ni guiones. La línea configurada es `5493764133659` (376 4133659).
- `whatsappAlternateNumber`: línea alternativa, con el mismo formato; está configurada como `5493764622669` (376 4622669). Se muestra en Contacto si es válida y distinta de la principal.
- En Contacto se muestran dos accesos directos, uno para cada línea de WhatsApp. La navegación del sitio lleva a Contacto y no abre WhatsApp desde botones repetidos.
- Si una línea no está configurada o coincide con la principal, se oculta su acceso. Si no queda ninguna línea válida, se indica que contacten por redes sociales.
- `email`: opcional, solo si Sabina quiere recibir consultas por correo.
- `instagram` y `facebook`: perfiles oficiales.
- `location`, `hours`, `contactMessage`, `products` y `text`: ubicación, horarios, mensaje de consulta, nombres confirmados de productos y textos principales del sitio.
- La ubicación se muestra una sola vez en la sección Contacto. La portada usa el logo original centrado, con su fondo blanco y sin foto de producto.

El número no queda oculto ni protegido al publicarlo: los valores del frontend son públicos. No agregues claves, contraseñas ni tokens a estos archivos.

## Identidad visual

La landing usa la paleta indicada por Sabina: blanco, rosa `#E393B1`, rosa claro `#F8C8D8`, verde salvia `#6B8F71` y verde suave `#D6E6D0`. Los tonos más oscuros del verde se reservan para texto pequeño y legible.

- `img/sabina-logo-principal.png`: copia sin editar del logo principal proporcionado.
- `img/sabina-logo-horizontal.png`: variante horizontal extraída por separado de la lámina de identidad.
- `img/sabina-isotipo.png`: ilustración de pastelería separada de la lámina y usada como favicon.
- `img/sabina-ornamento.png`: motivo decorativo extraído del logo para uso independiente.

Playfair Display, Montserrat y Dancing Script se sirven localmente desde `css/fonts/`, sin solicitudes a proveedores externos. Sus licencias SIL Open Font License están junto a los archivos. Si se reemplazan las variantes extraídas por originales de mayor resolución, mantené esos nombres o actualizá las rutas en `index.html`.

## Agregar, editar o quitar trabajos

1. Guardá las fotos originales autorizadas dentro de `img/`. Las imágenes actuales se optimizaron como JPEG; para nuevas fotos, exportalas como WebP o JPEG optimizado antes de agregarlas.
2. Abrí `js/catalog.js` y agregá o editá objetos dentro de `window.SABINA_WORKS`.
3. Cada trabajo usa:
   - `category`: `tortas-y-tartas` o `galletitas`. La página ofrece esos dos filtros más «Todos».
   - `title`: nombre confirmado del trabajo.
   - `description`: descripción opcional, solo con detalles confirmados.
   - `images`: una o más rutas relativas a imágenes locales dentro de `img/`, cada una con su texto `alt`. La galería conserva el encuadre completo de cada foto, sin recortar el producto.
4. Para quitar una publicación, eliminá su objeto de la lista. Si no hay trabajos con imágenes válidas, la galería muestra un estado vacío en vez de contenido inventado.

La página filtra rutas inseguras y muestra únicamente entradas con al menos una imagen local válida.

La navegación queda accesible al desplazarse; los controles principales tienen áreas de interacción ampliadas y el menú móvil se puede cerrar con Escape. La página respeta la preferencia del sistema para reducir movimiento.

## Origen y permisos de las fotos

Instagram no permitió acceder a las publicaciones desde este entorno. El catálogo usa fotos locales que compartiste: no se usaron imágenes de stock o generadas. Se revisaron las fotos nuevas, se evitaron tomas duplicadas y, a pedido de Sabina, también se incluyeron trabajos personalizados con nombres o dedicatorias y diseños inspirados en personajes. Antes de subir la página a un hosting público, confirmá que tenés autorización para publicar las fotos y los nombres que aparecen en ellas.

## Publicar

Es un sitio estático: no necesita instalar paquetes ni contratar un backend. Podés subir la carpeta a un hosting estático. Para GitHub Pages, creá un repositorio nuevo para este proyecto, subí los archivos y elegí la rama/carpeta de publicación en **Settings → Pages**. Después de cada actualización del catálogo, volvé a subir los cambios.

`robots.txt` solicita a algunos rastreadores de IA que no indexen el sitio. Es una preferencia voluntaria, no un control de acceso: el contenido público puede ser copiado o capturado. Un sitio estático tampoco puede aplicar cabeceras HTTP de seguridad universales; si se elige un hosting, configurá allí HTTPS y cabeceras como CSP, `X-Content-Type-Options`, `Referrer-Policy` y `Permissions-Policy`. La página no carga scripts de terceros ni recopila datos, lo que mantiene acotada la superficie de ataque.

## Pendiente antes de publicar

- Confirmar que las fotos seleccionadas y los nombres o dedicatorias visibles pueden publicarse.
- Confirmar que ambas líneas de WhatsApp estén correctas y reciban consultas.
- Revisar que los horarios y perfiles de redes sigan siendo correctos antes de publicar.
- Elegir el hosting y configurar las cabeceras de seguridad que admita.
