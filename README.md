# Officia Medical Coworking

Landing page comercial de **Officia Medical Coworking**, un espacio de coworking médico y odontológico ubicado en Piura, Perú.

La web presenta los consultorios, los servicios incluidos, la plataforma digital Officia, las funciones de inteligencia artificial y los canales de contacto para profesionales de la salud interesados en alquilar un espacio.

> Este README se encuentra en la raíz del repositorio para que GitHub lo muestre automáticamente como la documentación principal del proyecto.

---

## Índice

- [Descripción general](#descripción-general)
- [Objetivos](#objetivos)
- [Público objetivo](#público-objetivo)
- [Contenido de la landing](#contenido-de-la-landing)
- [Funcionalidades](#funcionalidades)
- [Estado actual](#estado-actual)
- [Identidad visual](#identidad-visual)
- [Tecnologías](#tecnologías)
- [Arquitectura](#arquitectura)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Scripts disponibles](#scripts-disponibles)
- [Configuración](#configuración)
- [SEO y metadatos](#seo-y-metadatos)
- [Responsive y accesibilidad](#responsive-y-accesibilidad)
- [Guía de mantenimiento](#guía-de-mantenimiento)
- [Pendientes conocidos](#pendientes-conocidos)
- [Verificación antes de publicar](#verificación-antes-de-publicar)

---

## Descripción general

Officia Medical Coworking ofrece consultorios médicos y odontológicos listos para trabajar, combinando espacios físicos equipados con servicios operativos y tecnología especializada para profesionales de la salud.

La landing page está construida como una experiencia de una sola página. El visitante puede conocer la propuesta, revisar los espacios, consultar los servicios y contactar a Officia sin cambiar de página.

### Propuesta de valor

La página comunica una alternativa flexible al alquiler tradicional de un consultorio:

- Consultorios médicos y odontológicos equipados.
- Recepción, secretaría, limpieza y soporte operativo.
- Internet de fibra óptica y áreas comunes.
- Plataforma digital propia para gestión clínica.
- Historia clínica digital y dictado clínico con IA.
- Portales para pacientes, laboratorios y convenios.
- API para integraciones y automatizaciones.
- Pago de acuerdo con la demanda y uso del profesional.

## Objetivos

1. Explicar qué es Officia y cómo se diferencia de un consultorio tradicional.
2. Mostrar visualmente los consultorios disponibles.
3. Comunicar el valor de la plataforma digital y sus funciones clínicas.
4. Presentar los servicios incluidos y los beneficios operativos.
5. Generar contactos mediante teléfono, redes sociales, WhatsApp y formulario.
6. Llevar a los usuarios registrados a la aplicación de Officia.
7. Crear una primera impresión profesional, tecnológica y confiable.

## Público objetivo

- Médicos independientes.
- Odontólogos.
- Profesionales que necesitan un consultorio por demanda.
- Especialistas que buscan reducir costos operativos.
- Clínicas o equipos médicos que necesitan una solución compartida.
- Profesionales que desean trabajar con agenda, expediente digital y herramientas de IA.

---

## Contenido de la landing

La página principal se compone en este orden:

| Orden | Sección | Ancla | Propósito |
| ---: | --- | --- | --- |
| 1 | Navbar | — | Navegación interna, login y llamada a la acción. |
| 2 | Hero | — | Presentación inicial de Officia. |
| 3 | Identidad | `#identidad` | Explica qué es Officia y su visión. |
| 4 | Por qué Officia | `#por-que-officia` | Beneficios de usar el coworking. |
| 5 | Plataforma | `#plataforma` | Gestión clínica y colaboración entre profesionales. |
| 6 | IA | `#ia` | Dictado clínico por voz y asistencia con inteligencia artificial. |
| 7 | Portales | `#portales` | Portales para pacientes, laboratorios y convenios. |
| 8 | Funciones del software | `#funciones` | Resumen de las capacidades de la plataforma. |
| 9 | Consultorios | `#consultorios` | Fotografías, tipos de espacio y servicios incluidos. |
| 10 | Áreas comunes | `#areas` | Zonas compartidas y ambiente de trabajo. |
| 11 | Servicios | `#servicios` | Servicios operativos del coworking. |
| 12 | Seguridad y entorno | `#seguridad` | Vigilancia, parqueo y cercanía a servicios de salud. |
| 13 | Sponsors | `#sponsors` | Aliados y proveedores del ecosistema médico. |
| 14 | Contacto | `#contacto` | Dirección, teléfonos, redes, mapa y formulario. |
| 15 | Footer | — | Cierre de la página y datos de contacto. |

### Consultorios

La página presenta dos tipos principales de espacios.

#### Consultorio médico

Incluye:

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

Incluye:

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

## Funcionalidades

### Navegación

- Navbar fija en la parte superior.
- Cambio visual de la navbar al hacer scroll.
- Fondo translúcido, desenfoque y sombra al desplazarse.
- Enlaces internos hacia las secciones principales.
- Menú desplegable para dispositivos móviles.
- Scroll suave entre las anclas.
- Botón **Iniciar sesión** que abre `https://app.officia.pe` en una nueva pestaña.
- Botón **Agenda una visita** visible en desktop y móvil.

### Carrusel de consultorios

El componente `OfficeCarousel` utiliza Embla Carousel y cuenta con:

- Reproducción automática cada 3 segundos.
- Desplazamiento circular.
- Flechas de navegación.
- Paginación por puntos.
- Pausa al pasar el cursor sobre el carrusel.
- Imagen central amplia y vistas parciales de imágenes contiguas en desktop.
- Una imagen por vez en móvil.
- Carga diferida de imágenes, excepto la primera.
- Insignias para consultorios Premium y Ejecutivo.

Las imágenes están organizadas en el arreglo `SLIDES` de:

```text
artifacts/officia-landing/src/components/sections/Offices.tsx
```

### Widget de WhatsApp

El widget flotante se encuentra en:

```text
artifacts/officia-landing/src/components/ui/WhatsAppWidget.tsx
```

Configuración actual:

- Número: **+51 986 840 142**.
- Enlace: `https://wa.me/51986840142`.
- Apertura en una nueva pestaña.
- Botón circular de 64 px.
- Color oficial de WhatsApp.
- Animación de pulso.
- Etiqueta visible al pasar el cursor.
- Mensaje prellenado:

> Hola, me interesa conocer más sobre Officia Medical Coworking. ¿Podrían darme información sobre los consultorios y la plataforma?

### Contacto

La sección de contacto incluye:

- Dirección: Calle Los Rosales I-21 — Urb. Miraflores, Los Rosales Mz H1 SUB LOTE.
- Mirella Arellano: `980 514 905`.
- Renatto Arellano: `969 233 274`.
- Facebook, X e Instagram.
- Vista visual de la ubicación en Piura.
- Formulario con nombre, email o teléfono y mensaje.
- Estado visual de confirmación después del envío.
- Opción para enviar otro mensaje.

---

## Estado actual

| Funcionalidad | Estado | Detalle |
| --- | --- | --- |
| Navegación interna | Implementada | Las anclas llevan a las secciones de la página. |
| Menú móvil | Implementado | Se abre y se cierra desde el header. |
| Login | Implementado | Abre `https://app.officia.pe` en una pestaña nueva. |
| Widget de WhatsApp | Implementado | Número y mensaje prellenado configurados. |
| Carrusel | Implementado | Autoplay, flechas, puntos y comportamiento responsive. |
| Teléfonos | Implementado | Enlaces `tel:` accionables. |
| Redes sociales | Implementado | Enlaces externos configurados. |
| Formulario de contacto | Demostrativo | Muestra confirmación, pero todavía no transmite los datos. |
| Mapa | Demostrativo | Es una representación visual; todavía no es un mapa interactivo. |
| Agenda una visita | Pendiente de conexión | El botón está visible, pero aún no tiene flujo de agenda configurado. |
| Persistencia de datos | No disponible | La landing no guarda formularios en una base de datos. |

---

## Identidad visual

La interfaz utiliza una identidad sobria y tecnológica asociada al sector salud:

- **Fuente:** Montserrat.
- **Navy primario:** `#0A192F`.
- **Azul secundario:** `#1E3A8A`.
- **Cyan de acento:** `#0EA5E9`.
- **Fondo cálido:** `#F4F1EA`.
- **Verde de WhatsApp:** `#25D366`.

La interfaz utiliza:

- Tarjetas translúcidas tipo glassmorphism.
- Bordes redondeados.
- Gradientes radiales suaves.
- Animaciones de entrada al entrar en el viewport.
- Estados hover en botones, tarjetas, enlaces e imágenes.

Los tokens globales están en:

```text
artifacts/officia-landing/src/index.css
```

---

## Tecnologías

- React.
- TypeScript.
- Vite.
- Tailwind CSS v4.
- Framer Motion.
- Lucide React.
- Embla Carousel.
- Wouter.
- TanStack React Query.
- Radix UI.
- pnpm.

---

## Arquitectura

La web es un frontend React de una sola página.

### Entrada de la aplicación

`src/main.tsx` monta React en el elemento `#root` del HTML e importa los estilos globales.

### Shell y routing

`src/App.tsx` configura:

- `QueryClientProvider`.
- `TooltipProvider`.
- Router de Wouter.
- Ruta principal `/`.
- Página `NotFound` para rutas no reconocidas.
- `Toaster` para notificaciones reutilizables.

### Composición

`src/pages/Landing.tsx` organiza las secciones en el orden de lectura y renderiza el footer y el widget flotante de WhatsApp.

### Backend y datos

La landing funciona actualmente como frontend estático. El contenido se declara en componentes y arreglos locales. No utiliza llamadas activas al API para renderizar la página principal y no guarda los datos del formulario.

---

## Estructura del proyecto

```text
.
├── artifacts/
│   ├── api-server/              # Servidor API compartido del workspace
│   ├── mockup-sandbox/          # Sandbox de prototipos visuales
│   └── officia-landing/        # Landing page de Officia
├── lib/                         # Librerías compartidas
├── scripts/                     # Scripts del monorepo
├── package.json                 # Scripts de nivel raíz
├── pnpm-workspace.yaml          # Configuración del workspace
└── README.md                    # Esta documentación
```

### Estructura de la landing

```text
artifacts/officia-landing/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   ├── favicon.svg
│   └── opengraph.jpg
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── assets/images/
    ├── pages/
    │   ├── Landing.tsx
    │   └── not-found.tsx
    ├── components/
    │   ├── sections/
    │   └── ui/
    ├── hooks/
    └── lib/
```

### Componentes de contenido

```text
artifacts/officia-landing/src/components/sections/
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

---

## Instalación y ejecución

El proyecto forma parte de un monorepo administrado con pnpm.

### Instalar dependencias

Desde la raíz del repositorio:

```bash
pnpm install
```

### Iniciar en desarrollo

```bash
pnpm --filter @workspace/officia-landing run dev
```

El servidor utiliza `PORT` si está definida y `3000` como puerto local predeterminado. Se enlaza a `0.0.0.0` para permitir el acceso desde el preview.

### Generar una compilación de producción

```bash
pnpm --filter @workspace/officia-landing run build
```

La salida se genera en:

```text
artifacts/officia-landing/dist/public
```

### Servir la compilación

```bash
pnpm --filter @workspace/officia-landing run serve
```

En Replit, la forma recomendada de ejecutar la web es utilizar el workflow administrado de la aplicación.

---

## Scripts disponibles

| Comando | Uso |
| --- | --- |
| `pnpm --filter @workspace/officia-landing run dev` | Desarrollo con Vite y HMR. |
| `pnpm --filter @workspace/officia-landing run build` | Bundle de producción. |
| `pnpm --filter @workspace/officia-landing run serve` | Preview de la compilación. |
| `pnpm --filter @workspace/officia-landing run typecheck` | Verificación de tipos TypeScript. |
| `pnpm run typecheck` | Verificación de todo el workspace. |

---

## Configuración

### Variables de entorno

| Variable | Uso | Valor predeterminado |
| --- | --- | --- |
| `PORT` | Puerto de Vite y preview. | `3000` |
| `BASE_PATH` | Prefijo base de la aplicación. | `/` |
| `NODE_ENV` | Controla plugins de desarrollo. | Depende del entorno |
| `REPL_ID` | Habilita plugins específicos de Replit durante desarrollo. | No requerido manualmente |

La landing no necesita claves secretas en su estado actual.

### Vite

`artifacts/officia-landing/vite.config.ts` define:

- Alias `@` para `src`.
- Alias `@assets` para `attached_assets`.
- `base` configurable mediante `BASE_PATH`.
- Salida en `dist/public`.
- Servidor en `0.0.0.0`.
- `allowedHosts: true` para el proxy de preview.
- Plugins de React, Tailwind y herramientas de desarrollo de Replit.

---

## SEO y metadatos

Los metadatos están definidos en:

```text
artifacts/officia-landing/index.html
```

Incluyen:

- Idioma del documento: `es`.
- Título: `Officia Medical Coworking | Consultorios médicos y odontológicos en Piura`.
- Descripción orientada a búsquedas locales.
- Keywords de coworking médico, consultorios, Piura y gestión clínica.
- Autor: Officia Medical Coworking.
- Color del tema: navy.
- Open Graph para compartir en redes sociales.
- Twitter Card `summary_large_image`.
- Locale social `es_PE`.
- Favicon SVG.

La imagen social actual está configurada mediante una URL remota. Si se reemplaza por una imagen local, actualizar al mismo tiempo `og:image` y `twitter:image`.

---

## Responsive y accesibilidad

La interfaz contempla distintos tamaños de pantalla:

- Navegación completa en desktop.
- Menú desplegable en móvil.
- Grillas que pasan de dos columnas a una columna.
- Carrusel de una imagen en móvil.
- Carrusel con imágenes contiguas en desktop.
- Atributos `alt` en imágenes principales y del carrusel.
- `aria-label` en controles del carrusel, redes sociales y WhatsApp.
- Enlaces externos con `rel="noopener noreferrer"`.
- Scroll suave para las anclas.
- Contraste diferenciado entre fondos claros y oscuros.

Al modificar la interfaz se debe comprobar:

1. Que el menú móvil no quede detrás del contenido.
2. Que el widget de WhatsApp no cubra botones en pantallas pequeñas.
3. Que todas las imágenes nuevas tengan un `alt` descriptivo.
4. Que los botones mantengan contraste suficiente.
5. Que el carrusel siga siendo usable con toque y teclado.

---

## Guía de mantenimiento

### Cambiar el número de WhatsApp

Editar `artifacts/officia-landing/src/components/ui/WhatsAppWidget.tsx`:

```ts
const phone = "51986840142";
```

El valor debe contener solo dígitos, incluyendo el código de país y sin `+`, espacios ni guiones.

El mensaje prellenado se cambia en la constante `message` del mismo archivo.

### Cambiar la URL de la aplicación

Editar los dos enlaces de `artifacts/officia-landing/src/components/sections/Navbar.tsx`:

```text
https://app.officia.pe
```

Hay un enlace para desktop y otro para móvil.

### Agregar o quitar fotografías

Editar el arreglo `SLIDES` en:

```text
artifacts/officia-landing/src/components/sections/Offices.tsx
```

Cada elemento puede tener esta forma:

```ts
{
  url: "https://ejemplo.com/imagen.jpg",
  label: "Consultorio 1",
  premium: true
}
```

La propiedad `premium` es opcional y activa la insignia destacada.

### Editar teléfonos, dirección y redes

Los datos comerciales se encuentran en:

```text
artifacts/officia-landing/src/components/sections/Contact.tsx
artifacts/officia-landing/src/components/sections/Footer.tsx
```

Cuando se actualice un teléfono o una red social, revisar ambos archivos para evitar diferencias entre la sección de contacto y el footer.

### Editar colores y tipografía

Los tokens globales se encuentran en:

```text
artifacts/officia-landing/src/index.css
```

Los principales tokens son:

- `--primary`
- `--secondary`
- `--accent`
- `--background`
- `--app-font-sans`

### Editar el contenido

Cada bloque de contenido está aislado en un componente de:

```text
artifacts/officia-landing/src/components/sections/
```

El orden de las secciones se controla desde:

```text
artifacts/officia-landing/src/pages/Landing.tsx
```

---

## Pendientes conocidos

1. Conectar el formulario de contacto con WhatsApp, email o una API.
2. Reemplazar el mapa visual por un mapa interactivo embebido de Google Maps.
3. Revisar y completar las tildes y signos de puntuación del contenido en español.
4. Definir el destino real del botón **Agenda una visita**.
5. Confirmar que `https://app.officia.pe` sea la URL definitiva de la aplicación.
6. Evaluar servir localmente el logo y las fotografías críticas.
7. Revisar la imagen de Open Graph y reemplazar el logo por una portada optimizada si está disponible.

---

## Verificación antes de publicar

Ejecutar:

```bash
pnpm --filter @workspace/officia-landing run typecheck
pnpm --filter @workspace/officia-landing run build
```

Revisar manualmente:

- Vista desktop y móvil.
- Apertura y cierre del menú móvil.
- Enlaces de navegación interna.
- Botón de inicio de sesión.
- Widget de WhatsApp y mensaje prellenado.
- Flechas, puntos y autoplay del carrusel.
- Enlaces de teléfono y redes sociales.
- Estado visual de éxito del formulario.
- Carga de la imagen principal y favicon.
- Metadatos al compartir el enlace.
- Errores en la consola del navegador.

---

## Recursos y propiedad del contenido

La marca, los textos, el logo, las fotografías de los consultorios y los datos comerciales pertenecen a Officia Medical Coworking o a sus respectivos titulares.

Antes de reutilizar la landing fuera de este proyecto, confirmar los permisos de uso de todos los recursos externos, incluyendo imágenes, tipografías y logotipos de aliados.