var _a, _b;
let score = 20;
let highScore = 0;
let randNum = Math.floor((Math.random() * 20) + 1);
const randNumElement = document.querySelector(".number");
const scoreElement = document.querySelector(".score");
const highScoreElement = document.querySelector(".highscore");
const guess = document.querySelector(".guess");
const message = document.querySelector(".message");
if (!randNumElement || !scoreElement || !highScoreElement || !guess || !message) {
    throw "Error - null element";
}
(_a = document.querySelector(".check")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", function () {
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
(_b = document.querySelector(".again")) === null || _b === void 0 ? void 0 : _b.addEventListener("click", function () {
    score = 20;
    scoreElement.textContent = score.toString();
    randNum = Math.floor((Math.random() * 20) + 1);
    randNumElement.textContent = "?";
    message.textContent = "Start guessing...!";
    randNumElement.style.width = "15rem";
    document.body.style.backgroundColor = "#222";
});
export {};
