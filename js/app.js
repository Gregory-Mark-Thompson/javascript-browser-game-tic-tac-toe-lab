/*-------------------------------- Constants --------------------------------*/

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
/*---------------------------- Variables (state) ----------------------------*/
let board = ['','','','','','','','',''];
let turn = "X";
let winner = false;
let tie = false;
/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll('.sqr');
const resetBtnEl = document.querySelector('#reset');
const messageEls = document.getElementById('message');
/*-------------------------------- Functions --------------------------------*/
function init() {
    board = ['','','','','','','','',''];
    turn = "X";
    winner = false;
    tie = false;
    render();
};

function render() {
    updateMessage();
    updateBoard ();
};

function updateBoard () {
    squareEls.forEach((sq, i) => {
        sq.textContent = board[i];
    })
}

function updateMessage() {
    if (!winner && !tie) {
        messageEls.textContent = `It's ${turn}'s turn.`;
    } else if ((!winner && tie)) {
        messageEls.textContent = `It's a tie. The game is over.`;
    } else {
        messageEls.textContent = `Congratulations, ${turn}, you win!`;
    };
};

function handleClick(squareIndex) {
    if (board[squareIndex] !== '') {
        return;
    } else if (winner === true) {
        return;
    } else {
        placePiece(squareIndex);
        checkForWinner();
        checkForTie();
        switchPlayerTurn();
        render();
    };
};

function placePiece(index) {
    board[index] = turn;
};

function checkForWinner() {
    for (let combo of winningCombos) {
        const [a, b, c] = combo;
        if ((board[a] !== '') && (board[a] === board[b] && board[a] === board[c])) {
            winner = true;
            return;
        }
    }
}


function checkForTie() {
  if (winner) return;
  tie = board.every(cell => cell !== '');
}

function switchPlayerTurn() {
  if (winner) return;
  turn = turn === 'X' ? 'O' : 'X';
}



/*----------------------------- Event Listeners -----------------------------*/

document.addEventListener('DOMContentLoaded', () => {
  Array.from(squareEls).forEach((sq, index) => {
    console.log('Attaching listener to square:', sq, 'Index:', index);
    sq.addEventListener('click', (event) => {
      const squareIndex = parseInt(event.target.id);
      if (isNaN(squareIndex)) {
        console.error('Invalid square ID:', event.target.id);
        return;
      }
      console.log('Clicked squareIndex:', squareIndex);
      handleClick(squareIndex);
    });
  });
})

resetBtnEl.addEventListener('click', init);

init();