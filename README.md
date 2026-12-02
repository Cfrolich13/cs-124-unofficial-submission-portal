# Off By One

> An array of final projects. Every index included, even the last one.

An unofficial, student-run showcase for CS 124 final projects. Classmates submit through a Google Form, and this page shows every submission with its video playing right on the page.

There's no backend. The page reads the form's response sheet, published as a CSV file.

---

## Setup (about 5 minutes)

### 1. Create the form and sheet with the setup script

1. Go to [script.google.com](https://script.google.com) and click **New project**.
2. Replace everything in `Code.gs` with the contents of [`setup/create-form.gs`](setup/create-form.gs), then save.
3. Choose **createOffByOneForm** in the function dropdown and click **Run**. Approve the permissions it asks for.
4. Open the **Execution log**. It prints the two links you need.

The script creates:
- The form, with all six questions and their validation (title up to 80 characters, description up to 500, YouTube links only, a valid demo URL, hours from 1 to 1000). Response editing is on and email collection is off.
- A linked response sheet with a **Hide** column for moderation, shared as *anyone with the link can view* so the site can read it.

> **School account?** Some schools block sharing files with "anyone with the link". If the log says sharing failed, either share the sheet by hand (Share → General access → Anyone with the link → Viewer) or run the script from a personal Gmail account. Also check that the form isn't limited to people at your school, unless that's what you want.

### 2. Put the links in `config.js`

Paste the two lines from the log into `config.js`:

```js
formUrl: "https://forms.gle/…",
sheetCsvUrl: "https://docs.google.com/spreadsheets/d/…/gviz/tq?tqx=out:csv&headers=1&sheet=…",
```

Until `sheetCsvUrl` is set, the page shows sample projects with a note at the top saying so.

<details><summary>Setting up the form by hand instead</summary>

Create a form with these question titles. Keep the wording, because the page uses those words to find each column: `Project title`, `Made by`, `Short description`, `YouTube link`, `Demo link`, `Hours spent`. Link it to a Sheet (Responses → Link to Sheets) and add a `Hide` column header after the last column. Then go to File → Share → Publish to web → **Form Responses 1** → **Comma-separated values (.csv)** → Publish, and use that link as `sheetCsvUrl`. Published CSV links update about every 5 minutes.

</details>

### 3. Turn on GitHub Pages

Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.
After a minute, the site is live at `https://<your-username>.github.io/<repo-name>/`.

---

## Running it

- **New submissions** usually appear within a minute or two. Refresh the page to see them.
- **To hide an entry** (spam, a duplicate, or someone who asks to be removed), type `yes` in that row's **Hide** column. Deleting the row works too.
- **To fix an entry**, edit the cell in the sheet.
- **Videos** must be *Public* or *Unlisted* on YouTube. *Private* videos won't play for anyone else.
- An entry with a link that isn't from YouTube is skipped, so fix the link in the sheet and it will show up.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole page: layout, styles and script |
| `config.js` | The form link, the CSV link, course name and term |
| `setup/create-form.gs` | Apps Script that creates the form and response sheet |
| `sample.csv` | Placeholder projects, shown until `sheetCsvUrl` is set |

---

*Student-run and not affiliated with the official course. No deadlines were enforced in the making of this page.*
