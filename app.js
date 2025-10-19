const questions = [
  { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyper Transfer Markup Language", "High Tech Modern Language"], correct: 0 },
  { question: "Which language is used for styling web pages?", options: ["HTML", "Python", "CSS", "C++"], correct: 2 },
  { question: "Which tag is used for a paragraph in HTML?", options: ["<p>", "<para>", "<paragraph>", "<pg>"], correct: 0 },
  { question: "JavaScript is a _____ language.", options: ["Programming", "Markup", "Styling", "Database"], correct: 0 },
  { question: "CSS stands for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], correct: 1 },
  { question: "Which attribute is used to define inline styles?", options: ["font", "styles", "class", "style"], correct: 3 },
  { question: "How do you create a hyperlink in HTML?", options: ["<a href='url'>Link</a>", "<link>", "<hyper>", "<a>"], correct: 0 },
  { question: "Which HTML tag is used for the largest heading?", options: ["<h6>", "<heading>", "<h1>", "<head>"], correct: 2 },
  { question: "How do you add a comment in JavaScript?", options: ["// comment", "<!-- comment -->", "/* comment */", "# comment"], correct: 0 },
  { question: "Which symbol is used for ID selector in CSS?", options: [".", "#", "*", "&"], correct: 1 },
  { question: "What does DOM stand for?", options: ["Document Object Model", "Data Object Management", "Display Object Method", "Digital Output Mode"], correct: 0 },
  { question: "Which HTML tag defines a table row?", options: ["<td>", "<th>", "<tr>", "<table>"], correct: 2 },
  { question: "Which property changes background color in CSS?", options: ["color", "bgcolor", "background-color", "background"], correct: 2 },
  { question: "Which tag defines bold text?", options: ["<bold>", "<b>", "<strong>", "Both 2 and 3"], correct: 3 },
  { question: "Which HTML tag adds a line break?", options: ["<lb>", "<br>", "<break>", "<hr>"], correct: 1 },
  { question: "Which property controls text alignment?", options: ["font-align", "text-align", "align", "text-style"], correct: 1 },
  { question: "Which is used for client-side scripting?", options: ["JavaScript", "PHP", "Python", "C#"], correct: 0 },
  { question: "How do you define a list item?", options: ["<ol>", "<ul>", "<li>", "<dl>"], correct: 2 },
  { question: "What is the full form of CSS?", options: ["Creative Style Sheets", "Colorful Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"], correct: 2 },
  { question: "Which event occurs when the user clicks?", options: ["onmouseclick", "onclick", "onmouseover", "onpress"], correct: 1 },
  { question: "Which HTML tag displays an image?", options: ["<pic>", "<image>", "<img>", "<src>"], correct: 2 },
  { question: "Which CSS property changes text color?", options: ["color", "font-color", "text-color", "foreground"], correct: 0 },
  { question: "Which keyword declares a variable in JS?", options: ["var", "int", "variable", "string"], correct: 0 },
  { question: "Which HTML tag defines a hyperlink?", options: ["<hyper>", "<a>", "<href>", "<link>"], correct: 1 },
  { question: "Which property sets the font size?", options: ["font-size", "text-size", "text-style", "font-style"], correct: 0 },
  { question: "How do you comment in CSS?", options: ["// comment", "/* comment */", "<!-- comment -->", "# comment"], correct: 1 },
  { question: "Which tag defines an unordered list?", options: ["<ol>", "<ul>", "<dl>", "<list>"], correct: 1 },
  { question: "How to make text italic in HTML?", options: ["<italic>", "<em>", "<i>", "Both 2 and 3"], correct: 3 },
  { question: "Which property changes the left margin?", options: ["margin-left", "padding-left", "left-space", "margin"], correct: 0 },
  { question: "Which event runs when a page loads?", options: ["onopen", "onstart", "onload", "onready"], correct: 2 },
];

let currentQ = 0;
let score = 0;
let userChoice = null;
let timeLeft = 25 * 60; // 25 minutes
let timerInterval;

const qNum = document.getElementById("qNum");
const totalQ = document.getElementById("totalQ");
const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("next");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("result");
const finalScore = document.getElementById("finalScore");
const message = document.getElementById("message");
const progressBar = document.getElementById("progress");
const restartBtn = document.getElementById("restart");
const timerDisplay = document.getElementById("timer");
const statusText = document.getElementById("statusText"); // 👈 add <h2 id="statusText"></h2> in result section

totalQ.textContent = questions.length;

function startQuiz() {
  showQuestion();
  nextBtn.addEventListener("click", goNext);
  restartBtn.addEventListener("click", resetQuiz);
  startTimer();
}

function startTimer() {
  timerInterval = setInterval(() => {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      endQuiz();
    }
    timeLeft--;
  }, 1000);
}

function showQuestion() {
  const q = questions[currentQ];
  progressBar.style.width = ((currentQ + 1) / questions.length) * 100 + "%";
  qNum.textContent = currentQ + 1;
  question.textContent = q.question;
  options.innerHTML = "";

  q.options.forEach((opt, i) => {
    const div = document.createElement("div");
    div.className = "option";
    div.textContent = opt;
    div.onclick = () => selectOption(i);
    options.appendChild(div);
  });

  userChoice = null;
}

function selectOption(index) {
  document.querySelectorAll(".option").forEach((opt) => opt.classList.remove("selected"));
  document.querySelectorAll(".option")[index].classList.add("selected");
  userChoice = index;
}

function goNext() {
  if (userChoice === null) {
    alert("Please select an answer first!");
    return;
  }

  if (userChoice === questions[currentQ].correct) score++;

  if (currentQ < questions.length - 1) {
    currentQ++;
    showQuestion();
  } else {
    endQuiz();
  }
}

function endQuiz() {
  clearInterval(timerInterval);
  quizBox.style.display = "none";
  resultBox.style.display = "block";
  finalScore.textContent = `${score} / ${questions.length}`;

  // ✅ Pass or Fail logic
  if (score >= 15) {
    statusText.textContent = "🎉 PASS";
    statusText.style.color = "green";
  } else {
    statusText.textContent = "❌ FAIL";
    statusText.style.color = "red";
  }

  let percent = (score / questions.length) * 100;
  if (percent >= 80) message.textContent = "Excellent! You are a web expert!";
  else if (percent >= 60) message.textContent = "Very good! Solid knowledge!";
  else if (percent >= 40) message.textContent = "Good effort! Keep practicing!";
  else message.textContent = "Keep learning! You can improve!";
}

function resetQuiz() {
  currentQ = 0;
  score = 0;
  timeLeft = 25 * 60;
  resultBox.style.display = "none";
  quizBox.style.display = "block";
  showQuestion();
  startTimer();
}

window.onload = startQuiz;
