/**
 * Optional: save every landing-page lead to Google Sheets.
 * 1. Open your "Clients Database" sheet > Extensions > Apps Script, paste this file.
 * 2. Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone.
 * 3. Copy the /exec URL and paste it into SHEET_WEBHOOK in index.html.
 */
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName('Leads') || ss.insertSheet('Leads');
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Date', 'Ref', 'Type', 'Name', 'Phone', 'City', 'Day', 'Slot', 'Mode', 'Page', 'Status']);
  }
  sh.appendRow([d.date, d.ref || '', d.type, d.name, d.phone, d.city || '', d.day || '', d.slot || '', d.mode || '', d.page, 'New']);
  return ContentService.createTextOutput('ok');
}
