const quizData = [
  {
    question: "What is the primary language used for styling web pages?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "JavaScript", correct: false },
      { text: "Python", correct: false },
    ]
  },
  {
    question: "Which HTML element is used to link an external CSS file?",
    answers: [
        
      { text: "<script>", correct: false },
      { text: "<style>", correct: false },
      { text: "<link>", correct: true },
      { text: "<css>", correct: false },
    ]
  },
  {
    question: "Which CSS property controls the text size?",
    answers: [
      { text: "font-style", correct: false },
      { text: "text-size", correct: false },
      { text: "font-size", correct: true },
      { text: "text-style", correct: false },
    ]
  },
  {
    question: "Which JavaScript method is used to select an element by its ID?",
    answers: [
      { text: "getElementByClass()", correct: false },
      { text: "getElementById()", correct: true },
      { text: "querySelectorAll()", correct: false },
      { text: "querySelector()", correct: false },
    ]
  },
  {
    question: "What does DOM stand for in web development?",
    answers: [
      { text: "Document Object Model", correct: true },
      { text: "Display Object Management", correct: false },
      { text: "Digital Ordinance Model", correct: false },
      { text: "Desktop Oriented Mode", correct: false },
    ]
  },
  {
    question: "Which of the following is NOT a CSS framework?",
    answers: [
      { text: "Bootstrap", correct: false },
      { text: "Foundation", correct: false },
      { text: "React", correct: true },
      { text: "Bulma", correct: false },
    ]
  },
  {
    question: "Which tag is used to include JavaScript in an HTML page?",
    answers: [
      { text: "<javascript>", correct: false },
      { text: "<script>", correct: true },
      { text: "<js>", correct: false },
      { text: "<code>", correct: false },
    ]
  },
  {
    question: "Which CSS property is used to change the background color of an element?",
    answers: [
      { text: "background-color", correct: true },
      { text: "color", correct: false },
      { text: "bgcolor", correct: false },
      { text: "background-style", correct: false },
    ]
  },

  // Additional questions

  {
    question: "Which HTML attribute is used to define inline styles?",
    answers: [
      { text: "class", correct: false },
      { text: "id", correct: false },
      { text: "style", correct: true },
      { text: "css", correct: false },
    ]
  },
  {
    question: "What is the default display value of a <div> element?",
    answers: [
      { text: "inline", correct: false },
      { text: "block", correct: true },
      { text: "inline-block", correct: false },
      { text: "flex", correct: false },
    ]
  },
  {
    question: "Which JavaScript keyword declares a variable that cannot be reassigned?",
    answers: [
      { text: "var", correct: false },
      { text: "let", correct: false },
      { text: "const", correct: true },
      { text: "static", correct: false },
    ]
  },
  {
    question: "Which HTML5 element is used to embed video content?",
    answers: [
      { text: "<media>", correct: false },
      { text: "<video>", correct: true },
      { text: "<movie>", correct: false },
      { text: "<source>", correct: false },
    ]
  },
  {
    question: "What does the CSS 'z-index' property control?",
    answers: [
      { text: "The stacking order of elements", correct: true },
      { text: "The size of an element", correct: false },
      { text: "The opacity of an element", correct: false },
      { text: "The color of text", correct: false },
    ]
  },
  {
    question: "Which method can be used to add an event listener in JavaScript?",
    answers: [
      { text: "addEventListener()", correct: true },
      { text: "attachEvent()", correct: false },
      { text: "listenEvent()", correct: false },
      { text: "onEvent()", correct: false },
    ]
  },
  {
    question: "What does the CSS 'flex-direction' property do?",
    answers: [
      { text: "Controls the direction of flex items", correct: true },
      { text: "Aligns text inside flex items", correct: false },
      { text: "Sets the font size inside flex container", correct: false },
      { text: "Specifies the gap between flex items", correct: false },
    ]
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: [
      { text: "//", correct: true },
      { text: "<!-- -->", correct: false },
      { text: "#", correct: false },
      { text: "/* */", correct: true },
    ]
  }
];

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('next-btn');
const scoreSection = document.getElementById('score-section');

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() {
  resetState();
  const currentQuestion = quizData[currentQuestionIndex];
  questionEl.innerText = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement('button');
    button.innerText = answer.text;
    button.classList.add('answer-btn');
    button.addEventListener('click', () => selectAnswer(button, answer.correct));
    answersEl.appendChild(button);
  });
}

function resetState() {
  nextBtn.style.display = 'none';
  scoreSection.style.display = 'none';
  while (answersEl.firstChild) {
    answersEl.removeChild(answersEl.firstChild);
  }
  questionEl.style.display = 'block';
}

function selectAnswer(selectedBtn, isCorrect) {
  // Disable all buttons after selection
  Array.from(answersEl.children).forEach(button => {
    button.disabled = true;
    if (button === selectedBtn) {
      button.classList.add(isCorrect ? 'correct' : 'wrong');
    }
  });

  if (isCorrect) {
    score++;
  }
  nextBtn.style.display = 'inline-block';
}

nextBtn.addEventListener('click', () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  resetState();
  questionEl.style.display = 'none';
  nextBtn.style.display = 'none';
  scoreSection.style.display = 'block';
  scoreSection.innerText = `You scored ${score} out of ${quizData.length}! 🎉`;
}

// Start the quiz
loadQuestion();