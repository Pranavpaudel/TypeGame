// ========================================
// TYPING GAME - MAIN VARIABLES
// ========================================

// Stores the current quote that the user needs to type
let quote = "";

// Records when the user started typing (used for timer calculation)
let startTime = 0;

// Stores the timer interval reference (used to stop/clear the timer)
let timer = null;

// Boolean flag to track if the game is currently active
let isGameActive = false;

// ========================================
// QUOTE MANAGEMENT FUNCTION
// ========================================

/**
 * Generates and returns a random inspirational quote from a predefined list
 * @returns {string} A randomly selected quote with attribution
 */
function GetRandomQuote() {
  // Array of motivational quotes with their authors
  const quotes = [
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Success is not the key to happiness. Happiness is the key to success. - Albert Schweitzer",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "Your time is limited, so don't waste it living someone else's life. - Steve Jobs",
    "The best way to predict the future is to invent it. - Alan Kay",
  ];

  // Generate a random index between 0 and the number of quotes
  const randomIndex = Math.floor(Math.random() * quotes.length);

  // Log to console for debugging purposes
  console.log("Quote generated");

  // Return the randomly selected quote
  return quotes[randomIndex];
}

// ========================================
// GAME CONTROL FUNCTIONS
// ========================================

/**
 * Initializes a new typing game session
 * - Generates a random quote
 * - Displays it in the highlighted area
 * - Resets all statistics
 * - Prepares the game for user input
 */
function startGame() {
  // Prevent starting multiple games simultaneously
  if (isGameActive) return;

  // Log the start action for debugging
  console.log("Start button clicked");

  // Get a new random quote for this game session
  quote = GetRandomQuote();

  // Clear the input field to start fresh
  document.getElementById("input").value = "";

  // Clear any previous game messages
  document.getElementById("message").innerText = "";

  // ========================================
  // DISPLAY THE QUOTE IN HIGHLIGHTED AREA
  // ========================================

  // Split the quote into individual characters for processing
  const quoteChars = quote.split("");

  // Build the initial highlighted text with each character wrapped in a span
  let initialHighlightedText = "";
  for (let i = 0; i < quoteChars.length; i++) {
    // Each character gets its own span element for individual styling
    initialHighlightedText += `<span>${quoteChars[i]}</span>`;
  }

  // Display the quote in the highlighted area
  document.getElementById("highlighted").innerHTML = initialHighlightedText;

  // ========================================
  // RESET ALL GAME STATISTICS
  // ========================================

  // Reset the timer display to 0
  document.getElementById("time").innerText = "0";

  // Reset word count to 0
  document.getElementById("words").innerText = "0";

  // Reset character count to 0
  document.getElementById("characters").innerText = "0";

  // Reset words per minute to 0
  document.getElementById("wpm").innerText = "0";

  // Reset accuracy to 100% (perfect score)
  document.getElementById("accuracy").innerText = "100";

  // ========================================
  // GAME STATE MANAGEMENT
  // ========================================

  // Mark the game as active (allows input processing)
  isGameActive = true;

  // Note: Timer is NOT started here - it waits for first keystroke

  // Automatically focus the input field so user can start typing immediately
  document.getElementById("input").focus();
}

/**
 * Updates the timer display every second
 * Calculates elapsed time since the user started typing
 */
function updateTimer() {
  // Calculate how many seconds have passed since typing started
  const elapsed = Math.floor((Date.now() - startTime) / 1000);

  // Update the timer display in the UI
  document.getElementById("time").innerText = elapsed;
}

// ========================================
// STATISTICS CALCULATION FUNCTION
// ========================================

/**
 * Calculates and displays all game statistics in real-time
 * - Word count
 * - Character count
 * - Words per minute (WPM)
 * - Typing accuracy percentage
 */
function calculateStats() {
  // Calculate elapsed time in seconds since typing started
  const elapsed = (Date.now() - startTime) / 1000;

  // Get the current user input from the text field
  const userInput = document.getElementById("input").value;

  // ========================================
  // WORD COUNT CALCULATION
  // ========================================

  // Split input by whitespace, filter out empty strings, count words
  const words = userInput
    .trim() // Remove leading/trailing spaces
    .split(/\s+/) // Split by one or more whitespace characters
    .filter((word) => word.length > 0).length; // Count non-empty words

  // ========================================
  // CHARACTER COUNT CALCULATION
  // ========================================

  // Count total characters typed (including spaces)
  const characters = userInput.length;

  // ========================================
  // WPM (WORDS PER MINUTE) CALCULATION
  // ========================================

  // Calculate WPM: (words / time_in_minutes) * 60 seconds
  const wpm = Math.round((words / elapsed) * 60);

  // ========================================
  // ACCURACY CALCULATION
  // ========================================

  // Count how many characters the user typed correctly
  let correctChars = 0;

  // Split both the quote and user input into character arrays
  const quoteChars = quote.split("");
  const userChars = userInput.split("");

  // Compare each character position
  for (let i = 0; i < Math.min(quoteChars.length, userChars.length); i++) {
    // If characters match at this position, count it as correct
    if (userChars[i] === quoteChars[i]) {
      correctChars++;
    }
  }

  // Calculate accuracy percentage: (correct_chars / total_chars_typed) * 100
  // If no input yet, default to 100% accuracy
  const accuracy =
    userInput.length > 0
      ? Math.round((correctChars / userInput.length) * 100)
      : 100;

  // ========================================
  // UPDATE UI WITH CALCULATED STATISTICS
  // ========================================

  // Display all calculated statistics in the UI
  document.getElementById("words").innerText = words;
  document.getElementById("characters").innerText = characters;
  document.getElementById("wpm").innerText = wpm;
  document.getElementById("accuracy").innerText = accuracy;
}

/**
 * Resets the entire game to its initial state
 * - Stops the timer
 * - Clears all displays
 * - Resets all statistics
 * - Prepares for a new game session
 */
function resetGame() {
  // ========================================
  // TIMER MANAGEMENT
  // ========================================

  // Stop the running timer to prevent further updates
  clearInterval(timer);

  // Reset game state to inactive
  isGameActive = false;

  // Reset the start time to 0
  startTime = 0;

  // ========================================
  // CLEAR ALL DISPLAYS
  // ========================================

  // Clear the input field
  document.getElementById("input").value = "";

  // Clear the highlighted text area
  document.getElementById("highlighted").innerHTML = "";

  // Clear any game messages
  document.getElementById("message").innerText = "";

  // ========================================
  // RESET ALL STATISTICS DISPLAYS
  // ========================================

  // Reset all stat displays to their initial values
  document.getElementById("time").innerText = "0";
  document.getElementById("words").innerText = "0";
  document.getElementById("characters").innerText = "0";
  document.getElementById("wpm").innerText = "0";
  document.getElementById("accuracy").innerText = "100";
}

// ========================================
// EVENT LISTENERS SETUP
// ========================================

// Listen for clicks on the Start button to begin a new game
document.getElementById("start").addEventListener("click", startGame);

// Listen for clicks on the Reset button to reset the current game
document.getElementById("reset").addEventListener("click", resetGame);

// ========================================
// MAIN INPUT PROCESSING FUNCTION
// ========================================

/**
 * Main event listener that processes every keystroke
 * - Starts the timer on first keystroke
 * - Updates character highlighting in real-time
 * - Checks for game completion
 * - Updates statistics continuously
 */
document.getElementById("input").addEventListener("input", function () {
  // Only process input if the game is active
  if (!isGameActive) return;

  // ========================================
  // TIMER INITIALIZATION (ON FIRST KEYSTROKE)
  // ========================================

  // Check if this is the first character typed AND timer hasn't started yet
  if (this.value.length === 1 && !timer) {
    // Record the exact moment typing began
    startTime = Date.now();

    // Start the timer to update every second
    timer = setInterval(updateTimer, 1000);
  }

  // ========================================
  // CHARACTER PROCESSING
  // ========================================

  // Get the current user input value
  const userInput = this.value;

  // Split both the quote and user input into character arrays for comparison
  const quoteChars = quote.split("");
  const userChars = userInput.split("");

  // ========================================
  // REAL-TIME CHARACTER HIGHLIGHTING
  // ========================================

  // Build the highlighted text with color coding for each character
  let highlightedText = "";

  // Process each character in the quote
  for (let i = 0; i < quoteChars.length; i++) {
    if (userChars[i] == null) {
      // Character not typed yet - show in normal color
      highlightedText += `<span>${quoteChars[i]}</span>`;
    } else if (userChars[i] === quoteChars[i]) {
      // Character typed correctly - show in green
      highlightedText += `<span style="color: green;">${quoteChars[i]}</span>`;
    } else {
      // Character typed incorrectly - show in red
      highlightedText += `<span style="color: red;">${quoteChars[i]}</span>`;
    }
  }

  // Update the highlighted text display in the UI
  document.getElementById("highlighted").innerHTML = highlightedText;

  // ========================================
  // GAME COMPLETION CHECKING
  // ========================================

  // Initialize message variable
  let message = "";

  // Check if the user has completed the entire quote
  if (userInput === quote) {
    // Game completed successfully
    message = "🎉 Congratulations! You completed the quote!";

    // Stop the timer since the game is over
    clearInterval(timer);

    // Mark the game as inactive
    isGameActive = false;
  } else if (userInput.length > quote.length) {
    // User has typed more characters than the quote contains
    message = "⚠️ You've typed more characters than the quote contains.";
  }

  // Display the appropriate message to the user
  document.getElementById("message").innerText = message;

  // ========================================
  // FINAL DISPLAY UPDATE
  // ========================================

  // Ensure the highlighted text is always visible (redundant but safe)
  document.getElementById("highlighted").innerHTML = highlightedText;

  // ========================================
  // STATISTICS UPDATE
  // ========================================

  // Update all game statistics in real-time
  calculateStats();
});
