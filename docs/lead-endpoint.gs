/**
 * Google Apps Script: receives the website's form submissions (site visits and brochure
 * requests) and adds each one as a new row in a Google Sheet, the moment it is sent.
 *
 * Setup (about 5 minutes, once):
 *  1. Create a Google Sheet, e.g. "Sharda website leads".
 *  2. In the sheet: Extensions → Apps Script. Delete what is there, paste this whole file, Save.
 *  3. Deploy → New deployment → gear icon → "Web app".
 *       Execute as: Me      Who has access: Anyone
 *     Click Deploy and allow the permissions Google asks for (it is your own script).
 *  4. Copy the "Web app URL" (it ends in /exec) and give it to the developer. It goes into
 *     VITE_LEAD_ENDPOINT and the site is rebuilt.
 *  Test: open the URL in a browser; it should say {"ok":true,"service":"sharda-leads"}.
 *
 * If you edit this script later: Deploy → Manage deployments → edit (pencil) → Version: New
 * version → Deploy. The URL stays the same.
 *
 * The website sends JSON with Content-Type text/plain (Apps Script cannot answer a CORS
 * preflight), so the body is read from e.postData.contents.
 */

/** Optional: also email every new lead to this address (leave '' for no emails). */
const NOTIFY_EMAIL = '';

const SHEET_NAME = 'Leads';
const TIME_ZONE = 'Asia/Kolkata';

/** Sheet columns, in order: [header, how to read it from the website's data]. */
const COLUMNS = [
  ['Received (IST)', () => new Date()],
  ['Name', (d) => d.name],
  ['Mobile', (d) => d.mobile],
  ['Project', (d) => PROJECTS[d.project] || d.project],
  ['Request', (d) => (d.request === 'brochure' ? 'Brochure' : 'Site visit')],
  ['Preferred visit date', (d) => d.visit_date],
  ['Status', () => 'New'],
  ['Notes', () => ''],
  ['Source', (d) => d.utm_source],
  ['Medium', (d) => d.utm_medium],
  ['Campaign', (d) => d.utm_campaign],
  ['Keyword', (d) => d.utm_term],
  ['Ad content', (d) => d.utm_content],
  ['Google click ID', (d) => d.gclid],
  ['Facebook click ID', (d) => d.fbclid],
  ['First page visited', (d) => d.landing_page],
  ['Came from', (d) => d.referrer],
  ['Form page', (d) => d.page],
];
const PROJECTS = { paradise: 'Sharda Paradise', greens: 'Sharda Greens', both: 'Both projects' };
const STATUSES = ['New', 'Called', 'Visit booked', 'Visited', 'Booked', 'Not interested'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const data = JSON.parse(e.postData.contents);
    // Check the data again here: never trust the browser.
    if (!data.name || !/^\+91[6-9]\d{9}$/.test(data.mobile || '')) {
      return json({ ok: false, error: 'invalid' });
    }
    lock.waitLock(20000); // two people submitting at once never overwrite each other
    const sheet = leadsSheet();
    sheet.appendRow(COLUMNS.map(([, read]) => clean(read(data))));
    sheet.getRange(sheet.getLastRow(), 1).setNumberFormat('dd mmm yyyy, hh:mm am/pm');
    SpreadsheetApp.flush();
    lock.releaseLock();

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(
        NOTIFY_EMAIL,
        'New website lead: ' + data.name,
        [
          'Name: ' + data.name,
          'Mobile: ' + data.mobile,
          'Project: ' + (PROJECTS[data.project] || data.project),
          'Request: ' + (data.request === 'brochure' ? 'Brochure' : 'Site visit'),
          'Preferred visit date: ' + (data.visit_date || 'Not given'),
        ].join('\n'),
      );
    }
    return json({ ok: true });
  } catch (err) {
    try {
      lock.releaseLock();
    } catch (_) {}
    return json({ ok: false, error: String(err) });
  }
}

/** Opening the web-app URL in a browser shows that it is live. */
function doGet() {
  return json({ ok: true, service: 'sharda-leads' });
}

/** The "Leads" tab, created with a bold frozen header and a Status dropdown the first time. */
function leadsSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.getSheets()[0];
    if (sheet.getLastRow() > 0) sheet = book.insertSheet(SHEET_NAME);
    else sheet.setName(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    book.setSpreadsheetTimeZone(TIME_ZONE);
    sheet.appendRow(COLUMNS.map(([header]) => header));
    sheet
      .getRange(1, 1, 1, COLUMNS.length)
      .setFontWeight('bold')
      .setBackground('#f4ead2')
      .setFontColor('#5a3e08');
    sheet.setFrozenRows(1);
    const status = COLUMNS.findIndex(([header]) => header === 'Status') + 1;
    sheet
      .getRange(2, status, sheet.getMaxRows() - 1, 1)
      .setDataValidation(
        SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build(),
      );
    sheet.setColumnWidths(1, 8, 150);
  }
  return sheet;
}

/** Text is cut to 500 characters; anything Sheets could read as a formula is kept as text. */
function clean(v) {
  if (v === undefined || v === null) return '';
  if (v instanceof Date) return v;
  const s = String(v).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
