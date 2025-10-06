# WMS Data Logger Chrome Extension

This Chrome extension scans a Warehouse Management System (WMS) webpage for items with discrepancies (where picking quantity is greater than sorting quantity) and provides an interface to log these items to a Google Sheet.

## How to Use

### 1. Load the Extension in Chrome

1.  Open Google Chrome and navigate to `chrome://extensions`.
2.  Enable **Developer mode** by toggling the switch in the top-right corner.
3.  Click the **Load unpacked** button.
4.  Select the `wms-extension` folder from this repository.
5.  The extension should now be loaded and active.

### 2. Set Up Google Sheets Integration

To log data to a Google Sheet, you need to create a Google Apps Script web app.

1.  **Create a Google Sheet:**
    *   Go to [sheets.google.com](https://sheets.google.com) and create a new blank spreadsheet.
    *   Add headers to the first row that match the data you want to record (e.g., `Item`, `Picking Quantity`, `Sorting Quantity`, `SKU`, `Location`, `Timestamp`).

2.  **Create the Google Apps Script:**
    *   In your Google Sheet, go to **Extensions > Apps Script**.
    *   Replace the default content of the `Code.gs` file with the following code:

    ```javascript
    function doPost(e) {
      try {
        var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
        var data = JSON.parse(e.postData.contents);

        // Add a timestamp to the data
        var timestamp = new Date();
        data.push(timestamp);

        sheet.appendRow(data);

        return ContentService.createTextOutput(JSON.stringify({
          "status": "success",
          "data": JSON.stringify(data)
        })).setMimeType(ContentService.MimeType.JSON);
      } catch (error) {
        return ContentService.createTextOutput(JSON.stringify({
          "status": "error",
          "message": error.message
        })).setMimeType(ContentService.MimeType.JSON);
      }
    }
    ```

3.  **Deploy the Web App:**
    *   Click the **Deploy** button in the top-right corner and select **New deployment**.
    *   Click the gear icon next to "Select type" and choose **Web app**.
    *   In the "Description" field, you can add a note like "WMS Data Logger".
    *   For **Execute as**, select **Me**.
    *   For **Who has access**, select **Anyone with Google account** (or **Anyone** if you prefer, but this is less secure).
    *   Click **Deploy**.
    *   Authorize the script to access your Google Account when prompted.
    *   Copy the **Web app URL**.

4.  **Update the Extension's Background Script:**
    *   Open the `background.js` file inside the `wms-extension` folder.
    *   Find the line `const webAppUrl = 'YOUR_GOOGLE_APP_SCRIPT_URL_HERE';`.
    *   Replace `'YOUR_GOOGLE_APP_SCRIPT_URL_HERE'` with the Web app URL you copied.
    *   Uncomment the `fetch` call in `background.js`.
    *   Go back to `chrome://extensions` and click the "reload" icon for the WMS Data Logger extension to apply the changes.

### 3. Using the Extension

Once the extension is loaded and configured, simply navigate to your WMS webpage. The extension will automatically scan for discrepancies and prompt you to record them.

To test the extension, you can open the `mock_wms.html` file in your browser.