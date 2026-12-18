// Google Sheet: Extensions > Apps Script > paste > Deploy > New deployment > Web app
// Execute as: Me | Who has access: Anyone. Copy the /exec URL into CONFIG.sheetUrl in assets/main.js
const SHEET="Enquiries", NOTIFY=""; // NOTIFY = email to alert on each enquiry (optional)
function doPost(e){
  const p=e.parameter, ss=SpreadsheetApp.getActiveSpreadsheet();
  const sh=ss.getSheetByName(SHEET)||ss.insertSheet(SHEET);
  if(sh.getLastRow()===0) sh.appendRow(["Time","Name","Phone","Email","Type","Message"]);
  sh.appendRow([new Date(),p.name,"'"+p.phone,p.email,p.type,p.message]);
  if(NOTIFY) MailApp.sendEmail(NOTIFY,"New website enquiry: "+p.name,"Phone: "+p.phone+"\nType: "+p.type+"\n"+p.message);
  return ContentService.createTextOutput("ok");
}
