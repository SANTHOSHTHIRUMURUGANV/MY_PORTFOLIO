// This script handles the typewriter effect in the Home section

const texts = [
    "AI & Data Science Enthusiast",
    "Web Developer",
    "UI/UX Designer"
];

let count = 0; // Tracks which text in the array we are currently on
let index = 0; // Tracks the character position in the current text
let currentText = ""; // The full string currently being typed
let letter = ""; // The individual character being added/removed

// Select the HTML element where the text will appear
const textElement = document.querySelector(".typewriter-text");

function type() {
    // If we reached the end of the list, start over
    if (count === texts.length) {
        count = 0;
    }
    
    // Get the full current text string
    currentText = texts[count];
    
    // Add one letter to the displayed text
    letter = currentText.slice(0, ++index);
    
    // Update the HTML element
    textElement.textContent = letter;
    
    // If finished typing the current string
    if (letter.length === currentText.length) {
        // Wait 2 seconds, then start deleting
        setTimeout(erase, 2000); 
    } else {
        // Keep typing the next letter quickly
        setTimeout(type, 100);
    }
}

function erase() {
    // Get the full current text string
    currentText = texts[count];
    
    // Remove one letter
    letter = currentText.slice(0, --index);
    textElement.textContent = letter;
    
    // If completely erased
    if (letter.length === 0) {
        // Move to the next text string in the array
        count++;
        // Start typing again after a short pause
        setTimeout(type, 500);
    } else {
        // Keep erasing quickly
        setTimeout(erase, 50);
    }
}

// Start the typing effect when the page loads
document.addEventListener("DOMContentLoaded", () => {
   if(textElement) {
       type();
   }
});