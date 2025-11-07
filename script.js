const emojis = ["🐍", "🍎", "🌙", "💎", "🎮", "🎲", "🚀", "⚡"];
let cardsArray = [...emojis, ...emojis];
let flippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let moves = 0;
const gameBoard = document.getElementById("gameBoard");
const scoreDisplay = document.getElementById("score");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

function shuffleCards() {
  cardsArray.sort(() => 0.5 - Math.random());
}

function createBoard() {
  gameBoard.innerHTML = "";
  shuffleCards();
  cardsArray.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("memory-card");
    card.innerHTML = `
      <div class="front-face">${emoji}</div>
      <div class="back-face"></div>
    `;
    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
  });
}

function flipCard() {
  if (lockBoard || this === firstCard) return;
  this.classList.add("flip");

  if (!flippedCard) {
    flippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  checkMatch();
}

function checkMatch() {
  moves++;
  scoreDisplay.textContent = "Moves: " + moves;

  let isMatch =
    firstCard.querySelector(".front-face").textContent ===
    secondCard.querySelector(".front-face").textContent;

  if (isMatch) {
    disableCards();
  } else {
    unflipCards();
  }
}

function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);

  resetBoard();

  // Check win condition
  const flipped = document.querySelectorAll(".memory-card.flip").length;
  if (flipped === cardsArray.length) {
    statusText.textContent = "🎉 You matched them all!";
  }
}

function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    resetBoard();
  }, 1000);
}

function resetBoard() {
  [flippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

function restartGame() {
  moves = 0;
  scoreDisplay.textContent = "Moves: 0";
  statusText.textContent = "Find all the matching pairs!";
  createBoard();
}

restartBtn.addEventListener("click", restartGame);
createBoard();
