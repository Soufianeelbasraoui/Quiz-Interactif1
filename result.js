const percent = document.getElementById("percent");
const correct = document.getElementById("correct-number");
const incorrect = document.getElementById("incorrect-number");
const total = document.getElementById("total");

const correctAnswers = Number(localStorage.getItem("correctAnswers")) || 0;
const incorrectAnswers = Number(localStorage.getItem("incorrectAnswers")) || 0;
const totalQuestions = Number(localStorage.getItem("totalQuestions")) || 0;
let percentValue = 0;

if (totalQuestions > 0) {
  percentValue = Math.round((correctAnswers / totalQuestions) * 100);
}
percent.innerText = percentValue + "%";
correct.innerText = correctAnswers;
incorrect.innerText = incorrectAnswers;
total.innerText = totalQuestions;