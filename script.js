/* Guess Game - ES5 JavaScript
   Difficulties:
     Easy   -> 1..20  , attempts 6
     Medium -> 1..50  , attempts 7
     Hard   -> 1..100 , attempts 8
*/

var diffButtons = document.querySelectorAll(".diff-btn");
var rangeText = document.getElementById("rangeText");
var attemptsText = document.getElementById("attemptsText");
var guessInput = document.getElementById("guessInput");
var checkBtn = document.getElementById("checkBtn");
var againBtn = document.getElementById("againBtn");
var messageEl = document.getElementById("message");
var scoreText = document.getElementById("scoreText");
var highscoreText = document.getElementById("highscoreText");

var difficulty = "easy";
var maxNumber = 20;
var attemptsLeft = 6;
var secretNumber = null;
var score = 0;
var highscore = 0;

// difficulty settings map
function setDifficulty(diff) {
  difficulty = diff;
  // remove active class
  for (var i = 0; i < diffButtons.length; i++) {
    diffButtons[i].classList.remove("active");
  }
  // add active to selected
  for (i = 0; i < diffButtons.length; i++) {
    if (diffButtons[i].getAttribute("data-diff") === diff) {
      diffButtons[i].classList.add("active");
    }
  }

  if (diff === "easy") {
    maxNumber = 20;
    attemptsLeft = 6;
  } else if (diff === "medium") {
    maxNumber = 50;
    attemptsLeft = 7;
  } else if (diff === "hard") {
    maxNumber = 100;
    attemptsLeft = 8;
  }
  rangeText.textContent = "1 - " + maxNumber;
  attemptsText.textContent = attemptsLeft;
  resetGame();
}

// generate secret number
function newSecret() {
  // Math.random * maxNumber -> 0..maxNumber-1, +1 -> 1..maxNumber
  secretNumber = Math.floor(Math.random() * maxNumber) + 1;
}

// update message
function setMessage(msg, tone) {
  // tone can be 'info','success','error' - only changes color slightly
  messageEl.textContent = msg;
  // simple color switch
  if (tone === "success") {
    messageEl.style.background = "rgba(16,185,129,0.08)";
    messageEl.style.borderColor = "rgba(16,185,129,0.15)";
  } else if (tone === "error") {
    messageEl.style.background = "rgba(239,68,68,0.06)";
    messageEl.style.borderColor = "rgba(239,68,68,0.12)";
  } else {
    messageEl.style.background = "";
    messageEl.style.borderColor = "";
  }
}

// disable input (when game over)
function disableInput() {
  guessInput.disabled = true;
  checkBtn.disabled = true;
}

// enable input
function enableInput() {
  guessInput.disabled = false;
  checkBtn.disabled = false;
}

// reset game state (new secret, reset attempts)
function resetGame() {
  newSecret();
  attemptsText.textContent = attemptsLeft;
  enableInput();
  guessInput.value = "";
  setMessage("New game started — good luck!", "info");
  // keep score/highscore unchanged
}

// check guess logic
function checkGuess() {
  var val = guessInput.value;
  if (!val) {
    setMessage("Please enter a number!", "error");
    return;
  }

  var guess = parseInt(val, 10);
  if (isNaN(guess) || guess < 1 || guess > maxNumber) {
    setMessage("Enter a valid number between 1 and " + maxNumber, "error");
    return;
  }

  // correct
  if (guess === secretNumber) {
    setMessage("🎉 Correct! The number was " + secretNumber + ".", "success");
    score = score + attemptsLeft; // reward: more leftover attempts -> higher score
    scoreText.textContent = score;
    if (score > highscore) {
      highscore = score;
      highscoreText.textContent = highscore;
    }
    disableInput();
  } else {
    // wrong guess
    attemptsLeft = attemptsLeft - 1;
    attemptsText.textContent = attemptsLeft;
    if (guess < secretNumber) {
      setMessage("Too low! Try higher.", "error");
    } else {
      setMessage("Too high! Try lower.", "error");
    }

    if (attemptsLeft <= 0) {
      setMessage("💥 Game Over! The number was " + secretNumber + ". Start a new game.", "error");
      disableInput();
    }
  }
}

// attach difficulty button events
for (var j = 0; j < diffButtons.length; j++) {
  (function(i){
    diffButtons[i].addEventListener("click", function () {
      var d = this.getAttribute("data-diff");
      setDifficulty(d);
    });
  })(j);
}

// check button
checkBtn.addEventListener("click", function () {
  checkGuess();
});

// allow Enter key to submit guess
guessInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.keyCode === 13) {
    checkGuess();
  }
});

// New Game / Again button
againBtn.addEventListener("click", function () {
  // reset attempts based on difficulty
  if (difficulty === "easy") attemptsLeft = 6;
  if (difficulty === "medium") attemptsLeft = 7;
  if (difficulty === "hard") attemptsLeft = 8;

  attemptsText.textContent = attemptsLeft;
  resetGame();
});

// initialize
setDifficulty("easy");
