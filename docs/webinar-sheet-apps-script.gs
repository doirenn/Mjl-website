/**
 * Web app for the webinar registration sheet.
 * Deploy as a web app: execute as the sheet owner, allow anonymous POST.
 * Script property WEBINAR_SHEET_SECRET must match the Vercel env var of the same name.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var body = {};
    try {
      body = JSON.parse(e.postData && e.postData.contents ? e.postData.contents : '{}');
    } catch (parseError) {
      return json_({ ok: false, error: 'invalid' });
    }

    var expected = PropertiesService.getScriptProperties().getProperty('WEBINAR_SHEET_SECRET');
    if (!expected || body.secret !== expected) {
      return json_({ ok: false, error: 'unauthorized' });
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([
      body.timestamp || new Date().toISOString(),
      body.name || '',
      body.email || '',
      body.socialHandle || '',
      body.consent === true ? 'TRUE' : 'FALSE',
      body.sourcePage || ''
    ]);

    return json_({ ok: true });
  } catch (error) {
    return json_({ ok: false, error: 'server' });
  } finally {
    lock.releaseLock();
  }
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
