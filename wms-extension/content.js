// This script will interact with the WMS webpage.
console.log("WMS Data Logger content script loaded.");

function findDiscrepancies() {
  const table = document.getElementById('wms-table');
  if (!table) {
    console.log('WMS table not found.');
    return;
  }

  const rows = table.querySelectorAll('tbody tr');
  const discrepancies = [];

  rows.forEach((row, index) => {
    const pickingQuantityCell = row.cells[1];
    const sortingQuantityCell = row.cells[2];
    const pickingQuantity = parseInt(pickingQuantityCell.textContent, 10);
    const sortingQuantity = parseInt(sortingQuantityCell.textContent, 10);

    if (pickingQuantity > sortingQuantity) {
      discrepancies.push({
        rowIndex: index,
        rowData: Array.from(row.cells).map(cell => cell.textContent)
      });
    }
  });

  if (discrepancies.length > 0) {
    promptForAction(discrepancies, 0);
  }
}

function promptForAction(discrepancies, currentIndex) {
  if (currentIndex >= discrepancies.length) {
    return; // No more discrepancies
  }

  const discrepancy = discrepancies[currentIndex];
  const table = document.getElementById('wms-table');
  const row = table.querySelectorAll('tbody tr')[discrepancy.rowIndex];

  // Scroll to the row
  row.scrollIntoView({ behavior: 'smooth', block: 'center' });

  // Remove existing prompt if any
  const existingPrompt = document.querySelector('.wms-prompt');
  if (existingPrompt) {
    existingPrompt.remove();
  }

  // Create and inject the prompt
  const prompt = document.createElement('div');
  prompt.className = 'wms-prompt';
  prompt.innerHTML = `
    <p>Record this item?</p>
    <button id="wms-yes">Yes</button>
    <button id="wms-no">No</button>
  `;
  document.body.appendChild(prompt);

  document.getElementById('wms-yes').addEventListener('click', () => {
    console.log('Recording data:', discrepancy.rowData);
    // Here we will later send the data to the background script
    chrome.runtime.sendMessage({
        action: 'logData',
        data: discrepancy.rowData
    });
    prompt.remove();
    promptForAction(discrepancies, currentIndex + 1);
  });

  document.getElementById('wms-no').addEventListener('click', () => {
    prompt.remove();
    promptForAction(discrepancies, currentIndex + 1);
  });
}

// Run the script when the page is loaded
window.addEventListener('load', findDiscrepancies);