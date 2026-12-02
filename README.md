# Off By One

> An array of final projects. Every index included, even the last one.

An unofficial, student-run showcase for CS 124 final projects. Classmates submit through a Google Form, and this page shows every submission with its video playing right on the page.

There's no backend. The page reads the form's response sheet, published as a CSV file.

---

## Setup (about 10 minutes)

### 1. Create the Google Form

Go to [forms.google.com](https://forms.google.com) and create a blank form.

- **Title:** `Off By One: add your CS 124 project`
- **Description:** `Missed the deadline by one minute, one second, or one slow upload? Or just want more eyes on your work? Either way, you're in. Your entry appears on the showcase within about 5 minutes.`

Add these questions. **Keep the wording of the question titles**, because the page uses those words to find each column:

| # | Question title | Type | Required | Validation (⋮ menu → Response validation) |
|---|---|---|---|---|
| 1 | `Project title` | Short answer | Yes | Length → Maximum character count → `80` |
| 2 | `Made by` | Short answer | No | Help text: *Names or team name* |
| 3 | `Short description` | Paragraph | Yes | Length → Maximum character count → `500` |
| 4 | `YouTube link` | Short answer | Yes | Regular expression → Contains → `youtu` · error: *Paste a YouTube link (unlisted is fine)* |
| 5 | `Demo link` | Short answer | No | Text → URL · help text: *Somewhere classmates can try it* |
| 6 | `Hours spent` | Short answer | No | Number → Between → `1` and `1000` |

**Settings tab:**
- Responses → turn **"Allow response editing"** on, so people can fix typos.
- Turn **"Limit to 1 response"** on if you want it. It requires a Google sign-in, which also cuts down on spam.
- Leave **"Collect email addresses"** off. The sheet is public, so emails would be public too.

### 2. Link it to a Sheet and publish the CSV

1. In the form, go to the **Responses** tab and click **Link to Sheets**, then create a new spreadsheet.
2. In that sheet, add one more column header after the last one: `Hide`. Leave it empty for now.
3. Go to **File → Share → Publish to web**.
   - In the first dropdown, choose **Form Responses 1**, not "Entire document".
   - In the second dropdown, choose **Comma-separated values (.csv)**.
   - Click **Publish** and copy the link. It ends in `output=csv`.

> Publishing makes the response sheet readable by anyone with the link. Only what people type into the form appears there.

### 3. Point the site at the form and sheet

Edit `config.js`:

```js
formUrl: "https://forms.gle/…",            // Form → Send → link icon → copy
sheetCsvUrl: "https://docs.google.com/spreadsheets/d/e/…/pub?gid=…&single=true&output=csv",
```

Until `sheetCsvUrl` is set, the page shows sample projects with a note at the top saying so.

### 4. Turn on GitHub Pages

Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.
After a minute, the site is live at `https://<your-username>.github.io/<repo-name>/`.

---

## Running it

- **New submissions** appear within about **5 minutes**. Google refreshes published CSVs on its own schedule.
- **To hide an entry** (spam, a duplicate, or someone who asks to be removed), type `yes` in that row's **Hide** column. Deleting the row works too.
- **To fix an entry**, edit the cell in the sheet.
- **Videos** must be *Public* or *Unlisted* on YouTube. *Private* videos won't play for anyone else.
- An entry with a link that isn't from YouTube is skipped, so fix the link in the sheet and it will show up.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole page: layout, styles and script |
| `config.js` | The form link, the CSV link, course name and term |
| `sample.csv` | Placeholder projects, shown until `sheetCsvUrl` is set |

---

*Student-run and not affiliated with the official course. No deadlines were enforced in the making of this page.*
