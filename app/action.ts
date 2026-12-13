"use server";
import {getSheetsClient} from "@/lib/google"
import {revalidatePath} from "next/cache"
const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID;
const sheet = await getSheetsClient();

export async function readData(){
    const response = await sheet.spreadsheets.values.get({
        spreadsheetId,
        range: 'sheet1!A2:B100', // Assumes headers are in row 1
    });
    return response.data.values ?? [];
}

export async function writeData(){
    await sheet.spreadsheets.values.update({
        spreadsheetId,
        range: 'sheet1!A6',
        valueInputOption: 'USER_ENTERED', 
        requestBody: {
        values: [['', 'New Data 2']],
        },
    });
}

export async function appendData(data:Array<string>){
    const response = await sheet.spreadsheets.values.append({
      spreadsheetId: spreadsheetId,
      range: 'sheet1!A1', 
      valueInputOption: 'USER_ENTERED', 
      insertDataOption: 'INSERT_ROWS', 
      requestBody: {
        values: [data],
      },
    });
    revalidatePath("/");
}