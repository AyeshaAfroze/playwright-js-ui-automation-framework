const path = require('path');
const XLSX = require('xlsx');

function readSheet(sheetName) {
  const workbookPath = path.resolve(__dirname, '../test-data/testData.xlsx');
  const workbook = XLSX.readFile(workbookPath);
  const worksheet = workbook.Sheets[sheetName];

  if (!worksheet) {
    throw new Error(`Sheet "${sheetName}" was not found in ${workbookPath}`);
  }

  return XLSX.utils.sheet_to_json(worksheet, { defval: '' });
}

function getRows(sheetName, filter = () => true) {
  return readSheet(sheetName).filter(filter);
}

function getRow(sheetName, filter) {
  const row = readSheet(sheetName).find(filter);
  if (!row) {
    throw new Error(`No matching row found in sheet "${sheetName}"`);
  }
  return row;
}

module.exports = { readSheet, getRows, getRow };
