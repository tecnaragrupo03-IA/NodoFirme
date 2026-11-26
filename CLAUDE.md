# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Estado del directorio

`Proyecto IA/` no contiene código, build, tests ni dependencias: por ahora solo tiene [brief.md](brief.md), el brief de empresa de **NodoFirme** (servicios gestionados de redes y ciberseguridad para pymes), escrito en español. No hay comandos de build/lint/test que documentar.

Nota: el repositorio git cuyo raíz es `C:/Users/ikere` abarca todo el perfil de usuario (otros proyectos de NetBeans, Laravel, etc.). Este directorio no es un repo propio; no mezclar cambios con los demás proyectos al hacer commit.

## Contenido de brief.md (resumen para trabajar con él)

- **Negocio:** red/ciberseguridad gestionada para pymes de 20–100 empleados (logística, transporte, industria, construcción, comercio). Decisor: administración o RRHH.
- **Servicios:** auditoría de red, formación y concienciación, segmentación de red. Ingresos propuestos: proyecto puntual de entrada + suscripción mensual.
- **Tono (propuesta):** cercano, riguroso, tranquilizador, comprensible para no técnicos. Nunca asustar con amenazas ni usar jerga sin explicarla.
- **Colores (propuesta):** azul marino `#0B2545` (principal), verde azulado `#13A89E` (acento), gris claro `#F4F6F8` (fondos).
- **Equipo (confirmado por el equipo, más reciente que el brief):** Daniel (DAM y DAW, diseño front-end), Iker (DAM y DAW, diseño back-end) y Rodrigo (ASIR, infraestructura de red).

## Web

Sitio estático sin JavaScript ni frameworks: [index.html](index.html) (una página con anclas `#inicio`, `#servicios`, `#proyectos`, `#equipo`, `#contacto`), [css/estilos.css](css/estilos.css) (colores como variables en `:root`) y una ficha por persona en `equipo/` (`daniel.html`, `iker.html`, `rodrigo.html`, que enlazan el CSS con `../css/estilos.css`). Se abre directamente en el navegador. Fondo: [js/fondo.js](js/fondo.js) crea en todas las páginas un `<video class="fondo-video">` fijo (ciudad nocturna, alojado en CloudFront; versión móvil ≤900 px) cuyo avance sigue el scroll, bajo un velo azul (`body::before`); con `prefers-reduced-motion` usa solo la imagen fija, y sin JS o si el vídeo falla queda el degradado de `body::after`. El HTML no lleva ningún elemento de fondo. Logo e iconos en `img/`: `nodofirme-logo-A-transparente.svg/.png` es el original (azul marino, para fondo claro); `nodofirme-logo-cabecera.svg` (versión horizontal con texto en blanco, para la cabecera oscura) y `favicon.svg` (icono sobre cuadrado blanco) se derivan de él; no se editan a mano si el original cambia. El correo de contacto es contacto@nodofirme.es; el teléfono que aparece en `#contacto` (+34 123 456 789) lo puso el equipo y parece un número de ejemplo, por confirmar. El formulario de contacto aún no envía a ningún sitio (`action="#"`).

## Reglas al producir contenido a partir del brief

- Escribir en español salvo que se pida otra cosa, respetando el tono y la paleta anteriores.
- No inventar cifras de resultados: el brief indica que, si se quieren, deben inventarse de forma **explícita** (marcadas como ficticias).
- No usar NIS2 como argumento comercial hasta verificar su transposición en España y los sectores alcanzados.
- Pendientes abiertos que afectan al contenido: diferenciación frente a proveedores locales (sin definir), incoherencia sectorial (el taller y el colegio quedan fuera de los sectores prioritarios), y si el software logístico forma parte de la oferta.
- Los apartados marcados como "propuesta" o "hipótesis" en el brief no son decisiones cerradas.
