/**
 * Off By One: creates the submission Google Form and its response sheet.
 *
 * How to run:
 *   1. Go to https://script.google.com and click "New project".
 *   2. Replace everything in Code.gs with this file and save.
 *   3. Choose createOffByOneForm in the function dropdown and click Run.
 *   4. Approve the permissions it asks for (Forms, Sheets, Drive).
 *   5. Open View > Logs (or the Execution log). Copy the two links into config.js.
 *
 * Run it once. Each run creates a new form and a new sheet.
 */

const SETTINGS = {
  title: 'Off By One: add your CS 124 project',
  description:
    "Missed the deadline by one minute, one second, or one slow upload? Or just want more eyes on your work? " +
    "Either way, you're in. No grades, no awards, just a semester of projects and people who want to see them.\n\n" +
    'Your entry appears on the showcase within a few minutes. You can edit your response later with the link in your confirmation.',
  confirmation:
    "You're in. Your project will show up on the showcase within a few minutes. Every index included, even the last one.",
  limitOneResponse: true, // requires a Google sign-in, which also keeps out spam
};

function createOffByOneForm() {
  const form = FormApp.create(SETTINGS.title)
    .setDescription(SETTINGS.description)
    .setConfirmationMessage(SETTINGS.confirmation)
    .setCollectEmail(false) // the sheet will be public, so don't collect emails
    .setAllowResponseEdits(true)
    .setShowLinkToRespondAgain(false)
    .setProgressBar(false);

  try { form.setLimitOneResponsePerUser(SETTINGS.limitOneResponse); }
  catch (e) { Logger.log('Could not turn on "limit to 1 response": ' + e.message); }
  try { form.setRequireLogin(false); } catch (e) { /* only exists on school/work accounts */ }

  // Question titles must keep these words. The site uses them to find each column.
  form.addTextItem()
    .setTitle('Project title')
    .setRequired(true)
    .setValidation(FormApp.createTextValidation()
      .requireTextLengthLessThanOrEqualTo(80)
      .setHelpText('Keep it under 80 characters.')
      .build());

  form.addTextItem()
    .setTitle('Made by')
    .setHelpText('Names or team name (optional)');

  form.addParagraphTextItem()
    .setTitle('Short description')
    .setHelpText('What it is and what you are proud of, in under 500 characters.')
    .setRequired(true)
    .setValidation(FormApp.createParagraphTextValidation()
      .requireTextLengthLessThanOrEqualTo(500)
      .setHelpText('Keep it under 500 characters.')
      .build());

  form.addTextItem()
    .setTitle('YouTube link')
    .setHelpText('Public or unlisted. Private videos will not play for anyone else.')
    .setRequired(true)
    .setValidation(FormApp.createTextValidation()
      .requireTextMatchesPattern('.*(youtube\\.com|youtu\\.be)/.+')
      .setHelpText('Paste a YouTube link, for example https://youtu.be/…')
      .build());

  form.addTextItem()
    .setTitle('Demo link')
    .setHelpText('Optional: somewhere classmates can try it.')
    .setValidation(FormApp.createTextValidation()
      .requireTextIsUrl()
      .setHelpText('Paste a full link starting with https://')
      .build());

  form.addTextItem()
    .setTitle('Hours spent')
    .setHelpText('Optional: from your project time tracking.')
    .setValidation(FormApp.createTextValidation()
      .requireNumberBetween(1, 1000)
      .setHelpText('A whole number between 1 and 1000.')
      .build());

  // Response sheet
  const ss = SpreadsheetApp.create('Off By One: responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();

  // Find the tab the form writes to (it can take a moment to appear)
  let sheet = null;
  for (let i = 0; i < 10 && !sheet; i++) {
    sheet = SpreadsheetApp.openById(ss.getId()).getSheets()
      .find(s => s.getFormUrl && s.getFormUrl());
    if (!sheet) Utilities.sleep(1000);
  }
  if (!sheet) throw new Error('The response sheet did not appear. Open the form, go to Responses, and click "Link to Sheets".');

  // Add the moderation column and tidy up
  const hideCol = sheet.getLastColumn() + 1;
  sheet.getRange(1, hideCol).setValue('Hide').setNote('Type "yes" in this column to hide a project from the site.');
  sheet.setFrozenRows(1);
  const ss2 = SpreadsheetApp.openById(ss.getId());
  ss2.getSheets().forEach(s => { if (s.getSheetId() !== sheet.getSheetId() && s.getLastRow() === 0) ss2.deleteSheet(s); });

  // Let the site read the sheet: anyone with the link can view (not edit)
  let shared = true;
  try {
    DriveApp.getFileById(ss.getId()).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (e) {
    shared = false;
  }

  const csvUrl = 'https://docs.google.com/spreadsheets/d/' + ss.getId() +
    '/gviz/tq?tqx=out:csv&headers=1&sheet=' + encodeURIComponent(sheet.getName());
  let formUrl = form.getPublishedUrl();
  try { formUrl = form.shortenFormUrl(formUrl); } catch (e) {}

  Logger.log('\n' +
    '==================== Off By One is set up ====================\n' +
    'Paste these into config.js:\n\n' +
    '  formUrl:     "' + formUrl + '",\n' +
    '  sheetCsvUrl: "' + csvUrl + '",\n\n' +
    'Edit the form:      ' + form.getEditUrl() + '\n' +
    'Response sheet:     ' + ss.getUrl() + '\n' +
    (shared ? '' :
      '\n!! The sheet could not be shared with "anyone with the link".\n' +
      '   Your account (often a school account) may block public sharing.\n' +
      '   Share it by hand (Share > General access > Anyone with the link > Viewer),\n' +
      '   or run this script from a personal Gmail account instead.\n') +
    '===============================================================');
}
