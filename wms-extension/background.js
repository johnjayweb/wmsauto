// This script will handle communication with the Google Sheet.
console.log("WMS Data Logger background script loaded.");

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'logData') {
    console.log('Data received in background script:', request.data);
    // In a real scenario, you would send this data to your Google Sheet.
    // For now, we'll just log it to the console.

    // The URL for the Google Apps Script web app will go here.
    const webAppUrl = 'YOUR_GOOGLE_APP_SCRIPT_URL_HERE';

    // We are not implementing the fetch call yet,
    // as we need to set up the Google Apps Script first.
    // This is a placeholder for the future implementation.
    /*
    fetch(webAppUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request.data),
    })
    .then(response => response.json())
    .then(data => console.log('Success:', data))
    .catch((error) => console.error('Error:', error));
    */
  }
});