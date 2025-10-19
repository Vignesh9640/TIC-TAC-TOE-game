const cells = document.querySelectorAll("[data-cell]");
const winningMessageText = document.getElementById("winningMessage");
const restartButton = document.getElementById("restartButton");

const PLAYER = "x";
const COMPUTER = "o";
let gameActive = true;

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function startGame() {
  gameActive = true;
  winningMessageText.textContent = "";
  cells.forEach(cell => {
    cell.classList.remove(PLAYER, COMPUTER);
    cell.textContent = "";
    cell.addEventListener("click", handlePlayerMove, { once: true });
  });
}

function handlePlayerMove(e) {
  if (!gameActive) return;
  const cell = e.target;
  placeMark(cell, PLAYER);
  if (checkWin(PLAYER)) {
    endGame("🎉 You Win!");
    return;
  }
  if (isDraw()) {
    endGame("🤝 It's a Draw!");
    return;
  }
  setTimeout(() => {
    computerMove();
  }, 600);
}

function computerMove() {
  if (!gameActive) return;

  const emptyCells = [...cells].filter(cell => 
    !cell.classList.contains(PLAYER) && !cell.classList.contains(COMPUTER)
  );

  // Smart AI: Try to win
  for (let combo of WINNING_COMBINATIONS) {
    const [a, b, c] = combo;
    if (canWin(COMPUTER, a, b, c)) return;
  }

  // Block player win
  for (let combo of WINNING_COMBINATIONS) {
    const [a, b, c] = combo;
    if (canWin(PLAYER, a, b, c)) return;
  }

  // Else random move
  const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  placeMark(randomCell, COMPUTER);
  checkComputerWin();
}

function canWin(mark, a, b, c) {
  const combo = [cells[a], cells[b], cells[c]];
  const marks = combo.map(cell => cell.classList.contains(mark));
  if (marks.filter(Boolean).length === 2 && combo.some(cell => !cell.classList.contains(PLAYER) && !cell.classList.contains(COMPUTER))) {
    const empty = combo.find(cell => !cell.classList.contains(PLAYER) && !cell.classList.contains(COMPUTER));
    placeMark(empty, COMPUTER);
    checkComputerWin();
    return true;
  }
  return false;
}

function checkComputerWin() {
  if (checkWin(COMPUTER)) {
    endGame("🤖 Computer Wins!");
  } else if (isDraw()) {
    endGame("🤝 It's a Draw!");
  }
}

function endGame(message) {
  gameActive = false;
  winningMessageText.textContent = message;
  cells.forEach(cell => cell.removeEventListener("click", handlePlayerMove));
}

function placeMark(cell, mark) {
  cell.classList.add(mark);
  cell.textContent = mark.toUpperCase();
}

function checkWin(mark) {
  return WINNING_COMBINATIONS.some(combo =>
    combo.every(index => cells[index].classList.contains(mark))
  );
}

function isDraw() {
  return [...cells].every(cell =>
    cell.classList.contains(PLAYER) || cell.classList.contains(COMPUTER)
  );
}

restartButton.addEventListener("click", startGame);
startGame();
