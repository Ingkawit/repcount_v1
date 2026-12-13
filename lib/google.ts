// src/lib/google.ts
const { google } = require('googleapis');
const path = require('path');

// Local dev reads the key file; Vercel/CI has no such file, so it uses the
// GOOGLE_CREDENTIALS env var (the full service-account JSON) instead.
const KEYFILEPATH = path.join(process.cwd(), 'lib', 'credentials.json');

// 2. Define the scope required (Read and Write access)
const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];

// 3. Extract the Spreadsheet ID from its URL: 
// https://google.com

export async function getSheetsClient() {
  const credentials = process.env.GOOGLE_CREDENTIALS
    ? JSON.parse(process.env.GOOGLE_CREDENTIALS)
    : undefined;
  const auth = new google.auth.GoogleAuth({
    ...(credentials ? { credentials } : { keyFile: KEYFILEPATH }),
    scopes: SCOPES,
  });
  const authClient = await auth.getClient();
  console.log("sheete init")
  return google.sheets({ version: 'v4', auth: authClient });
}