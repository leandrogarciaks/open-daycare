# SPEC 01 — Feed como pantalla home

> **Status:** Implementado
> **Depends on:** Ninguna
> **Date:** 2026-12-09
> **Objective:** Implementar la plantilla `references/pantallas/feed.dc.html` como pantalla home en `/`, con estilo visual idéntico, componentes separados, Tailwind CSS v4, data ficticia y un menú lateral que se oculta solo con el icono hamburguesa.

## Why this spec exists

La plantilla de referencia es la fuente de verdad visual del feed. Esta spec la traslada al proyecto Next.js sin autenticación ni base de datos, dejando la interacción para specs futuras. El objetivo es que la pantalla se vea idéntica al mockup, no que sea funcional. La única excepción de interacción es el toggle del menú lateral.

## Scope

**In:**

- Reemplazar el contenido de `app/page.tsx` por el layout del feed: sidebar izquierdo y main con scroll.
- Componentes separados finamente bajo `app/components/` (confirmado por el usuario).
- Estilos con utilidades de Tailwind CSS v4, usando los valores más parecidos posibles a la plantilla.
- Código limpio: identificadores internos (tipos, interfaces, variables, funciones, props y nombres de archivo de componentes) en inglés. El texto visible en pantalla permanece en español.
- Fuentes `Fredoka` y `Nunito` cargadas desde Google Fonts.
- Data ficticia en `data/mock/feed.ts` con los 3 posts y el usuario de la plantilla.
- Estructura visual completa: logo, botón "Nueva publicación", navegación, perfil, encabezado "Buenas, Caro", caja de publicar, separador "PUBLICADO HOY" y 3 tarjetas de post.
- Menú lateral colapsable: un botón hamburguesa alterna entre mostrar y ocultar el sidebar. El sidebar está abierto por defecto. El menú se oculta solo al presionar ese icono.

**Out of scope (for future specs):**

- Autenticación o login real.
- Base de datos o persistencia.
- Funcionalidad del resto de botones y enlaces (recibirán `href="#"` o `type="button"` sin handlers).
- Cierre del menú por click en enlaces, click fuera, tecla Escape ni overlay.
- Las pantallas `ninos`, `avisos`, `mi-cuenta`, `crear-publicacion`, `detalle-publicacion`, `foto` y `login`.
- Responsive móvil: la plantilla es de escritorio y se respeta tal cual.
- Iconos propios: se reutilizan los SVG inline de la plantilla.

## Data model

No se introduce persistencia. La data ficticia vive en `data/mock/feed.ts` como constantes tipadas. Todo identificador interno (tipos, interfaces, variables, funciones y comentarios de código) va en inglés. Solo el texto visible en pantalla va en español:

```ts
export type PostKind = 'achievement' | 'activity' | 'announcement';

export interface Post {
  id: string;
  kind: PostKind;
  author: string;
  initials?: string;
  time: string;
  audience: string;
  body: string;
  likes: number;
  comments: number;
  photo?: { label: string };
}

export interface CurrentUser {
  name: string;
  role: string;
  initials: string;
}

export const currentUser: CurrentUser = {
  name: 'Caro Giménez',
  role: 'Maestra · Soles',
  initials: 'C',
};

export const posts: Post[] = [
  // achievement: Mateo, 14:20, 3 likes, 1 comment
  // activity: Mateo, 09:40, 5 likes, 2 comments, photo
  // announcement: Anuncio general, 07:50, 8 likes, 0 comments
];
```

Conventions:

- Los valores de texto visibles (nombres, horas, cuerpo, etiquetas de badge y audience) son los literales de la plantilla, en español.
- Los identificadores de código (`PostKind`, `Post`, `CurrentUser`, `currentUser`, `posts`, `kind`, `likes`, `comments`, `photo`, etc.) van en inglés, en `camelCase` para variables y `PascalCase` para tipos.
- Los comentarios dentro del código van en inglés.
- `likes` y `comments` son números, no strings.
- `photo` solo existe en el post de actividad.

## Implementation plan

1. Actualizar `app/layout.tsx`: cargar `Fredoka` y `Nunito` con `next/font/google`, exponer sus variables CSS, fijar `lang="es"`, título "OpenDayCare" y quitar el layout de ejemplo (Geist, clases de centro). La app debe seguir compilando y mostrando la home de ejemplo.
2. Limpiar `app/globals.css`: conservar `@import "tailwindcss"` y definir en `@theme inline` los tokens de la plantilla (colores como `--color-cream: #F6ECDF`, `--color-paper: #FFFDF9`, `--color-ink: #3F362E`, etc., y las variables de fuentes). Eliminar el `:root` de ejemplo, el bloque dark y el `body` con Arial. La app sigue compilando.
3. Crear `data/mock/feed.ts` con `currentUser` y `posts` según el data model. Sin imports de librerías.
4. Crear `app/components/icons.tsx` con los SVG inline de la plantilla (logo, home, kids, bell, user, logout, plus, camera, heart, comment, image, megaphone y menu/x). Cada icono acepta `className`/`size` opcional. La app sigue compilando.
5. Crear `app/components/SidebarBrand.tsx` (logo + "OpenDayCare" / "Sala Soles"), `app/components/NewPostButton.tsx`, `app/components/NavItem.tsx`, `app/components/NavMenu.tsx` y `app/components/UserPanel.tsx`. Todos con `href="#"` y sin handlers, usando `currentUser` y los iconos. Los nombres de los componentes, props y variables van en inglés; el texto renderizado va en español. La app sigue compilando.
6. Crear `app/components/Sidebar.tsx` como contenedor que compone `SidebarBrand`, `NewPostButton`, `NavMenu` y `UserPanel` en el orden y estilo de la plantilla. La app sigue compilando.
7. Crear `app/components/MobileMenuButton.tsx`: botón hamburguesa con icono de menú/cerrar. Recibe `open` y `onToggle` por props. No tiene más lógica. La app sigue compilando.
8. Crear `app/components/FeedLayout.tsx` con `"use client"`: estado `isSidebarOpen` inicializado en `true`, renderiza `MobileMenuButton` y `Sidebar` condicionalmente y envuelve `children` en el `<main>`. El único que cambia el estado es el botón hamburguesa. La app sigue compilando.
9. Crear `app/components/FeedHeader.tsx`, `app/components/ComposeBox.tsx`, `app/components/PostCard.tsx` y `app/components/PostList.tsx` (separador + `posts.map((post) => ...)` con `PostCard`). La app sigue compilando.
10. Crear `app/components/FeedContent.tsx` que compone `FeedHeader`, `ComposeBox` y `PostList`. La app sigue compilando.
11. Reemplazar `app/page.tsx` por `<FeedLayout><FeedContent /></FeedLayout>`. La app sigue compilando.
12. Ajustar los valores de Tailwind (colores, radios, sombras, espaciados y tipografías) comparando la pantalla renderizada con `references/screenshots/` y `references/pantallas/feed.dc.html` hasta que el estilo sea idéntico, incluido el comportamiento de ocultar/mostrar el sidebar.

## Acceptance criteria

- [x] `npm run dev` sirve `/` sin errores en consola.
- [x] `npm run lint` termina sin errores.
- [x] `npx tsc --noEmit` termina sin errores.
- [x] `/` muestra el sidebar con logo "OpenDayCare", botón "Nueva publicación", 4 items de navegación y el perfil "Caro Giménez".
- [x] `/` muestra el encabezado "Buenas, Caro" con el eyebrow y el subtítulo de la plantilla.
- [x] `/` muestra la caja "Compartí un momento…" y el separador "PUBLICADO HOY".
- [x] `/` muestra exactamente 3 tarjetas: logro de Mateo, actividad de Mateo con foto, y anuncio general.
- [x] Cada tarjeta muestra sus contadores de likes y comentarios (3/1, 5/2, 8/0).
- [x] Los badges tienen sus colores: LOGRO verde, ACTIVIDAD celeste, ANUNCIO azul.
- [x] Los fondos, bordes, radios, sombras y tipografías coinciden visualmente con `references/pantallas/feed.dc.html`.
- [x] El sidebar está abierto al cargar la página.
- [x] El botón hamburguesa oculta el sidebar lateralmente y el `<main>` ocupa el ancho completo.
- [x] El botón hamburguesa vuelve a mostrar el sidebar en su posición original con el contenido intacto.
- [x] El menú solo cambia de estado al presionar el icono hamburguesa; los enlaces no lo cierran.
- [x] Los enlaces y botones distintos de la hamburguesa no ejecutan ninguna acción ni navegan a otra ruta.
- [x] Todos los identificadores internos (tipos, interfaces, variables, funciones, props) están en inglés; el texto visible permanece en español.
- [x] `PostKind` usa los valores `"achievement" | "activity" | "announcement"` y el badge mostrado en pantalla dice "LOGRO", "ACTIVIDAD" o "ANUNCIO" según corresponda.
- [x] No existe código de autenticación, base de datos ni fetch en la implementación.

## Decisions

- **Yes:** Componentes separados finamente en `app/components/`. Lo pidió el usuario y permite reutilizar sidebar y PostCard en futuras pantallas.
- **Yes:** Tailwind CSS v4 con utilidades y tokens en `@theme inline`. La plantilla usa Tailwind; no se crea configuración adicional porque `globals.css` ya importa `tailwindcss` y no existe `tailwind.config.*`.
- **Yes:** Valores "los más parecidos posibles" a los hexadecimales y medidas inline de la plantilla, en lugar de aproximar con la paleta por defecto.
- **Yes:** `data/mock/feed.ts`. El usuario pidió data ficticia en `data/mock` y esta ruta es la convención más directa.
- **Yes:** `href="#"` y botones sin handlers, excepto la hamburguesa. El usuario pidió enfocarse solo en la pantalla.
- **Yes:** Código limpio con identificadores en inglés y texto visible en español. Nueva regla del repo en `AGENTS.md`.
- **Yes:** Estado local `isSidebarOpen` en `FeedLayout` con `"use client"`. Es el mínimo estado necesario para el toggle.
- **Yes:** Toggle exclusivo del botón hamburguesa. El usuario aclaró explícitamente que solo se oculte al presionar ese icono.
- **No:** Autenticación, base de datos o persistencia. Explícitamente fuera de alcance.
- **No:** Cierre del menú por click en enlace, click fuera, Escape ni overlay.Fuera de alcance según la aclaración del usuario.
- **No:** Diseño responsive completo. La plantilla referencia es de escritorio y el objetivo es idéntico visual; el toggle es una adición pedida, no un rediseño.
- **No:** Animaciones complejas. Solo transición simple de transform/width para ocultar y mostrar.
- **No:** Instalar nuevas dependencias. Tailwind y las fuentes vía `next/font/google` ya están disponibles.

## Risks

| Risk                                                                            | Mitigation                                                                                           |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Las fuentes de Google no cargan en el entorno de build                          | Usar `next/font/google` con `display: "swap"` y fallback a `system-ui` en la pila de fuentes.        |
| Los valores exactos de la plantilla (ej. `#FBE3D8`) no tienen token de Tailwind | Definirlos como tokens custom en `@theme inline` y usarlos con `bg-[var(...)]` o el nombre generado. |
| `LayoutProps<"/">` parezca indefinido                                           | Es un tipo generado de `.next/types`; no modificar la firma del layout.                              |
| El estado del toggle en un Server Component                                     | Marcar solo `FeedLayout` con `"use client"`; el resto puede seguir siendo Server Component.          |

## What is **not** in this spec

- Login, sesión o rutas protegidas.
- Base de datos, API routes o fetch.
- Navegación funcional hacia otras pantallas.
- Cierre del menú por enlaces, click fuera o Escape.
- Implementación de `niños`, `avisos`, `mi-cuenta`, `crear-publicación`, `detalle-publicación`, `foto` o `login`.
- Versión móvil/responsive completa.
- Tests automatizados (el repo no tiene framework de tests; la verificación es manual + lint + tsc).

Cada uno de esos puntos, si se implementa, va en su propia spec.
