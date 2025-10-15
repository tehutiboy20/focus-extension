// This script runs in the context of the popup.html window when the extension popup is opened.

// Wait for the HTML document to be completely loaded before executing the JavaScript code
document.addEventListener('DOMContentLoaded', function() {
    // Get a reference to the HTML element with ID 'focusButton' and store it in the focusButton variable
    const focusButton = document.getElementById('focusButton');
    // Get a reference to the HTML element with ID 'status' and store it in the statusText variable
    const statusText = document.getElementById('status');

    // Add an event listener to the focus button that triggers when the button is clicked
    focusButton.addEventListener('click', function() {
        // Log a message to the browser's console for debugging purposes when the button is clicked
        console.log("Focus button was clicked!");
        // Update the text content of the status element to show that focus mode is now active
        statusText.textContent = "Focus mode is active!";
        
        // This is a comment explaining future functionality - in a more advanced version, you would send a message 
        // from the popup script to the content script (main.js) to communicate between different parts of the extension
        // and actually modify the YouTube page content to enable focus mode features.
    });
}); // End of the DOMContentLoaded event listener function
