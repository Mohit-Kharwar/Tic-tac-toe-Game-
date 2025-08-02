let box = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");

let turnO = true;

const winnerPat = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

box.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("clicked");
    if (turnO) {
      box.innerText = "X";
      turnO = false;
    } else {
      box.innerText = "O";
      turnO = true;
    }
    box.disabled = true;
    checkWinner()
  });
});

const checkWinner = () => {
  for (let i = 0; i < winnerPat.length; i++) {
    const [a, b, c] = winnerPat[i];
    if (box[a].innerText && box[a].innerText === box[b].innerText && box[a].innerText === box[c].innerText) {
      alert(`Player ${box[a].innerText} wins!`);
      resetGame();
      return;
    }
  }
};

const resetGame = () => {
  box.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
}

reset.addEventListener("click", resetGame);

// Initial setup
resetGame();

const draw = () => {
  if ([...box].every(b => b.innerText !== "")) {
    alert("It's a draw!");
    resetGame();
  };
}

box.forEach((b) => {
  b.addEventListener("click", draw);
});

