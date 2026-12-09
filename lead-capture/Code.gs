/**
 * Finster Carbon website lead capture.
 *
 * Receives form submissions from the website, adds each one as a row in the
 * "Leads" sheet, and emails a notification to NOTIFY_EMAIL.
 *
 * Setup steps are in SETUP.md (same folder).
 */

// Who gets an email for every new lead. Separate several addresses with commas.
const NOTIFY_EMAIL = "bp@finstercarbon.com";

const SHEET_NAME = "Leads";
const COLUMNS = [
  "Received at",
  "Form",
  "Name",
  "Email",
  "Company",
  "Phone",
  "Product / application",
  "Enquiry type",
  "Grade",
  "Monthly volume",
  "Message",
  "Consent",
  "Page",
  "Status", // for the sales team to fill in (New / Contacted / Quoted ...)
];
const FIELD_FOR_COLUMN = {
  Form: "form",
  Name: "name",
  Email: "email",
  Company: "company",
  Phone: "phone",
  "Product / application": "product",
  "Enquiry type": "enquiryType",
  Grade: "grade",
  "Monthly volume": "volume",
  Message: "message",
  Consent: "consent",
  Page: "page",
};
const MAX_LENGTH = 2000;

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    // Spam trap: real visitors never see or fill the "website" field.
    if (data.website) return json({ ok: true });

    const email = clean(data.email);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ ok: false, error: "A valid email address is required." });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getSheet();
      const row = COLUMNS.map(function (col) {
        if (col === "Received at") return new Date();
        if (col === "Status") return "New";
        return safeCell(clean(data[FIELD_FOR_COLUMN[col]]));
      });
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }

    notify(data);
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: "Server error. Please email bp@finstercarbon.com." });
  }
}

// Lets you open the web app URL in a browser to check it's live.
function doGet() {
  return json({ ok: true, service: "Finster Carbon lead capture" });
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function notify(data) {
  const name = clean(data.name) || "Someone";
  const subject = "New website lead: " + clean(data.form) + " – " + name + (data.company ? " (" + clean(data.company) + ")" : "");
  const lines = Object.keys(FIELD_FOR_COLUMN)
    .filter(function (col) { return clean(data[FIELD_FOR_COLUMN[col]]); })
    .map(function (col) { return col + ": " + clean(data[FIELD_FOR_COLUMN[col]]); });
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    replyTo: clean(data.email),
    subject: subject,
    body: lines.join("\n") + "\n\nAll leads: " + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
  });
}

function clean(value) {
  return String(value == null ? "" : value).trim().slice(0, MAX_LENGTH);
}

// Stops spreadsheet formulas being injected through form fields.
function safeCell(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor to check the sheet and email work. */
function testLead() {
  const res = doPost({
    postData: {
      contents: JSON.stringify({
        form: "Test",
        name: "Test Lead",
        email: NOTIFY_EMAIL.split(",")[0],
        company: "Test Co",
        message: "Test submission from the Apps Script editor.",
        consent: "Yes",
      }),
    },
  });
  console.log(res.getContent());
}
