let score: number = 20;
let highScore: number = 0;
const randNum: number = Math.floor((Math.random() * 20) + 1);
const randNumElement = document.querySelector<HTMLDivElement>(".number");
const scoreElement = document.querySelector(".score");
const highScoreElement = document.querySelector(".highscore");
const guess = document.querySelector<HTMLInputElement>(".guess");
const message = document.querySelector(".message");

if (!randNumElement || !scoreElement || !highScoreElement || !guess || !message) {
    throw "Error - null element";
}

document.querySelector(".check")?.addEventListener("click", function () {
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