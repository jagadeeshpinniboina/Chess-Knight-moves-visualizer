
let board = document.getElementById("chessboard");
let result = document.getElementById("result");

let x = -1;
let y = -1;

// Knight can move in 8 different ways
let moves = [
    [-2, -1], [-2, 1],
    [-1, -2], [-1, 2],
    [1, -2], [1, 2],
    [2, -1], [2, 1]
];

// Create the chessboard
function createBoard() {

    for (let i = 0; i < 8; i++) {

        for (let j = 0; j < 8; j++) {

            let box = document.createElement("div");

            box.className = "box";

            if ((i + j) % 2 == 0) {
                box.classList.add("white");
            } else {
                box.classList.add("black");
            }

            box.onclick = function() {
                x = i;
                y = j;

                showMoves();
            };

            board.appendChild(box);
        }
    }
}

// Find all possible Knight moves
function showMoves() {

    let boxes = document.querySelectorAll(".box");

    // Clear previous selection
    for (let box of boxes) {
        box.classList.remove("horse", "possible");
        box.innerHTML = "";
    }

    let count = 0;
    let positions = [];

    // Find the selected square
    let horse = x * 8 + y;

    boxes[horse].classList.add("horse");
    boxes[horse].innerHTML = "♞";

    // Check all 8 possible movements
    for (let move of moves) {

        let newX = x + move[0];
        let newY = y + move[1];

        // Check whether the new position is inside the board
        if (newX >= 0 && newX < 8 &&
            newY >= 0 && newY < 8) {

            let index = newX * 8 + newY;

            boxes[index].classList.add("possible");
            boxes[index].innerHTML = "●";

            positions.push("(" + newX + ", " + newY + ")");

            count++;
        }
    }

    // Display the result
    result.innerHTML =
        "Knight Position: (" + x + ", " + y + ")" +
        "<br>Possible Moves: " + count +
        "<br>Available Positions: " + positions.join(", ");
}

// Start the application
createBoard();

