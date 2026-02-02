var _a;
let score = 20;
const randNum = Math.floor((Math.random() * 20) + 1);
const randNumElement = document.querySelector(".number");
const scoreElement = document.querySelector(".score");
const guess = document.querySelector(".guess");
const message = document.querySelector(".message");
if (!randNumElement || !scoreElement || !guess || !message) {
    throw "Error - null element";
}
randNumElement.textContent = randNum.toString();
(_a = document.querySelector(".check")) === null || _a === void 0 ? void 0 : _a.addEventListener("click", function () {
    if (Number(guess.value) != randNum) {
        score--;
        scoreElement.textContent = score.toString();
    }
});
message.textContent = "Wowee";
export {};
