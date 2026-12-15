# Lead storage setup (Google Sheet), about 5 minutes

Every form on the site (free audit, booking request, contact) sends the lead to:
1. **Your Google Sheet**: a permanent lead list (this guide).
2. **Your inbox**: an instant email copy (FormSubmit; click its activation email once).

Each lead is saved with name, email, website, platform, message, form type, time, page, referrer, UTM tags and the visitor's time zone.

## Steps
1. Create a new Google Sheet (name it e.g. "Portfolio Leads").
2. **Extensions → Apps Script**. Delete the sample code and paste:

```js
const SHEET_NAME = "Leads";

function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  const data = JSON.parse(e.postData.contents);

  const header = sheet.getLastColumn() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].filter(String) : [];
  Object.keys(data).forEach((k) => {
    if (header.indexOf(k) === -1) {
      header.push(k);
      sheet.getRange(1, header.length).setValue(k);
    }
  });
  sheet.appendRow(header.map((h) => (data[h] === undefined ? "" : data[h])));
  return ContentService.createTextOutput("ok");
}
```

3. **Deploy → New deployment → type: Web app**. Execute as: **Me**. Who has access: **Anyone**. Deploy and authorize.
4. Copy the **Web app URL** (ends in `/exec`).
5. In GitHub: **Settings → Secrets and variables → Actions → Variables → New variable**
   name `NEXT_PUBLIC_LEADS_ENDPOINT`, value = that URL.
6. Re-run the **Deploy to GitHub Pages** workflow. Submit a test lead and check the sheet.

Tip: in the Sheet use **Data → Create a filter**, and add a Status column (New / Contacted / Won) to work your pipeline.
