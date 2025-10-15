// --- YouTube Page Replacer ---

// 1. Instantly clear the entire body of the page to stop any loading elements.
document.body.innerHTML = '';

// 2. Style the html and body to create a full-screen, centered layout.
document.documentElement.style.height = '100%';
document.body.style.height = '100%';
document.body.style.margin = '0';
document.body.style.display = 'flex';
document.body.style.justifyContent = 'center';
document.body.style.alignItems = 'center';
document.body.style.backgroundColor = '#181818'; // YouTube's dark mode background color
document.body.style.overflow = 'hidden'; // Prevent any scrollbars

// 3. Create the message element. Using an h1 for semantic importance.
const messageElement = document.createElement('h1');

// 4. Set the text content for the message.
messageElement.textContent = 'no no no distractions';

// 5. Style the message to be prominent and easy to read.
messageElement.style.color = '#FFFFFF'; // White text
messageElement.style.fontFamily = '"YouTube Sans", "Roboto", Arial, sans-serif';
messageElement.style.fontSize = 'clamp(2rem, 10vw, 5rem)'; // Responsive font size
messageElement.style.textAlign = 'center';
messageElement.style.fontWeight = 'bold';
messageElement.style.textShadow = '2px 2px 8px rgba(0, 0, 0, 0.7)'; // Add a subtle shadow
messageElement.style.padding = '20px';

// 6. Append the final, styled message to the now-empty body.
document.body.appendChild(messageElement);

console.log("YouTube page has been replaced with a focus message."); 
console.log('Chrome extension loaded');