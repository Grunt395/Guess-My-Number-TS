// Numeric Variables
let score: number = 20;
let highScore: number = 0;
let randNum: number = Math.floor((Math.random() * 20) + 1);

//Element Variables
const randNumElement = document.querySelector(".number") as HTMLDivElement;
const scoreElement = document.querySelector(".score") as HTMLSpanElement;
const highScoreElement = document.querySelector(".highscore") as HTMLSpanElement;
const guess = document.querySelector(".guess") as HTMLInputElement;
const message = document.querySelector(".message") as HTMLParagraphElement;

const checkBtn = document.querySelector(".check") as HTMLButtonElement;
const againBtn = document.querySelector(".again") as HTMLButtonElement;

// Check if Elements are Null
if (!randNumElement || !scoreElement || !highScoreElement || !guess || !message) {
    throw "Error - null element";
}

// Check Number Button
checkBtn.addEventListener("click", function () {
    if (Number(guess.value) === randNum) {
        message.textContent = "You Win!";
        randNumElement.textContent = randNum.toString();
        randNumElement.style.width = "30rem";
        document.body.style.backgroundColor = "#60b347";
        if (score > highScore) {
            highScore = score;
            highScoreElement.textContent = highScore.toString();
        }
    }
    
    if (Number(guess.value) < randNum) {
        score--;
        scoreElement.textContent = score.toString();
        message.textContent = "Too Low!";
    }
    if (Number(guess.value) > randNum) {
        score--;
        scoreElement.textContent = score.toString();
        message.textContent = "Too High!";
    }
});

// Again Button for New Game
againBtn.addEventListener("click", function () {
    score = 20;
    scoreElement.textContent = score.toString();
    randNum = Math.floor((Math.random() * 20) + 1);
    randNumElement.textContent = "?";
    message.textContent = "Start guessing...!";
    randNumElement.style.width = "15rem";
    document.body.style.backgroundColor = "#222";
});