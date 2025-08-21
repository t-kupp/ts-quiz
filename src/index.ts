import type { Interface } from "node:readline"; // Här importeras bara typer
import readline from "node:readline";

interface Question {
  prompt: string;
  answer: string;
  help?: string;
}

const rl: Interface = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const quiz: Question[] = [
  { prompt: "What's 2+2?", answer: "4", help: "It's more than 3." },
  { prompt: "What's 3x3?", answer: "9" },
  { prompt: "What's 12/3?", answer: "4", help: "It's less than 5." },
];

function isAnswerCorrect(question: Question, userAnswer: string) {
  return userAnswer.trim().toLowerCase() == question.answer.toLowerCase();
}

let userScore = 0;

async function main() {
  for (const question of quiz) {
    function ask(rl: readline.Interface, prompt: string): Promise<string> {
      return new Promise((resolve) => rl.question(prompt + " ", resolve));
    }

    const userAnswer = await ask(
      rl,
      question.prompt + `${question.help ? " (Hint: " + question.help + ")" : ""}`
    );

    if (isAnswerCorrect(question, userAnswer)) {
      userScore += 2;
      console.log("Correct!");
    } else {
      userScore--;
      console.log("False. (The correct answer is: " + question.answer + ")");
    }
    console.log("Score:", userScore.toString());
  }
  rl.close();
}

main();
