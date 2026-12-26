const wordsElement = document.getElementById("words");
const typingInput = document.getElementById("typing-input");
const restartButton = document.getElementById("restart");

const timerElement = document.getElementById("timer");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");

const timeButtons = document.querySelectorAll(".time-option");

const targetText = wordsElement.textContent.trim();

let selectedTime = 30;
let timeLeft = selectedTime;

let timerStarted = false;
let timerInterval = null;
let startTime = null;

// Create individual character spans
function displayText() {
  wordsElement.innerHTML = "";

  targetText.split("").forEach(function (character) {
    const span = document.createElement("span");
    span.textContent = character;
    wordsElement.appendChild(span);
  });
}

displayText();

const characters = wordsElement.querySelectorAll("span");

// Start the countdown
function startTimer() {
  if (timerStarted) return;

  timerStarted = true;
  startTime = Date.now();

  timerInterval = setInterval(function () {
    timeLeft--;

    timerElement.textContent = timeLeft;

    if (timeLeft <= 0) {
      finishTest();
    }
  }, 1000);
}

// End the test
function finishTest() {
  clearInterval(timerInterval);
  timerInterval = null;

  timerStarted = false;
  typingInput.disabled = true;
}

// Handle typing
typingInput.addEventListener("input", function () {
  if (typingInput.disabled) return;

  // Prevent typing beyond the passage
  if (typingInput.value.length > targetText.length) {
    typingInput.value = typingInput.value.slice(0, targetText.length);
  }

  const typedText = typingInput.value;

  // Start timer on first input
  if (typedText.length > 0) {
    startTimer();
  }

  let correctCharacters = 0;

  // Check each character
  characters.forEach(function (character, index) {
    if (typedText[index] == null) {
      character.className = "";
    } else if (typedText[index] === targetText[index]) {
      character.className = "correct";
      correctCharacters++;
    } else {
      character.className = "incorrect";
    }
  });

  // Calculate accuracy
  if (typedText.length > 0) {
    const accuracy = Math.round((correctCharacters / typedText.length) * 100);

    accuracyElement.textContent = accuracy + "%";
  } else {
    accuracyElement.textContent = "100%";
  }

  // Calculate WPM
  if (startTime !== null) {
    const elapsedSeconds = (Date.now() - startTime) / 1000;
    const elapsedMinutes = elapsedSeconds / 60;

    if (elapsedMinutes > 0) {
      const wpm = Math.round(correctCharacters / 5 / elapsedMinutes);

      wpmElement.textContent = wpm;
    }
  }

  // Finish when the entire passage is typed correctly
  if (typedText === targetText) {
    finishTest();
  }
});

// Restart the test
function restartTest() {
  clearInterval(timerInterval);
  timerInterval = null;

  timeLeft = selectedTime;
  timerStarted = false;
  startTime = null;

  timerElement.textContent = selectedTime;
  wpmElement.textContent = "0";
  accuracyElement.textContent = "100%";

  typingInput.value = "";
  typingInput.disabled = false;

  characters.forEach(function (character) {
    character.className = "";
  });

  typingInput.focus();
}

// Restart button
restartButton.addEventListener("click", restartTest);

// Duration buttons
timeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    selectedTime = Number(button.dataset.time);

    timeButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    restartTest();
  });
});

// Initialize the test
restartTest();
