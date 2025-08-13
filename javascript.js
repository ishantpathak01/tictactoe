<script>
  const cells = document.querySelectorAll(".cell");
  const restartBtn = document.getElementById("restartBtn");

  let currentPlayer = "X";
  let board = Array(9).fill("");
  let gameOver = false;

  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  function handleCellClick(e) {
    const index = e.target.dataset.index;
    if (board[index] !== "" || gameOver) return;

    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;

    if (checkWin()) {
      alert(`${currentPlayer} wins!`);
      gameOver = true;
      return;
    }

    if (!board.includes("")) {
      alert("It's a draw!");
      gameOver = true;
      return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
  }

  function checkWin() {
    return winPatterns.some(pattern =>
      pattern.every(index => board[index] === currentPlayer)
    );
  }

  function resetGame() {
    board = Array(9).fill("");
    gameOver = false;
    currentPlayer = "X";
    cells.forEach(cell => cell.textContent = "");
  }

  cells.forEach(cell => cell.addEventListener("click", handleCellClick));
  restartBtn.addEventListener("click", resetGame);
</script>
