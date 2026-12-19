# Cheatsheets · Etapa 1

**18 de diciembre de 2026** · `master` · Base limpia `e26ae107b7f9550fb08ae2b1814661afae8602ae`.

[Portada local](http://127.0.0.1:4322/) · [Dnsrecon](http://127.0.0.1:4322/dnsrecon) · [zsh](http://127.0.0.1:4322/zsh) · [Vault](docs/etapa-1/vault.png) · [Black](docs/etapa-1/black.png)

El alcance corresponde a C1–C6 de la auditoría y la hoja de ruta de VillaArreola. Se mantuvieron los repositorios independientes, los datos y los scripts de sincronización. Sin publicación, consultas a Notion ni piloto opcional de copia de bloques.

## Navegación y consentimiento

- La configuración local carece de `PUBLIC_GA_MEASUREMENT_ID`. La compilación omite el aviso, su configuración y la etiqueta de Google Analytics. En una visita limpia no se observaron cookies ni escrituras de consentimiento. El tema, el grupo y los favoritos usan almacenamiento local. Esta comprobación se limita a la aplicación compilada en local.
- Con un ID de prueba, el [aviso inferior](docs/etapa-1/after-320notice.png) mide 123 px a 320 × 480 y 61 px a 1440 × 900. Reserva espacio para el desplazamiento, la búsqueda y el foco. A 320 × 240 ocupa 45 px y «Configurar» reúne las tres opciones en un diálogo. Se probaron el menú, el explorador, la búsqueda y el teclado en Chromium y Firefox.
- Cheatsheets y Knowledge Base usan los SVG de producto de `@lucide/astro` en escritorio y en [Sitios](docs/etapa-1/menu-movil.png), con 18 px y trazo de 2 unidades. Las asignaciones de las cinco aplicaciones figuran en `VILLA-ECOSYSTEM/planning/DESIGN-SYSTEM.md`.
- La barra del explorador usa un carril transparente y un color propio de cada tema. Los [títulos largos](docs/etapa-1/titulo-movil.png) de más de 16 caracteres mantienen JetBrains Mono y se reducen de 24–36 a 22–32 px en la ficha. En los listados se reducen un píxel.

## Resultado y comprobación

| Hallazgo | Cambio y prueba |
| --- | --- |
| C1 | El origen de Astro, el sitemap, los canónicos, las URL sociales y el robots existente coinciden en `https://cheats.villaarreola.com`. Los alias `cheatsheet` y `cheatsheets` carecían de dirección en la consulta DNS local. Se usó la imagen disponible `/img/CHSH.png` y se sustituyó el ejemplo ausente por `/ls`. |
| C2 | Vault y Black se aplican por clase antes del primer render y durante la navegación. Se cruzaron ambos modos con las dos preferencias del sistema. Explorar y Configurar cookies admiten Tab, Mayús+Tab, Escape y cierre visible. |
| C3 | Los enlaces usan ClientRouter y la ficha prerenderizada completa. Se eliminó la segunda petición de Markdown y la escritura paralela en el historial. Pasaron diez cambios consecutivos, una ráfaga de diez selecciones con una sola entrada final, una respuesta retrasada, Atrás y Adelante. La copia se desactiva durante el cambio y ofrece selección manual si falla. |
| C4 | Se interceptó Google Analytics con un identificador ficticio en una compilación aislada. Se verificaron rechazo, aceptación personalizada, recarga, navegación sin duplicar el script, revocación desde el pie y nueva recarga. Sin envíos reales. |
| C5 | El catálogo conserva grupos, totales en línea y ayuda desplegable. El buscador mantiene nombre, descripción, categoría y etiquetas. Se probaron Ctrl+K, flechas, Enter, Escape, Limpiar, `dnsrecon` y ausencia de resultados. En móvil la sintaxis precede a la descripción. |
| C6 | Las estrellas son botones hermanos de los enlaces, con nombre y estado. Se probaron espacio, Enter, recarga, navegación y retirada del último favorito. Se conservaron ID, foco y las claves `cheatsheet-favorites-v1`, `cheatsheet-nav-state-v1` y `theme-mode`. |

## Rutas y contenido

- `npm run build` generó 20 páginas. Se consultaron por HTTPS las 19 URL exactas del sitemap generado y `/test`. Las 20 devolvieron 200 con el título esperado. Las 25 rutas públicas de Markdown devolvieron 200 con HEAD. Estas consultas de lectura verifican los destinos publicados. Los cambios de interfaz y metadatos se comprobaron en local.
- Se compararon los 16 cuerpos renderizados con la versión inicial, normalizando espacios en prosa y comprobando aparte texto exacto de los bloques y destinos de enlaces. Los 25 Markdown son idénticos byte a byte. SHA-256 del catálogo generado `7745012fd71daea201c5e71bef43c0a65f9eecba3c12a4b63032e6bb15bbd3cb`.
- La copia se probó con un portapapeles simulado en las 16 fichas, sin ejecutar comandos. En BitLocker Self-Custody y manage-bde el campo `syntax` contiene prosa de Markdown. La interfaz muestra y copia el campo `command` existente en esos dos casos.
- Chromium 161 y Firefox 162 de Playwright, sin interfaz. Sin desbordamiento horizontal del documento a 320 × 480, 390 × 844, 640 × 320, 768 × 1024, 1024 × 768 y 1440 × 900. Se comprobó también 320 × 240 con DPR 2 como simulación de espacio reducido, bloqueo de almacenamiento, movimiento reducido, enlaces estáticos sin JS y bloqueo de terceros.
- axe-core 4.14.1 en Chromium sobre las 20 páginas a 320 y 1440 px, además de aviso, configuración, explorador y búsqueda. Sin infracciones graves o críticas en las reglas ejecutadas. Un main y un h1 por documento. Las pruebas no cubren lector de pantalla, Safari/iOS físico, zoom nativo ni métricas de campo.
- El comprobador de Astro 0.9.12 se ejecutó desde un entorno temporal. Se redujeron los errores de tipos de 22 a 11. Los restantes ya estaban en `src/components/command/CommandDetail.astro`, `src/ejemplo/scripts/alpine.ts` y `src/lib/notion.ts`. Ninguno corresponde a archivos modificados.

## Comparación local de la primera iteración

Estas mediciones se tomaron antes de los ajustes de iconografía, tipografía, desplazamiento y consentimiento descritos arriba. Los tamaños y tiempos se refieren exclusivamente a esa iteración.

Chrome 159.0.8154.110 en Windows, 1440 × 900, DPR 1, Vault, sistema claro, solo esenciales, movimiento reducido, servidor local sin compresión y recursos externos bloqueados. Sin limitación artificial de CPU o red. Cinco pares de cargas por vista y versión alternando el orden. Contexto nuevo en frío y segunda visita en caliente. Tiempos en ms, mediana y rango de `loadEventEnd`. La búsqueda mide el p95 de 30 entradas hasta el siguiente frame en cada vista.

| Vista | HTML en bytes antes → después | Fría antes → después | Caliente antes → después | Búsqueda antes → después |
| --- | --- | --- | --- | --- |
| Inicio | 91 623 → 52 406 | 142 (129–151) → 99 (98–104) | 41 (39–49) → 31 (26–46) | 5 → 8,1 |
| Dnsrecon | 94 365 → 57 532 | 169 (165–172) → 144 (138–162) | 41 (28–46) → 42 (32–59) | 8,5 → 14,4 |
| zsh | 105 995 → 69 130 | 208 (197–239) → 223 (209–247) | 62 (51–68) → 69 (49–71) | 7,7 → 6,2 |

La transferencia de JS externo por ficha pasó de 54 494 a 15 662 bytes. El CSS pasó de 54 989 a 48 545 bytes tras retirar la inyección duplicada de Tailwind. Los tiempos de la tabla preceden al ajuste final de saltos de línea tras los encabezados Markdown. Los tamaños corresponden a la compilación final.

En zsh la primera mediana en caliente creció un 12 %. Se repitieron los cinco pares con la compilación final. En frío se midieron 211 ms (192–236) antes y 201 ms (198–223) después. En caliente se midieron 47 ms (44–113) antes y 50 ms (37–64) después. Los intervalos se solapan y el aumento superior al 10 % no se repitió. No se atribuye una mejora general de velocidad.

## Capturas actualizadas

El aviso de la última versión se muestra con un ID ficticio y las solicitudes de analítica interceptadas.

| Capturas | Base | Etapa 1 |
| --- | --- | --- |
| Catálogo | [Antes](docs/etapa-1/before-1440home.png) | [Después](docs/etapa-1/after-1440home.png) |
| Aviso | [Antes](docs/etapa-1/before-320notice.png) | [Después](docs/etapa-1/after-320notice.png) |
| Explorador | [Antes](docs/etapa-1/before-320explorer.png) | [Después](docs/etapa-1/after-320explorer.png) |
| Dnsrecon | [Antes](docs/etapa-1/before-1440dnsrecon.png) | [Después](docs/etapa-1/after-1440dnsrecon.png) |
| zsh | [Antes](docs/etapa-1/before-320zsh.png) | [Después](docs/etapa-1/after-320zsh.png) |

Para reproducir la vista local, ejecutar `npm run build` y `npm run preview -- --host 127.0.0.1 --port 4322`. Para revertir, retirar únicamente el cambio de interfaz y configuración de Cheatsheets, reconstruir desde la revisión de partida y repetir la comprobación de rutas. No se necesita restaurar ni sincronizar el catálogo.
