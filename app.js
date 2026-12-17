
let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newGamebtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let winnerX = document.querySelector("#winnerX");
let winnerO = document.querySelector("#winnerO");



let turnO = false;
let gameOver = false;

const winpattern = [
    [0, 1, 2],
    [1, 4, 7],
    [0, 3, 6],
    [0, 4, 8],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

// EVENT LISTENER

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (gameOver) {
            return;
        }

        console.log("BOX IS CLICKED");

        if (turnO == true) {
            box.innerText = 'O';
            turnO = false;
        }
        else {
            box.innerText = 'X';
            turnO = true;
        }

        box.disabled = true;

        check_Winner();

    });
});


// CHECK WINNER

const check_Winner = () => {

    for (let pattern of winpattern) {

        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {

            if (pos1val === pos2val && pos2val === pos3val) {

                console.log("WINNER", pos1val);

                showWinner(pos1val);
                return;
            }
        }
    }

    // CHECK DRAW

    let isDraw = [...boxes].every((box) => box.innerText !== "");

    if (isDraw) {
        msg.innerText = "Game Draw!";
        msgcontainer.classList.remove("hide");
        gameOver = true;
        disableboxes();
    }

};


// SHOW WINNER

const showWinner = (winner) => {

    msg.innerText = `Congratulations, winner is ${winner}`;

    msgcontainer.classList.remove("hide");

    updateWinnerTable(winner);

    gameOver = true;

    disableboxes();

};


// RESET GAME

const resetgame = () => {

    turnO = false;
    gameOver = false;

    enableboxes();

    msgcontainer.classList.add("hide");

};

const newgame=()=>{
    resetgame();
    countX=0;
    countO=0;

    winnerX.innerText=countX;
    winnerO.innerText=countO
}

// DISABLE BOXES

const disableboxes = () => {

    for (let box of boxes) {
        box.disabled = true;
    }

};


// ENABLE BOXES

const enableboxes = () => {

    for (let box of boxes) {

        box.disabled = false;
        box.innerText = "";

    }

};


// WINNER COUNT

let countX = 0;
let countO = 0;

const updateWinnerTable = (winner) => {

    if (winner == 'X') {
        countX++;
    }
    else if (winner == 'O') {
        countO++;
    }

    winnerX.innerText = countX;
    winnerO.innerText = countO;

};


newGamebtn.addEventListener("click", newgame);
resetbtn.addEventListener("click", resetgame);