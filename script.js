// Initialize variables in global scope
// Game variables
let timerDisplay;
let motivationDisplay;
let secondsInput;
let startBtn;
let stopBtn;
let resetBtn;
let randomBtn;
let statusDisplay;
let targetDisplay;

let countdown;
let elapsedTime = 0;
let targetTime = 5;
let isRunning = false;
let startTime = 0;
const attempts = [];

// Initialize DOM elements when the page loads
window.onload = function() {
    timerDisplay = document.getElementById("timer");
    motivationDisplay = document.getElementById("motivation");
    secondsInput = document.getElementById("seconds");
    startBtn = document.getElementById("startBtn");
    stopBtn = document.getElementById("stopBtn");
    resetBtn = document.getElementById("resetBtn");
    randomBtn = document.getElementById("randomBtn");
    statusDisplay = document.getElementById("status");
    targetDisplay = document.getElementById("targetDisplay");
};

// Format time to two decimal places
function formatTime(seconds) {
    return seconds.toFixed(2);
}

// Update the timer display
function updateTimerDisplay() {
    timerDisplay.textContent = formatTime(elapsedTime);
}

// Start the stopwatch
function startCountdown() {
    if (isRunning) {
        return;
    }

    // Get and validate the target time
    targetTime = parseFloat(secondsInput.value);

    if (!Number.isFinite(targetTime) || targetTime < 0.1) {
        statusDisplay.textContent = "Please enter a valid target time!";
        return;
    }

    // Disable controls during the game
    startBtn.disabled = true;
    secondsInput.disabled = true;
    randomBtn.disabled = true;
    stopBtn.disabled = false;

    // Initialize the stopwatch
    elapsedTime = 0;
    isRunning = true;
    startTime = performance.now();

    targetDisplay.textContent = "Target Time: " + targetTime + " seconds";
    motivationDisplay.textContent = "GET THE PERFECT TIMING!";
    statusDisplay.textContent = "";

    updateTimerDisplay();

    // Update the stopwatch every 10 milliseconds
    countdown = setInterval(() => {
        elapsedTime = (performance.now() - startTime) / 1000;
        updateTimerDisplay();
    }, 10);
}

// Stop the stopwatch and calculate the result
function stopGame() {
    if (!isRunning) {
        return;
    }

    clearInterval(countdown);
    elapsedTime = (performance.now() - startTime) / 1000;
    isRunning = false;

    updateTimerDisplay();

    if (elapsedTime.toFixed(2) === targetTime.toFixed(2)) { 
        motivationDisplay.textContent = "YOU WON!";
    } else {
        motivationDisplay.textContent = "TRY AGAIN!";
    }

    statusDisplay.textContent = ""; 

    startBtn.disabled = false;
    secondsInput.disabled = false;
    randomBtn.disabled = false;
    stopBtn.disabled = true;
}

// Reset the game to its original state
function resetTimer() {
    clearInterval(countdown);

    isRunning = false;
    elapsedTime = 0;
    targetTime = 5;
    startTime = 0;

    updateTimerDisplay();

    secondsInput.value = "5";
    targetDisplay.textContent = "Target Time: 5 seconds";
    motivationDisplay.textContent = "PICK A TIME AND TRY TO STOP THE CLOCK!";
    statusDisplay.textContent = "";

    startBtn.disabled = false;
    secondsInput.disabled = false;
    randomBtn.disabled = false;
    stopBtn.disabled = true;
}

// Array of possible random target times
const randomGoals = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15];

// Generate a random target time from the array
function generateRandomGoal() {
    if (isRunning) {
        return;
    }

    const randomIndex = Math.floor(Math.random() * randomGoals.length);

    targetTime = randomGoals[randomIndex];

    secondsInput.value = targetTime;

    targetDisplay.textContent = "Target Time: " + targetTime + " seconds";

    motivationDisplay.textContent = "Random goal selected! Press Start!";

    statusDisplay.textContent = "";
}