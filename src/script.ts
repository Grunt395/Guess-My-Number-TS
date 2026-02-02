let score: number = 20;
const randNum: number = Math.floor((Math.random() * 20) + 1);
const randNumElement = document.querySelector(".number");
const scoreElement = document.querySelector(".score");
const guess = document.querySelector<HTMLInputElement>(".guess");
const message = document.querySelector(".message");

if (!randNumElement || !scoreElement || !guess || !message) {
    throw "Error - null element";
}

randNumElement.textContent = randNum.toString();

document.querySelector(".check")?.addEventListener("click", function () {
    if (Number(guess.value) != randNum) {
        score--;
        scoreElement.textContent = score.toString();
    }
});

message.textContent = "Wowee";