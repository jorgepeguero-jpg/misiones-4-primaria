/**
 * Google Apps Script para recibir automáticamente los resultados del iPad en Google Sheets.
 *
 * Pasos para activarlo (2 minutos):
 * 1. Crea una hoja nueva en Google Sheets (ej: "Resultados Misiones 4 Primaria").
 * 2. Ve a Extensiones -> Apps Script.
 * 3. Borra lo que aparezca, pega todo este código y pulsa Guardar.
 * 4. Pulsa "Implementar" -> "Nueva implementación".
 * 5. En tipo elige "Aplicación web".
 *    - Ejecutar como: "Yo"
 *    - Quién tiene acceso: "Cualquier persona"
 * 6. Copia la URL terminada en /exec y pégala en config.js en SHEETS_WEBHOOK_URL.
 */

const SHEET_NAME = "Respuestas";

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        "Fecha y hora",
        "Estudiante",
        "Semana / Paquete",
        "Materia",
        "Tema",
        "ID Pregunta",
        "Pregunta",
        "Respuesta dada",
        "Respuesta correcta",
        "¿Correcta?",
        "Estrellas totales"
      ]);
      sheet.setFrozenRows(1);
    }

    const items = Array.isArray(data.items) ? data.items : [data];
    const now = new Date();

    items.forEach(function (item) {
      sheet.appendRow([
        item.timestamp || now.toISOString(),
        item.student || data.student || "",
        item.packId || data.packId || "",
        item.subject || "",
        item.topic || "",
        item.questionId || "",
        item.question || "",
        item.selectedText || "",
        item.correctText || "",
        item.correct ? "SI" : "NO",
        item.totalStars != null ? item.totalStars : (data.totalStars != null ? data.totalStars : "")
      ]);
    });

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, rows: items.length }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "Misiones 4 Primaria webhook activo" }))
    .setMimeType(ContentService.MimeType.JSON);
}
