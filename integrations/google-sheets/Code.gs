/**
 * EA-Folks website → "EA-Folks enquiries" Google Sheet
 *
 * Setup (once):
 *  1. Open the sheet → Extensions → Apps Script. Replace the editor contents with this file. Save.
 *  2. Project Settings (gear icon) → Script Properties → Add property:
 *       WEBHOOK_SECRET = <the same long random value you put in Vercel as SHEETS_WEBHOOK_SECRET>
 *  3. Deploy → New deployment → type "Web app".
 *       Execute as: Me    Who has access: Anyone
 *     Authorize when asked, then copy the Web app URL (ends in /exec) into Vercel as SHEETS_WEBHOOK_URL.
 *
 * "Anyone" only lets the website reach the script. Rows are written only when the
 * request carries the secret, and the sheet itself stays private to you.
 */

var HEADERS = ["Submitted (UTC)", "Name", "Email", "Organization", "Industry", "Interest", "Message", "IP", "Browser", "Status"];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    if (!secret || data.secret !== secret) return reply({ ok: false, error: "unauthorized" });

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(HEADERS);
        sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
        sheet.setFrozenRows(1);
      }
      sheet.appendRow([
        clean(data.submittedAt), clean(data.name), clean(data.email), clean(data.organization),
        clean(data.industry), clean(data.interest), clean(data.message), clean(data.ip), clean(data.userAgent), "New",
      ]);
    } finally {
      lock.releaseLock();
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: "server_error" });
  }
}

// Stop spreadsheet formula injection: text starting with = + - @ is stored as plain text.
function clean(v) {
  var s = String(v == null ? "" : v).slice(0, 5000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
