const questions = [
  {
    question: "What is the capital of France?",
    choices: ["Paris", "London", "Berlin", "Madrid"],
    answer: "Paris"
  },
  {
    question: "Which language runs in a web browser?",
    choices: ["Python", "Java", "C", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    choices: ["Creative Style Sheets", "Colorful Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"],
    answer: "Cascading Style Sheets"
  },
  {
    question: "What year was JavaScript created?",
    choices: ["1995", "1996", "2000", "1989"],
    answer: "1995"
  },
  {
    question: "Who is the founder of Microsoft?",
    choices: ["Bill Gates", "Steve Jobs", "Elon Musk", "Mark Zuckerberg"],
    answer: "Bill Gates"
  },
  {
    question: "Which company created React?",
    choices: ["Google", "Facebook", "Twitter", "Amazon"],
    answer: "Facebook"
  },
  {
    question: "What does HTML stand for?",
    choices: ["Hyper Trainer Marking Language", "HyperText Markup Language", "HyperText Markdown Language", "None"],
    answer: "HyperText Markup Language"
  },
  {
    question: "Which tag is used to create a link in HTML?",
    choices: ["<a>", "<link>", "<href>", "<url>"],
    answer: "<a>"
  },
  {
    question: "Which is not a JavaScript framework?",
    choices: ["Angular", "React", "Vue", "Django"],
    answer: "Django"
  },
  {
    question: "What does DOM stand for?",
    choices: ["Document Object Model", "Data Object Model", "Desktop Oriented Mode", "Document Oriented Model"],
    answer: "Document Object Model"
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");

function showQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  choicesEl.innerHTML = "";

  q.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice;
    btn.classList.add("choice");
    btn.addEventListener("click", () => selectAnswer(choice));
    choicesEl.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const correct = questions[currentQuestion].answer;
  if (selected === correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").classList.add("hide");
  resultEl.classList.remove("hide");
  scoreEl.textContent = score;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  resultEl.classList.add("hide");
  document.getElementById("quiz").classList.remove("hide");
  showQuestion();
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

showQuestion();
