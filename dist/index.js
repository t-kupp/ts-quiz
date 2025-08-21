"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
const rl = node_readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
});
const quiz = [
    { prompt: "What's 2+2?", answer: "4", help: "It's more than 3." },
    { prompt: "What's 3x3?", answer: "9" },
    { prompt: "What's 12/3?", answer: "4", help: "It's less than 5." },
];
function isAnswerCorrect(question, userAnswer) {
    return userAnswer.trim().toLowerCase() == question.answer.toLowerCase();
}
let userScore = 0;
async function main() {
    for (const question of quiz) {
        function ask(rl, prompt) {
            return new Promise((resolve) => rl.question(prompt + " ", resolve));
        }
        const userAnswer = await ask(rl, question.prompt + `${question.help ? " (Hint: " + question.help + ")" : ""}`);
        if (isAnswerCorrect(question, userAnswer)) {
            userScore += 2;
            console.log("Correct!");
        }
        else {
            userScore--;
            console.log("False. (The correct answer is: " + question.answer + ")");
        }
        console.log("Score:", userScore.toString());
    }
    rl.close();
}
main();
