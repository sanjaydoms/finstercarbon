# Website lead capture: Google Sheet setup

Every enquiry from the website's forms becomes a row in a Google Sheet, and an email goes to bp@finstercarbon.com. Setup takes about 5 minutes and is done once, ideally from the client's Google Workspace account (so the leads belong to them).

## 1. Create the sheet and add the script
1. Sign in to the Google account that should own the leads. Create a new Google Sheet named **Finster Carbon – Website Leads**.
2. In the sheet, open **Extensions → Apps Script**.
3. Delete the sample code. Paste in everything from `Code.gs` (this folder). Save.
4. To send notifications somewhere other than bp@finstercarbon.com, change `NOTIFY_EMAIL` at the top of the code.

## 2. Test it
1. In the Apps Script editor, pick `testLead` in the function dropdown and click **Run**.
2. Google asks for permission the first time ("access your spreadsheets" and "send email as you"). Approve it.
3. Check that a **Leads** tab appeared with a test row, and that a "New website lead" email arrived. Delete the test row afterwards.

## 3. Publish it as a web app
1. Click **Deploy → New deployment**. Under "Select type", choose **Web app**.
2. Set **Execute as: Me** and **Who has access: Anyone**.
   ("Anyone" only lets the website send new rows in. Nobody can read the sheet through it.)
3. Click **Deploy** and copy the **Web app URL**. It ends in `/exec`.

## 4. Connect the website
Put the URL in `Website/.env`:

```
VITE_LEADS_ENDPOINT=https://script.google.com/macros/s/XXXXXXXX/exec
```

Then rebuild and redeploy the site. Until this is set, the forms show an error and ask people to email bp@finstercarbon.com instead, so no enquiry is silently lost.

## Changing the script later
After editing `Code.gs`, use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. This keeps the same URL. ("New deployment" would create a new URL, and the website would need updating.)

## What gets captured
| Form | Where on the site | Fields |
|---|---|---|
| Contact page | Contact | Name, email, company, material, enquiry type, message |
| rCB enquiry | rCB product page | Name, email, company, application, grade, monthly volume, message |
| rCB datasheet request | rCB page → "Technical Datasheet" | Email |
| Newsletter | Blog | Email |

Each row also records the time, the page URL and the consent answer. A **Status** column starts as "New" for the sales team to update.
