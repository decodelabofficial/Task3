// ======================== DOM Elements ========================
// Dark mode toggle elements
const darkModeCheckbox = document.getElementById('darkModeCheckbox');
const bodyElement = document.body;

// Counter elements
const counterDisplay = document.getElementById('counterValue');
const decrementBtn = document.getElementById('decrementBtn');
const incrementBtn = document.getElementById('incrementBtn');
const resetCounterBtn = document.getElementById('resetCounterBtn');

// Text change elements (main interactive text)
const changeableTextDiv = document.getElementById('changeableText');
const textOption1 = document.getElementById('textOption1');
const textOption2 = document.getElementById('textOption2');
const textOption3 = document.getElementById('textOption3');
const resetTextBtn = document.getElementById('resetTextBtn');

// Greeting card elements (extra optional but uses DOM manipulation & events)
const greetingMsgDiv = document.getElementById('greetingMessage');
const greetMorningBtn = document.getElementById('greetMorningBtn');
const greetEveningBtn = document.getElementById('greetEveningBtn');
const greetRandomBtn = document.getElementById('greetRandomBtn');

// ======================== 1. DARK MODE TOGGLE (with local storage for persistence) ========================
// Check for saved preference in localStorage
const isDarkModePreferred = localStorage.getItem('darkMode') === 'enabled';
if (isDarkModePreferred) {
  bodyElement.classList.add('dark');
  darkModeCheckbox.checked = true;
} else {
  // if system preference? we default to light but ensure checkbox false
  darkModeCheckbox.checked = false;
}

// Function to apply dark mode and store preference
function setDarkMode(isDark) {
  if (isDark) {
    bodyElement.classList.add('dark');
    localStorage.setItem('darkMode', 'enabled');
  } else {
    bodyElement.classList.remove('dark');
    localStorage.setItem('darkMode', 'disabled');
  }
}

// Event listener for dark mode toggle (click event)
darkModeCheckbox.addEventListener('change', function(e) {
  setDarkMode(e.target.checked);
});

// ======================== 2. COUNTER APP (Increase / Decrease + Reset) ========================
let counter = 0;

function updateCounterUI() {
  counterDisplay.textContent = counter;
  // Optional: subtle animation effect - scale flash
  counterDisplay.style.transform = 'scale(1.05)';
  setTimeout(() => {
    counterDisplay.style.transform = 'scale(1)';
  }, 120);
}

// Increase button
incrementBtn.addEventListener('click', () => {
  counter++;
  updateCounterUI();
});

// Decrease button
decrementBtn.addEventListener('click', () => {
  counter--;
  updateCounterUI();
});

// Reset button
resetCounterBtn.addEventListener('click', () => {
  counter = 0;
  updateCounterUI();
});

// ======================== 3. TEXT CHANGE ON BUTTON CLICK (Dynamic content update) ========================
// Predefined messages for dynamic updates
const originalMessage = "🌟 Click a button to change this message!";
const messageBank = {
  inspiring: "✨ 'The only limit is your mind.' Keep pushing boundaries! ✨",
  creative: "💡 Creativity is intelligence having fun. Design your world! 💡",
  futuristic: "🚀 Future is built by those who dare. Embrace innovation! 🚀"
};

textOption1.addEventListener('click', () => {
  changeableTextDiv.textContent = messageBank.inspiring;
  animateTextFlash(changeableTextDiv);
});

textOption2.addEventListener('click', () => {
  changeableTextDiv.textContent = messageBank.creative;
  animateTextFlash(changeableTextDiv);
});

textOption3.addEventListener('click', () => {
  changeableTextDiv.textContent = messageBank.futuristic;
  animateTextFlash(changeableTextDiv);
});

resetTextBtn.addEventListener('click', () => {
  changeableTextDiv.textContent = originalMessage;
  animateTextFlash(changeableTextDiv);
});

// helper for smooth background transition effect on text block
function animateTextFlash(element) {
  element.style.transition = 'background 0.2s';
  const originalBg = getComputedStyle(element).backgroundColor;
  element.style.backgroundColor = 'var(--accent)';
  element.style.color = 'white';
  setTimeout(() => {
    element.style.backgroundColor = '';
    element.style.color = '';
  }, 250);
}

// ======================== BONUS: GREETING CARD (Dynamic DOM updates + click events) ========================
// This demonstrates further DOM manipulation & interactive behavior
const greetingsList = {
  morning: "🌅 Good morning! Rise and shine — have a productive day! ☕",
  evening: "🌙 Good evening! Unwind and enjoy a peaceful night 🌟",
  random: [
    "🎉 You're amazing! Keep exploring!",
    "🌈 Smile — it's your superpower!",
    "⚡ Stay curious & code something fun!",
    "🍕 You deserve a pizza break (or code break).",
    "🚀 Let's create something interactive!"
  ]
};

greetMorningBtn.addEventListener('click', () => {
  greetingMsgDiv.textContent = greetingsList.morning;
  animateGreeting(greetingMsgDiv);
});

greetEveningBtn.addEventListener('click', () => {
  greetingMsgDiv.textContent = greetingsList.evening;
  animateGreeting(greetingMsgDiv);
});

greetRandomBtn.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * greetingsList.random.length);
  greetingMsgDiv.textContent = greetingsList.random[randomIndex];
  animateGreeting(greetingMsgDiv);
});

function animateGreeting(element) {
  element.style.transform = 'scale(1.02)';
  element.style.transition = 'transform 0.15s ease, background 0.2s';
  element.style.backgroundColor = 'var(--accent)';
  element.style.color = 'white';
  setTimeout(() => {
    element.style.transform = '';
    element.style.backgroundColor = '';
    element.style.color = '';
  }, 280);
}

// ======================== Additional: querySelector demonstration ========================
// Using querySelector to meet requirement - selecting first card title
const firstCardTitle = document.querySelector('.card h2');
if (firstCardTitle) {
  console.log("Interactive Elements Ready — using querySelector for card title.");
}

// ======================== Initial UI Consistency ========================
// Ensure all dynamic elements are properly initialized
// Counter starts at 0 (already set)
// Dark mode state is loaded from localStorage
// All event listeners are active and ready

console.log("Interactive Web Elements — Fully loaded with dark mode, counter, text changer, and greetings.");