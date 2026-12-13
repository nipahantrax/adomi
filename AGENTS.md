# AGENTS.md — Dr. Diego Torres Pérez · Portal Médico

Guía operativa para agentes que trabajen en este repositorio. Basada en el estándar
[agents.md](https://agents.md/) y adaptada a este proyecto (Vite + React 19 + Tailwind v4).

## 1. Contexto del proyecto

Portal médico del **Dr. Diego Torres Pérez** — Medicina Interna y Oncología Médica,
Cochabamba, Bolivia. El objetivo del sitio es convertir visitas en consultas agendadas,
transmitiendo rigor clínico, calidez humana y transparencia de precios.

- **Stack:** React 19, Vite 8, Tailwind CSS v4, Framer Motion, Lucide.
- **Moneda:** todos los honorarios se muestran en **Bolivianos (Bs.)**, nunca en otra divisa.
- **Idioma:** español de Bolivia (tuteo, sentence case, sin anglicismos innecesarios).
- **Datos del doctor:** una sola fuente de verdad en `src/data/doctorData.js`.

## 2. Comandos

| Comando | Propósito |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con HMR (usar mientras se itera). |
| `npm run build` | Build de producción; ejecutar al cerrar un bloque de trabajo. |
| `npm run lint` | Oxlint; debe terminar sin warnings. |
| `npm run preview` | Previsualizar el build. |

No ejecutes `npm run build` en medio de una edición: primero verifica en `dev`, luego
compila. Mantén `package-lock.json` sincronizado si agregas dependencias.

## 3. Sistema de diseño

### Paleta (solo estos tokens)

| Token | Hex | Uso |
| --- | --- | --- |
| `paper` | `#FFFFFF` | Fondo principal. |
| `mist` | `#F4FBFF` | Fondo alterno de sección. |
| `baby` | `#BAE6FD` | Acentos suaves, bordes, rellenos. |
| `sky` | `#38BDF8` | Acento luminoso, detalles. |
| `azure` | `#0284C7` | Acción primaria, enlaces, foco. |
| `ink` | `#0B2B45` | Texto principal y superficies oscuras. |
| `slate` | `#5B7A93` | Texto secundario. |

No introduzcas morados, verdes ácidos, cremas cálidas ni degradados genéricos.

### Tipografía

- **Display:** `Instrument Serif` — titulares, precios y cifras grandes. Itálica solo como
  contrapunto editorial, nunca para decorar una palabra suelta sin intención.
- **Texto/UI:** `Plus Jakarta Sans` — cuerpo, botones, formularios.
- Escala fluida con `clamp()`; cuerpo entre 15–18 px; longitud de línea < 75 caracteres.
- Cifras monetarias con `tabular-nums`.

### Espaciado y estructura

- Ritmo base de 4 px; secciones con `py-20 sm:py-24 lg:py-28`.
- Contenedor `max-w-[1400px]` con `px-5 sm:px-8 lg:px-12`.
- Radios: `rounded-full` para acciones, `rounded-2xl`/`rounded-3xl` para superficies.
  La imagen principal del hero va **sin marco, sin radio, sin sombra**.
- Sombras largas y suaves con tinte azul (`rgba(11,43,69,…)`), nunca gris plano.

## 4. Movimiento (Animos)

- Usa Framer Motion de forma declarativa; `MotionConfig reducedMotion="user"` ya está activo.
- Un solo momento orquestado por sección: entrada del hero, revelado de titulares,
  scroll lateral de servicios. Evita fade-and-slide en cada tarjeta.
- El movimiento debe responder a una acción (hover, apertura, confirmación) o explicar
  una relación espacial (scroll lateral, parallax). No animes por decoración.
- Duraciones 180–700 ms; springs con `stiffness` 300–400 y `damping` 30–36.
- Respeta `prefers-reduced-motion` en animaciones CSS (marquesina, flotación).

## 5. Texturas (Dither) y fondos (Backgrounds Supply)

- Las texturas viven en `public/textures/` y se aplican con clases utilitarias de
  `src/index.css` (`.dither`, `.halftone`, `.grain`, `.bg-mesh-*`).
- Úsalas como acento (≤ 18 % de opacidad) o como panel protagonista, nunca en toda la página.
- Fondos: mallas de degradado azul + blobs difusos + grano sutil. Sin imágenes de stock
  genéricas de fondo.
- La imagen de referencia del equipo está en `public/images/hero-doctors.jpg` y su
  versión en semitono en `public/textures/portrait-dither.png`.

## 6. Accesibilidad y calidad

- Contraste mínimo 4.5:1 en texto; foco visible con anillo `azure` en todos los controles.
- Todo botón debe ser `<button type="button">`; nunca un `div` con `onClick`.
- Imágenes con `alt` descriptivo y `loading="lazy"` salvo la del hero (`fetchPriority="high"`).
- Targets táctiles ≥ 44 px. Formularios con `label` asociado y mensajes de error claros.
- El sitio debe funcionar de 360 px a 1920 px sin scroll horizontal.
- Cero errores de consola; cero enlaces `href="#"` sin destino.

## 7. Convenciones de código

- Componentes en PascalCase, un componente exportado por archivo cuando sea posible.
- Tailwind para estilos; CSS propio solo para texturas, keyframes y utilidades 3D.
- No dupliques datos clínicos: importa desde `src/data/doctorData.js`.
- Comentarios en español, breves y solo cuando expliquen una decisión.
- Antes de entregar: `npm run lint` y `npm run build` en verde.

## 8. Diseño de referencia

- Skill instalado: `.agents/skills/frontend-design/SKILL.md` (Anthropic, Apache-2.0).
- Principio rector: **una sola audacia por página**. El resto, disciplina.
- Evita los tells de diseño generado: eyebrow en mayúsculas sobre cada sección, una palabra
  en itálica por titular, tarjetas idénticas con la misma sombra, degradados decorativos.
