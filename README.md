# Misiones de 4.º de Primaria (Proyecto para Antigravity)

App web estática, rápida y amigable para iPad (sin dependencias ni paso de compilación) diseñada con la estructura de aprendizaje visual y de apoyo:
- Rutinas claras y estructura por **semanas/paquetes** (`data/semana-XX.json`).
- Instrucciones cortas y concretas con **pistas** y **lectura en voz alta (`es-ES`)**.
- Refuerzo positivo (estrellas, medallas, confeti y feedback amable).
- **Pausas activas** de 30 segundos cada 4 retos.
- **Informe de evaluación** con aciertos, fallos, filtro de preguntas fallidas, botón de *Repetir solo fallidas* y envío automático a **Google Sheets**.

## Estructura del proyecto

```text
misiones-4-primaria/
├── index.html                  # App completa (funciona en iPad / Safari / escritorio)
├── config.js                   # Nombre del estudiante y URL del webhook de Google Sheets
├── google-sheets-webhook.gs    # Script para pegar en Google Sheets (Apps Script)
├── data/
│   ├── manifest.json           # Índice de semanas publicadas
│   └── semana-01.json          # Banco inicial (32 retos: 8 por materia)
└── README.md                   # Esta guía + prompts para Antigravity
```

## 1. Probar en local

Los archivos `data/*.json` se cargan con `fetch()`, así que ábrelo con un pequeño servidor local (no con doble clic `file://`):

```bash
python3 -m http.server 8000
```

Luego abre `http://localhost:8000` en tu navegador.

## 2. Publicar un enlace fijo para el iPad (España)

Sube esta carpeta a **GitHub Pages**, **Netlify** o **Vercel** (no requiere `npm install` ni `build`).

En el iPad:
1. Abre el enlace en **Safari**.
2. Pulsa **Compartir → Añadir a pantalla de inicio**.
3. Cada vez que agregues una semana nueva y hagas `git push`, aparecerá automáticamente en su iPad con el mismo ícono.

## 3. Conectar evaluación automática a Google Sheets (opcional, muy recomendado)

1. Crea una hoja nueva en Google Sheets.
2. Ve a **Extensiones → Apps Script**, pega el contenido de `google-sheets-webhook.gs` y guarda.
3. Pulsa **Implementar → Nueva implementación → Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
4. Copia la URL terminada en `/exec` y pégala en `config.js` dentro de `SHEETS_WEBHOOK_URL`.

Con esto, cada respuesta (y también un botón **Enviar ahora a Google Sheets** en el Informe) se registrará automáticamente en tu hoja con fecha, materia, tema, respuesta dada y si acertó o falló.

## 4. Prompts listos para seguir alimentando pruebas en Antigravity

Copia y pega cualquiera de estos en Antigravity:

- **Nueva semana:**
  > Crea `data/semana-02.json` siguiendo exactamente el esquema de `data/semana-01.json` con 8 retos cortos de 4.º de Primaria en España (2 de Matemáticas sobre fracciones y divisiones, 2 de Lengua sobre acentuación y verbos, 2 de Ciencias Naturales sobre ecosistemas y energía, y 2 de Ciencias Sociales sobre ríos y clima de España). Regístralo también en `data/manifest.json`.

- **Reforzar fallos detectados:**
  > Mi hijo falló estas preguntas en el último informe: [pega aquí los temas]. Añade un paquete `data/refuerzo-01.json` con 6 retos divertidos y cortos para reforzar únicamente esos conceptos, con pistas muy claras y explicaciones de 1 frase. Regístralo en `data/manifest.json`.
