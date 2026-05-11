const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restartBtn");

let board = ["", "", "", "", "", "", "", "", ""];

let gameActive = true;

const user = "X";

const ai = "O";

const winningConditions = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", userMove);
});

restartBtn.addEventListener("click", restartGame);

function userMove(event) {

    const index = event.target.dataset.index;

    if (board[index] !== "" || !gameActive) {
        return;
    }

    makeMove(index, user);

    if (gameActive) {

        statusText.innerText = "AI Thinking...";

        setTimeout(aiMove, 500);
    }
}

function aiMove() {

    let emptyCells = [];

    board.forEach((cell, index) => {

        if (cell === "") {
            emptyCells.push(index);
        }
    });

    if (emptyCells.length === 0) {
        return;
    }

    const randomIndex = Math.floor(Math.random() * emptyCells.length);

    const move = emptyCells[randomIndex];

    makeMove(move, ai);
}

function makeMove(index, player) {

    board[index] = player;

    cells[index].innerText = player;

    checkWinner(player);
}

function checkWinner(player) {

    let won = false;

    for (let condition of winningConditions) {

        let [a, b, c] = condition;

        if (
            board[a] === player &&
            board[b] === player &&
            board[c] === player
        ) {
            won = true;
            break;
        }
    }

    if (won) {

        statusText.innerText =
            player === user ? "You Win!" : "AI Wins!";

        gameActive = false;

        return;
    }

    if (!board.includes("")) {

        statusText.innerText = "Game Draw!";

        gameActive = false;

        return;
    }

    statusText.innerText =
        player === user ? "AI Turn" : "Your Turn";
}

function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    gameActive = true;

    statusText.innerText = "Your Turn (X)";

    cells.forEach(cell => {
        cell.innerText = "";
    });
}