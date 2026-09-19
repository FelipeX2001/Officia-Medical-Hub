# Officia Medical Coworking — Landing page

Landing page comercial de **Officia Medical Coworking**, un espacio de coworking médico y odontológico ubicado en Piura, Perú. La web presenta los consultorios, los servicios incluidos, la plataforma digital Officia, las funciones de inteligencia artificial y los canales de contacto para profesionales de la salud interesados en alquilar un espacio.

Este documento describe el producto, su contenido, la arquitectura del frontend, las interacciones disponibles, el proceso de desarrollo y los puntos que todavía requieren conexión con servicios reales.

---

## Índice

- [Descripción general](#descripción-general)
- [Objetivos de la web](#objetivos-de-la-web)
- [Recorrido de la página](#recorrido-de-la-página)
- [Funcionalidades actuales](#funcionalidades-actuales)
- [Estado de las funcionalidades](#estado-de-las-funcionalidades)
- [Identidad visual](#identidad-visual)
- [Arquitectura técnica](#arquitectura-técnica)
- [Estructura de archivos](#estructura-de-archivos)
- [Imágenes y recursos](#imágenes-y-recursos)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Scripts disponibles](#scripts-disponibles)
- [Configuración de Vite](#configuración-de-vite)
- [SEO y metadatos](#seo-y-metadatos)
- [Responsive y accesibilidad](#responsive-y-accesibilidad)
- [Mantenimiento y personalización](#mantenimiento-y-personalización)
- [Pendientes conocidos](#pendientes-conocidos)
- [Verificación antes de publicar](#verificación-antes-de-publicar)

---

## Descripción general

Officia Medical Coworking ofrece consultorios médicos y odontológicos listos para trabajar, con servicios operativos y tecnología especializada para profesionales de la salud. La landing page está diseñada como una experiencia de una sola página: el visitante puede conocer la propuesta, revisar los espacios, ver los servicios y contactar a Officia sin cambiar de página.

### Público objetivo

- Médicos independientes.
- Odontólogos.
- Profesionales de la salud que necesitan un consultorio por demanda.
- Especialistas que buscan reducir costos operativos.
- Clínicas o equipos médicos interesados en una solución tecnológica compartida.
- Profesionales que desean trabajar con agenda, expediente clínico digital y herramientas de IA.

### Propuesta comunicada

La página presenta a Officia como una alternativa flexible al alquiler tradicional de un consultorio, combinando:

- Espacios médicos y odontológicos equipados.
- Recepción, secretaría, limpieza y soporte operativo.
- Internet de fibra óptica y áreas comunes.
- Plataforma digital propia para la gestión clínica.
- Historia clínica digital y dictado clínico con inteligencia artificial.
- Portales para pacientes, laboratorios y convenios.
- API para integraciones y automatizaciones.

---

## Objetivos de la web

1. Explicar qué es Officia y por qué es diferente de un consultorio tradicional.
2. Mostrar visualmente los consultorios disponibles.
3. Comunicar el valor de la plataforma digital y sus funciones clínicas.
4. Presentar los servicios incluidos y los beneficios operativos.
5. Generar contactos mediante teléfono, redes sociales, WhatsApp y formulario.
6. Llevar a los usuarios registrados a la aplicación de Officia.
7. Crear una primera impresión profesional, tecnológica y confiable.

---

## Recorrido de la página

La página se renderiza en el siguiente orden:

| Orden | Sección | Ancla | Propósito |
| ---: | --- | --- | --- |
| 1 | Barra de navegación | — | Navegación interna, inicio de sesión y llamada a la acción. |
| 2 | Hero | — | Presentación principal de Officia y acceso rápido a la información. |
| 3 | Identidad | `#identidad` | Explica qué es Officia y su visión. |
| 4 | Por qué Officia | `#por-que-officia` | Presenta beneficios como calidad, economía, libertad y networking. |
| 5 | Plataforma | `#plataforma` | Describe la plataforma de gestión clínica. |
| 6 | IA | `#ia` | Comunica el dictado clínico por voz y la asistencia con IA. |
| 7 | Portales | `#portales` | Presenta los portales para pacientes, laboratorios y convenios. |
| 8 | Funciones | `#funciones` | Resume las funciones principales del software. |
| 9 | Consultorios | `#consultorios` | Muestra los espacios y sus servicios incluidos. |
| 10 | Áreas comunes | `#areas` | Presenta las zonas compartidas y el ambiente de trabajo. |
| 11 | Servicios | `#servicios` | Resume los servicios operativos incluidos. |
| 12 | Seguridad y entorno | `#seguridad` | Comunica vigilancia, parqueo y cercanía a servicios de salud. |
| 13 | Sponsors | `#sponsors` | Muestra aliados y proveedores del ecosistema médico. |
| 14 | Contacto | `#contacto` | Ubicación, teléfonos, redes, mapa y formulario. |
| 15 | Footer | — | Cierre de la página, datos de contacto y redes sociales. |

---

## Funcionalidades actuales

### Navegación

- Navbar fija en la parte superior.
- La barra cambia de apariencia cuando el usuario hace scroll:
  - Fondo translúcido.
  - Desenfoque de fondo.
  - Sombra ligera.
  - Menor altura vertical.
- En escritorio se muestran los enlaces a las principales secciones.
- En móvil se utiliza un menú desplegable con iconos de menú y cierre.
- Los enlaces usan anclas internas para desplazarse suavemente por la página.
- El botón **Iniciar sesión** abre `https://app.officia.pe` en una nueva pestaña.
- El botón **Agenda una visita** está visible en desktop y móvil como llamada a la acción visual.

### Hero

El bloque inicial utiliza una imagen de recepción y comunica:

- La marca Officia Medical Coworking.
- La posibilidad de trabajar en un consultorio equipado.
- Accesos hacia la plataforma y hacia la información de contacto.

### Carrusel de consultorios

El componente `OfficeCarousel` se utiliza en la sección de consultorios.

- Utiliza `embla-carousel-react`.
- Tiene reproducción automática cada 3 segundos.
- Se detiene temporalmente al pasar el cursor sobre el carrusel.
- Permite navegación manual con flechas.
- Incluye paginación por puntos.
- Tiene desplazamiento circular (`loop`).
- En desktop muestra una imagen central amplia y parte de las imágenes contiguas.
- En móvil muestra una imagen por vez para conservar la legibilidad.
- Las imágenes se cargan de forma diferida, excepto la primera.
- Los consultorios Premium y Ejecutivo se distinguen con una insignia.

Actualmente se incluyen fotografías remotas de los consultorios 1 al 12, con varias imágenes para cada espacio.

### Widget flotante de WhatsApp

El componente `WhatsAppWidget` aparece fijo en la esquina inferior derecha.

- Número configurado: **+51 986 840 142**.
- Enlace generado: `https://wa.me/51986840142`.
- Abre WhatsApp en una nueva pestaña.
- Incluye un mensaje inicial prellenado:

  > Hola, me interesa conocer más sobre Officia Medical Coworking. ¿Podrían darme información sobre los consultorios y la plataforma?

- El botón utiliza el color oficial de WhatsApp.
- Tiene una animación de pulso para llamar la atención.
- En desktop muestra una etiqueta al pasar el cursor.
- El tamaño actual del botón es de 64 px.

### Contacto

La sección de contacto incluye:

- Dirección: Calle Los Rosales I-21 — Urb. Miraflores, Los Rosales Mz H1 SUB LOTE.
- Teléfono de Mirella Arellano: `980 514 905`.
- Teléfono de Renatto Arellano: `969 233 274`.
- Enlaces a Facebook, X e Instagram.
- Vista visual de la ubicación en Piura.
- Formulario con nombre, email o teléfono y mensaje.
- Estado visual de confirmación después del envío.
- Opción para volver a enviar otro mensaje.

### Consultorios

La sección ofrece dos tipos de espacio:

#### Consultorio médico

Incluye, entre otros elementos:

- Aire acondicionado.
- Escritorio y silla para el doctor.
- Sillas para pacientes.
- Camilla reclinable de tres posiciones.
- Coche de curaciones.
- Lavador y mobiliario.
- Recepción y secretaría.
- Plataforma Officia.
- Historia clínica digital con IA.
- Portal del paciente y API personal.
- Internet de fibra óptica.
- Impresora y papelería.
- Limpieza, desinfección y esterilización.

#### Consultorio odontológico

Incluye, entre otros elementos:

- Aire acondicionado.
- Unidad dental eléctrica.
- Pantalla LED con cámara intraoral.
- Escritorio y silla para el doctor.
- Silla para acompañante.
- Plataforma Officia.
- Historia clínica digital con IA.
- Odontograma digital SVG con dictado por voz.
- Portal del paciente y API personal.
- Internet de fibra óptica.
- Impresora y papelería.
- Limpieza, desinfección y esterilización.

También se muestran adicionales como lockers, dirección fiscal, instrumental de medición, radiografía portátil, RVG, lámpara halógena y ultrasonido.

---

## Estado de las funcionalidades

La siguiente tabla evita confundir una interacción visual con una integración de producción:

| Funcionalidad | Estado | Detalle |
| --- | --- | --- |
| Navegación interna | Implementada | Las anclas llevan a las secciones de la misma página. |
| Menú móvil | Implementado | Se abre y se cierra desde el botón del header. |
| Login | Implementado | Abre `https://app.officia.pe` en una pestaña nueva. |
| Widget de WhatsApp | Implementado | Abre una conversación con número y mensaje prellenado. |
| Carrusel de consultorios | Implementado | Autoplay, flechas, puntos y layout responsive. |
| Teléfonos | Implementado | Enlaces `tel:` accionables desde dispositivos compatibles. |
| Redes sociales | Implementado | Enlaces externos a Facebook, X e Instagram. |
| Formulario de contacto | Demostrativo | Cambia al estado “Mensaje enviado”, pero todavía no transmite datos. |
| Mapa | Demostrativo | Usa una imagen estática visual; todavía no es un mapa interactivo embebido. |
| Agenda una visita | Pendiente de conexión | El botón está presentado, pero todavía no tiene destino o flujo de agenda configurado. |
| Autenticación en la landing | No aplica | La landing solo deriva a la aplicación externa de Officia. |
| Persistencia de datos | No aplica actualmente | La landing no guarda formularios ni preferencias en una base de datos. |

---

## Identidad visual

La interfaz utiliza una identidad sobria y tecnológica asociada al sector salud:

- **Fuente principal:** Montserrat.
- **Color primario / navy:** `#0A192F`.
- **Color secundario:** `#1E3A8A`.
- **Color de acento / cyan:** `#0EA5E9`.
- **Fondo cálido:** `#F4F1EA`.
- **Verde de WhatsApp:** `#25D366`.
- Tarjetas translúcidas tipo glassmorphism.
- Bordes redondeados amplios.
- Fondos con gradientes radiales suaves.
- Animaciones de entrada al entrar en el viewport.
- Interacciones de hover en botones, tarjetas, enlaces e imágenes.

Los tokens de color y tipografía están definidos en `src/index.css`. La clase visual `glass-panel` se utiliza en paneles destacados y `glass-card` en tarjetas con efecto translúcido.

---

## Arquitectura técnica

### Stack

- **React** para la interfaz.
- **TypeScript** para tipado estático.
- **Vite** como servidor de desarrollo y empaquetador.
- **Tailwind CSS v4** para estilos utilitarios.
- **Framer Motion** para animaciones de entrada y transición.
- **Lucide React** para iconos.
- **Embla Carousel** para el carrusel de consultorios.
- **Wouter** para el enrutamiento.
- **TanStack React Query** disponible en el shell de la aplicación.
- **Radix UI** para componentes accesibles reutilizables.
- **pnpm** como gestor de paquetes del monorepo.

### Renderizado y routing

La aplicación se inicia en `src/main.tsx`, que monta `App` sobre el elemento `#root` del HTML.

`src/App.tsx` configura:

- `QueryClientProvider`.
- `TooltipProvider`.
- Router de Wouter.
- Ruta principal `/`.
- Página `NotFound` para rutas no reconocidas.
- `Toaster` para notificaciones reutilizables.

La landing se compone en `src/pages/Landing.tsx`, que organiza las secciones en el orden de lectura de la página.

### Backend y datos

La landing actual funciona principalmente como frontend estático. No utiliza llamadas activas al API para renderizar el contenido principal. La dependencia del cliente API compartido permanece disponible por la configuración del monorepo, pero las secciones actuales usan contenido definido en componentes y enlaces externos.

---

## Estructura de archivos

```text
artifacts/officia-landing/
├── index.html                  # HTML base, SEO y metadatos sociales
├── package.json                # Dependencias y scripts de la landing
├── tsconfig.json               # Configuración TypeScript del frontend
├── vite.config.ts              # Configuración de Vite, alias y rutas
├── public/
│   ├── favicon.svg             # Favicon
│   └── opengraph.jpg           # Imagen disponible para compartir
└── src/
    ├── main.tsx                # Punto de entrada
    ├── App.tsx                 # Shell y routing
    ├── index.css               # Tokens, Tailwind y estilos globales
    ├── assets/images/          # Imágenes locales de la landing
    ├── pages/
    │   ├── Landing.tsx         # Composición de la página principal
    │   └── not-found.tsx       # Vista para rutas inexistentes
    ├── components/
    │   ├── sections/           # Secciones propias de Officia
    │   └── ui/                 # Componentes reutilizables y primitives
    ├── hooks/
    │   ├── use-mobile.tsx      # Detección de breakpoint móvil
    │   └── use-toast.ts        # Estado de notificaciones
    └── lib/
        └── utils.ts            # Utilidades compartidas, incluida combinación de clases
```

### Secciones propias

Los componentes de contenido de Officia se encuentran en:

```text
src/components/sections/
├── AIVoice.tsx
├── CommonAreas.tsx
├── Contact.tsx
├── Footer.tsx
├── Hero.tsx
├── Identity.tsx
├── Navbar.tsx
├── Offices.tsx
├── Platform.tsx
├── Portals.tsx
├── Security.tsx
├── Services.tsx
├── SoftwareFeatures.tsx
├── Sponsors.tsx
└── WhyOfficia.tsx
```

Los componentes específicos de la experiencia actual son:

- `src/components/ui/OfficeCarousel.tsx`
- `src/components/ui/WhatsAppWidget.tsx`

---

## Imágenes y recursos

### Imágenes locales

Estas imágenes están dentro del proyecto y se pueden importar desde los componentes:

- `src/assets/images/hero-reception.png`
- `src/assets/images/medical-room.png`
- `src/assets/images/dental-room.png`

### Imágenes remotas

La landing también carga recursos desde URLs externas:

- Logo de Officia alojado en Postimages.
- Fotografías de consultorios alojadas en Google Cloud Storage.
- Imagen utilizada como fondo visual del mapa.
- Google Fonts para Montserrat.

Si una imagen remota cambia de ubicación o deja de estar disponible, debe sustituirse por una copia local o por una URL estable. Para una publicación de producción es recomendable servir las imágenes críticas desde un almacenamiento controlado por el proyecto.

---

## Instalación y ejecución

El proyecto forma parte de un monorepo pnpm. Desde la raíz del repositorio:

```bash
pnpm install
```

Para iniciar la landing en desarrollo:

```bash
pnpm --filter @workspace/officia-landing run dev
```

El servidor utiliza:

- `PORT` si la variable está definida.
- Puerto `3000` como valor local predeterminado.
- Host `0.0.0.0` para permitir el acceso desde el preview.

Para abrir una versión estática compilada:

```bash
pnpm --filter @workspace/officia-landing run build
pnpm --filter @workspace/officia-landing run serve
```

> En el entorno de Replit, la forma recomendada de iniciar la web es utilizar el workflow administrado de la aplicación. El preview se sirve desde la ruta configurada para el artifact.

---

## Scripts disponibles

Los scripts definidos en `artifacts/officia-landing/package.json` son:

| Comando | Uso |
| --- | --- |
| `pnpm --filter @workspace/officia-landing run dev` | Inicia Vite en modo desarrollo con HMR. |
| `pnpm --filter @workspace/officia-landing run build` | Genera el bundle de producción en `dist/public`. |
| `pnpm --filter @workspace/officia-landing run serve` | Sirve el bundle compilado con Vite Preview. |
| `pnpm --filter @workspace/officia-landing run typecheck` | Comprueba los tipos TypeScript sin emitir archivos. |

Desde la raíz también se puede validar todo el workspace:

```bash
pnpm run typecheck
```

---

## Configuración de Vite

`vite.config.ts` contiene la configuración específica de la landing:

- Alias `@` apuntando a `src`.
- Alias `@assets` apuntando a `attached_assets` del monorepo.
- `base` configurada mediante `BASE_PATH`.
- Salida de producción en `dist/public`.
- Servidor accesible desde `0.0.0.0`.
- `allowedHosts: true` para permitir el acceso mediante el proxy de preview.
- Integraciones de Replit activas durante el desarrollo cuando corresponde.

### Variables de entorno

| Variable | Uso | Valor predeterminado |
| --- | --- | --- |
| `PORT` | Puerto de Vite y preview. | `3000` |
| `BASE_PATH` | Prefijo base de la aplicación. | `/` |
| `NODE_ENV` | Controla plugins de desarrollo. | Depende del entorno |
| `REPL_ID` | Habilita plugins específicos de Replit durante desarrollo. | No requerido manualmente |

La landing no requiere claves secretas para ejecutarse en su estado actual.

---

## SEO y metadatos

Los metadatos están definidos en `index.html`:

- Idioma del documento: `es`.
- Título: `Officia Medical Coworking | Consultorios médicos y odontológicos en Piura`.
- Descripción orientada a búsquedas locales.
- Keywords relacionadas con coworking médico, consultorios, Piura y gestión clínica.
- Autor: Officia Medical Coworking.
- `theme-color` navy.
- Open Graph para Facebook y otras plataformas.
- Twitter Card `summary_large_image`.
- Locale social `es_PE`.
- Favicon SVG.

La imagen social actual está configurada mediante una URL remota. Si se reemplaza por una imagen local, se deben actualizar `og:image` y `twitter:image` simultáneamente.

---

## Responsive y accesibilidad

La interfaz contempla distintos tamaños de pantalla:

- Navegación completa en desktop.
- Menú desplegable en móvil.
- Grillas que pasan de dos columnas a una columna.
- Carrusel de una imagen en móvil y vista amplia con imágenes contiguas en desktop.
- Botones y enlaces con etiquetas accesibles.
- Atributos `alt` en imágenes principales y del carrusel.
- `aria-label` en controles del carrusel, redes sociales y WhatsApp.
- Enlaces externos con `target="_blank"` y `rel="noopener noreferrer"`.
- Movimiento reducido en el contenido al utilizar animaciones de entrada controladas por viewport.
- `scroll-behavior: smooth` para las anclas internas.

Al modificar la interfaz, se debe verificar especialmente:

1. Que el menú móvil no quede oculto detrás del contenido.
2. Que el widget de WhatsApp no cubra botones en pantallas pequeñas.
3. Que las imágenes mantengan `alt` descriptivo.
4. Que los botones tengan contraste suficiente sobre fondos claros y oscuros.
5. Que los controles del carrusel sigan siendo utilizables con teclado y toque.

---

## Mantenimiento y personalización

### Cambiar el número de WhatsApp

Editar `src/components/ui/WhatsAppWidget.tsx`:

```ts
const phone = "51986840142";
```

El valor debe conservar únicamente dígitos, incluyendo el código de país y sin el signo `+`, espacios ni guiones.

Para cambiar el primer mensaje, editar la constante `message` en el mismo componente.

### Cambiar la URL de la aplicación

La URL del botón de login está duplicada para desktop y móvil en:

```text
src/components/sections/Navbar.tsx
```

Actualmente apunta a:

```text
https://app.officia.pe
```

Si la dirección definitiva cambia, actualizar ambos enlaces.

### Agregar o quitar fotografías de consultorios

Las fotografías y sus etiquetas están declaradas en el arreglo `SLIDES` dentro de:

```text
src/components/sections/Offices.tsx
```

Cada slide tiene la siguiente forma:

```ts
{
  url: "https://ejemplo.com/imagen.jpg",
  label: "Consultorio 1",
  premium: true
}
```

La propiedad `premium` es opcional y activa la insignia destacada.

### Editar teléfonos y redes sociales

Los datos de teléfono, dirección y redes están en:

```text
src/components/sections/Contact.tsx
src/components/sections/Footer.tsx
```

Cuando se modifique un dato comercial, conviene actualizarlo en ambos archivos para evitar inconsistencias entre la sección de contacto y el pie de página.

### Editar colores y tipografía

Los tokens globales se encuentran en:

```text
src/index.css
```

El cambio de `--primary`, `--secondary`, `--accent`, `--background` o `--app-font-sans` actualiza gran parte de la identidad visual sin tener que modificar cada componente.

### Editar el contenido de las secciones

Cada bloque de contenido está aislado en un componente dentro de `src/components/sections`. Para conservar el orden de la página, modificar el contenido dentro del componente correspondiente y cambiar el orden únicamente desde `src/pages/Landing.tsx`.

---

## Pendientes conocidos

Los siguientes puntos están identificados para una siguiente iteración:

1. Conectar el formulario de contacto con un flujo real de WhatsApp, email o API.
2. Reemplazar el mapa visual por un mapa interactivo embebido de Google Maps.
3. Revisar y completar las tildes y signos de puntuación del contenido en español.
4. Definir el destino real del botón **Agenda una visita**.
5. Confirmar que `https://app.officia.pe` sea la URL definitiva de la aplicación.
6. Evaluar servir localmente el logo y las fotografías críticas para reducir dependencia de URLs externas.
7. Revisar la imagen utilizada para Open Graph y reemplazar el logo por una portada optimizada si se dispone de una.

---

## Verificación antes de publicar

Antes de entregar una nueva versión:

```bash
pnpm --filter @workspace/officia-landing run typecheck
pnpm --filter @workspace/officia-landing run build
```

También se recomienda revisar manualmente:

- Vista desktop y móvil.
- Apertura y cierre del menú móvil.
- Enlaces de navegación interna.
- Botón de inicio de sesión.
- Widget de WhatsApp y mensaje prellenado.
- Flechas, puntos y reproducción automática del carrusel.
- Enlaces de teléfono y redes sociales.
- Estado de éxito del formulario.
- Carga de la imagen principal, favicon y metadatos para compartir.
- Ausencia de errores en la consola del navegador.

---

## Licencia y propiedad del contenido

La marca, los textos, el logo, las fotografías de los consultorios y los datos comerciales pertenecen a Officia Medical Coworking o a sus respectivos titulares. Antes de reutilizar la landing fuera del proyecto, confirmar los permisos de uso de todos los recursos externos.