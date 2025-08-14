# Lead capture to Google Sheets via Apps Script

`components/lead-popup.tsx` submits a URL-encoded POST (no-cors) to a Google Apps Script Web App URL in `NEXT_PUBLIC_APPS_SCRIPT_URL`. Follow the steps below to connect it to your Google Sheet.

## 1) Environment variable
Create a file at the project root named `.env.local` with:

```
NEXT_PUBLIC_APPS_SCRIPT_URL="https://script.google.com/macros/s/DEPLOYMENT_ID/exec"
```

Notes:
- Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser in Next.js.
- For CI/hosting, ensure `.env.local` exists before building so the value is embedded in the client.

## 2) Google Apps Script (paste this code)
1. Go to https://script.google.com and create a new project.
2. Create a Google Sheet in Drive and copy its Sheet ID (the long string in the Sheet URL between `/d/` and `/edit`).
3. Replace `SHEET_ID` below with your Sheet ID. Optionally change `DEFAULT_SHEET_NAME`.
4. Deploy: Deploy → Manage deployments → New deployment → Type: Web app.
   - Execute as: Me
   - Who has access: Anyone
   - Copy the Web app URL and paste it into `NEXT_PUBLIC_APPS_SCRIPT_URL`.

```javascript
// Google Apps Script: Store leads to a Google Sheet
// - The frontend submits as application/x-www-form-urlencoded (no-cors)
// - Read fields from e.parameter
// - Optionally route to a different tab using the 'targetSheet' field

const SHEET_ID = 'PASTE_YOUR_SHEET_ID_HERE';
const DEFAULT_SHEET_NAME = 'Leads'; // created if missing

function getSheetByNameOrCreate_(ss, name) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow([
      'Timestamp', 'Name', 'Phone', 'Interest', 'Requested', 'WA Opt-in',
      'Page', 'Source', 'User Agent', 'Referer'
    ]);
  }
  return sheet;
}

function doPost(e) {
  try {
    // e.parameter contains URL-encoded fields sent by the client
    const p = (e && e.parameter) || {};

    const ss = SpreadsheetApp.openById(SHEET_ID);
    const tabName = p.targetSheet || DEFAULT_SHEET_NAME; // e.g. 'Sheet1' / 'Sheet2'
    const sheet = getSheetByNameOrCreate_(ss, tabName);

    sheet.appendRow([
      new Date(),
      p.name || '',
      p.phone || '',
      p.interest || '',
      p.requested || '',
      String(p.waOptIn || '').toLowerCase() === 'true' ? 'Yes' : 'No',
      p.page || '',
      p.source || '',
      (e && e.postData && e.postData.type) || (p.ua || ''),
      p.ref || ''
    ]);

    // For no-cors requests the response is opaque; still return something small
    return ContentService.createTextOutput('ok').setMimeType(ContentService.MimeType.TEXT);
  } catch (err) {
    return ContentService.createTextOutput('error').setMimeType(ContentService.MimeType.TEXT);
  }
}

function doGet(e) {
  // Optional: simple health check
  return ContentService.createTextOutput('ok').setMimeType(ContentService.MimeType.TEXT);
}
```

## 3) Sheet creation/headers
- The script will auto-create the target tab (sheet) and add headers on first write.
- The component currently sends `targetSheet` as:
  - `Sheet2` when `requested` includes brochure/gallery/amenities
  - `Sheet1` otherwise
  Adjust these names or remove routing if not needed.

## 4) Test locally
- Put your Web App URL into `.env.local`.
- Start dev server, trigger the lead popup, and submit.
- Check your Google Sheet for a new row.

## 5) Notes
- Client uses `mode: 'no-cors'` to avoid preflight; response is opaque but the write still happens.
- Web App access must be set to “Anyone”.
- Fields sent by the UI: `timestamp, name, phone, interest, requested, waOptIn, page, source, targetSheet`.
