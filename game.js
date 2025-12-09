const question = document.getElementById("question");
const choices = Array.from(document.getElementsByClassName("choice-text"));
const scoreText = document.getElementById("score");
const progressText = document.getElementById("progress-text");
const progressBarFull = document.getElementById("progressBarFull");
const timer = document.querySelector(".timer");
let questions = [
  {
    question: "Inside which HTML element do we put the JavaScript?",
    choice1: "<script>",
    choice2: "<javascript>",
    choice3: "<js>",
    choice4: "<scripting>",
    answer: 1,
  },
  {
    question: "What is the correct syntax for referring to an external script called 'xxx.js'?",
    choice1: "<script href='xxx.js'>",
    choice2: "<script name='xxx.js'>",
    choice3: "<script src='xxx.js'>",
    choice4: "<script file='xxx.js'>",
    answer: 3,
  },
  {
    question: "How do you write 'Hello World' in an alert box?",
    choice1: "msgBox('Hello World');",
    choice2: "alertBox('Hello World');",
    choice3: "msg('Hello World');",
    choice4: "alert('Hello World');",
    answer: 4,
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    choice1: "class",
    choice2: "style",
    choice3: "font",
    choice4: "styles",
    answer: 2,
  },
  {
    question: "Which property is used to change the background color in CSS?",
    choice1: "bgcolor",
    choice2: "color",
    choice3: "background-color",
    choice4: "backgroundStyle",
    answer: 3,
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    choice1: "var",
    choice2: "int",
    choice3: "string",
    choice4: "let",
    answer: 1,
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    choice1: "<!-- comment -->",
    choice2: "/* comment */",
    choice3: "// comment",
    choice4: "# comment",
    answer: 3,
  },
  {
    question: "How do you select an element with id 'demo' in JavaScript?",
    choice1: "document.getElementByName('demo')",
    choice2: "document.getElementById('demo')",
    choice3: "document.querySelectorAll('demo')",
    choice4: "document.getClass('demo')",
    answer: 2,
  },
  {
    question: "Which method converts JSON data to a JavaScript object?",
    choice1: "JSON.convert()",
    choice2: "JSON.stringify()",
    choice3: "JSON.parse()",
    choice4: "JSON.object()",
    answer: 3,
  },
  {
    question: "Which event occurs when the user clicks on an HTML element?",
    choice1: "onmouseclick",
    choice2: "onchange",
    choice3: "onclick",
    choice4: "onhover",
    answer: 3,
  },
];

let currentQuestion = {};
let acceptingAnswers = false;
let score = 0;
let questionCounter = 0;
let availableQuestions = [];

let correctAnswers = 0;
let incorrectAnswers = 0;

// TIMER
let totalTime = 20;
let timerInterval;

const CORRECT_BONUS = 10;
const MAX_QUESTIONS = 10;
startGame = () => {
  questionCounter = 0;
  score = 0;
  totalTime = 20;
  correctAnswers = 0;
  incorrectAnswers = 0;
  localStorage.setItem("correctAnswers", 0);
  localStorage.setItem("incorrectAnswers", 0);
  localStorage.setItem("totalQuestions", MAX_QUESTIONS);
  localStorage.setItem("score", 0);
  availableQuestions = [...questions];
  getNewQuestion();
};
startTimer = () => {
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    let minutes = Math.floor(totalTime / 60);
    let seconds = totalTime % 60;
    seconds = seconds < 10 ? "0" + seconds : seconds;
    timer.innerText = `${minutes}:${seconds}`;
    totalTime--;

    if (totalTime < 0 && !answered) {
      answered = true;
      acceptingAnswers = false;
      clearInterval(timerInterval);
      incorrectAnswers++;
      localStorage.setItem("incorrectAnswers", incorrectAnswers);
      setTimeout(() => {
        getNewQuestion();
      }, 500);
    }
  }, 1000);
};
let answered = false;
getNewQuestion = () => {
    answered = false;  
  acceptingAnswers = true;

  if (
    availableQuestions.length === 0 ||
    questionCounter >= MAX_QUESTIONS
  ) {
    window.location.assign("./end.html");
    return;
  }

  totalTime = 20;
  startTimer();
  progressText.innerText = `Question ${questionCounter + 1}/${MAX_QUESTIONS}`;
  progressBarFull.style.width = `${(questionCounter / MAX_QUESTIONS) * 100}%`;
  
  questionCounter++;
  
  const questionIndex = Math.floor(Math.random() * availableQuestions.length);
  currentQuestion = availableQuestions[questionIndex];
  question.innerText = currentQuestion.question;
  document.querySelector('#progress-text').innerText = `Question : ${questionCounter} / ${MAX_QUESTIONS}`
  document.querySelector('.titre').innerText = `Question : ${questionCounter}`;

  choices.forEach(choice => {
      const number = choice.dataset.number;
      choice.innerText = currentQuestion["choice" + number];
  });
  
  availableQuestions.splice(questionIndex, 1);
  acceptingAnswers = true;
};
choices.forEach(choice => {
    choice.addEventListener("click", e => {
        if (!acceptingAnswers) return;
        acceptingAnswers = false;
        clearInterval(timerInterval)
const correctChoice=choices.find(choice=>choice.dataset.number==currentQuestion.answer)
    const selectedAnswer = e.target.dataset.number;
    const isCorrect = selectedAnswer == currentQuestion.answer;
    console.log(currentQuestion.answer)
    if (isCorrect) {
        score += CORRECT_BONUS;
        correctAnswers++;
        scoreText.innerText = score;
    } else {
        incorrectAnswers++;
    }
    localStorage.setItem("correctAnswers", correctAnswers);
    localStorage.setItem("incorrectAnswers", incorrectAnswers);
    localStorage.setItem("score", score);
    if(!isCorrect){
        correctChoice.parentElement.classList.add("correct");
    }
    const classToApply = isCorrect ? "correct" : "incorrect";
    e.target.parentElement.classList.add(classToApply);
    setTimeout(() => {
        e.target.parentElement.classList.remove(classToApply);
        correctChoice.parentElement.classList.remove("correct");
        getNewQuestion();
    }, 800);
});
});

stopQuiz = () => {
  clearInterval(timerInterval);
  getNewQuestion();
};
  startGame();

