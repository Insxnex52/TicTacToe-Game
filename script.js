const selectBox = document.querySelector(".select-box"),
    selectBtnX = selectBox.querySelector(".options .playerX"),
    selectBtnO = selectBox.querySelector(".options .playerO"),
    playBoard = document.querySelector(".play-board"),
    players = document.querySelector(".players"),
    allBox = document.querySelectorAll("section span"),
    resultBox = document.querySelector(".result-box"),
    wonText = resultBox.querySelector(".won-text"),
    replayBtn = resultBox.querySelector("button");

let scoreX = 0;
let scoreO = 0;

const scoreXText = document.getElementById("scoreX");
const scoreOText = document.getElementById("scoreO");
const resetScoreBtn = document.getElementById("resetScore");

// Variables for game state
let playerXIcon = "fas fa-times"; // FontAwesome icon class for 'X'
let playerOIcon = "far fa-circle"; // FontAwesome icon class for 'O'
let playerSign = "X"; // Start with 'X'
// Removed 'runBot' variable

// Initialize the game
window.onload = () => {
    // Add click event to all boxes
    allBox.forEach(box => {
        box.addEventListener("click", () => clickedBox(box));
    });
};

// Player X selection (Starts the game with X)
selectBtnX.onclick = () => {
    selectBox.classList.add("hide");
    playBoard.classList.add("show");
    players.classList.remove("active"); // Ensure 'X' is the starting player (no 'active' class)
    playerSign = "X";
};

// Player O selection (Starts the game with O)
selectBtnO.onclick = () => {
    selectBox.classList.add("hide");
    playBoard.classList.add("show");
    players.classList.add("active"); // 'active' class indicates it's 'O's turn
    playerSign = "O";
};

// Handle user click for 2-Player game
function clickedBox(element) {
    if (players.classList.contains("active")) { // Currently 'O's turn
        playerSign = "O";
        element.innerHTML = `<i class="${playerOIcon}"></i>`; // Add 'O' icon
        players.classList.remove("active"); // Switch turn to 'X'
    } else { // Currently 'X's turn
        playerSign = "X";
        element.innerHTML = `<i class="${playerXIcon}"></i>`; // Add 'X' icon
        players.classList.add("active"); // Switch turn to 'O'
    }

    element.setAttribute("id", playerSign); // Set ID to the sign that just played
    element.style.pointerEvents = "none";
    
    selectWinner(); // Check for a winner
}

// Removed the 'bot()' function and bot logic



// Get the ID of a box
function getIdVal(classname) {
    return document.querySelector(".box" + classname).id;
}

// Check if a winning combination is met
function checkIdSign(val1, val2, val3, sign) {
    return getIdVal(val1) === sign && getIdVal(val2) === sign && getIdVal(val3) === sign;
}

// Determine the winner (logic remains the same)
function selectWinner() {
    const winningCombinations = [
        [1, 2, 3], [4, 5, 6], [7, 8, 9],
        [1, 4, 7], [2, 5, 8], [3, 6, 9],
        [1, 5, 9], [3, 5, 7]
    ];
    
    // playerSign here is the sign of the player who *just* made a move
    const isWinner = winningCombinations.some(combination => checkIdSign(...combination, playerSign));

    if (isWinner) {
        // runBot = false; // Removed
        // Temporarily disable clicks on the board
         if (playerSign === "X") {
        scoreX++;
        scoreXText.textContent = scoreX;
    } else {
        scoreO++;
        scoreOText.textContent = scoreO;
    }
        playBoard.style.pointerEvents = "none";
        setTimeout(() => {
            resultBox.classList.add("show");
            playBoard.classList.remove("show");
            wonText.innerHTML = `<p>Pemenangnya adalah Pemain ${playerSign}</p>`;
        }, 700);
    } else if ([...allBox].every(box => box.id)) { // Check for a draw
        // runBot = false; // Removed
        // Temporarily disable clicks on the board
        playBoard.style.pointerEvents = "none";
        setTimeout(() => {
            resultBox.classList.add("show");
            playBoard.classList.remove("show");
            wonText.textContent = "Hasil permainan seri!";
        }, 700);
    }
}

// Replay button click event
replayBtn.onclick = () => {
     // Hide result box and show the play board
    resultBox.classList.remove("show");
    playBoard.classList.add("show");

    // Clear all boxes
    allBox.forEach(box => {
        box.innerHTML = "";
        box.removeAttribute("id");
        box.style.pointerEvents = "auto";
    });

    // Reset turn back to X
    players.classList.remove("active");
    playerSign = "X";

    // Enable the board again
    playBoard.style.pointerEvents = "auto"; // Reload the page
};
    resetScoreBtn.onclick = () => {
    scoreX = 0;
    scoreO = 0;
    scoreXText.textContent = scoreX;
    scoreOText.textContent = scoreO;
};