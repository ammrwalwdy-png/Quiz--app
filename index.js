// اختبار سريع (Quiz)
// الفكرة: مصفوفة من الأسئلة، كل سؤال object فيه النص والاختيارات والإجابة الصح

const questions = [
  {
    question: "إيه اختصار HTML؟",
    options: ["HyperText Markup Language", "High Text Machine Language", "Home Tool Markup Language"],
    correctIndex: 0
  },
  {
    question: "أي وسم بيستخدم لعمل رابط في HTML؟",
    options: ["<link>", "<a>", "<href>"],
    correctIndex: 1
  },
  {
    question: "إزاي تختار عنصر بالـ id في CSS؟",
    options: [".name", "#name", "*name"],
    correctIndex: 1
  },
  {
    question: "أي كلمة بنستخدمها في JavaScript عشان نعرّف متغير ثابت مش بيتغير؟",
    options: ["var", "let", "const"],
    correctIndex: 2
  },
  {
    question: "إيه الناتج؟  typeof \"15\"",
    options: ["number", "string", "boolean"],
    correctIndex: 1
  }
];

const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const scoreText = document.getElementById("scoreText");
const restartBtn = document.getElementById("restartBtn");

let currentIndex = 0;
let score = 0;

function loadQuestion(){
  const current = questions[currentIndex];
  progressEl.textContent = `سؤال ${currentIndex + 1} من ${questions.length}`;
  questionEl.textContent = current.question;

  optionsEl.innerHTML = "";
  current.options.forEach((optionText, index) => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.textContent = optionText;
    btn.addEventListener("click", () => selectAnswer(index));
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(selectedIndex){
  const current = questions[currentIndex];
  const allButtons = optionsEl.querySelectorAll(".option-btn");

  allButtons.forEach((btn, index) => {
    btn.disabled = true; // نمنع الضغط تاني بعد ما يختار
    if(index === current.correctIndex) btn.classList.add("correct");
    if(index === selectedIndex && selectedIndex !== current.correctIndex) btn.classList.add("wrong");
  });

  if(selectedIndex === current.correctIndex) score++;

  setTimeout(() => {
    currentIndex++;
    if(currentIndex < questions.length){
      loadQuestion();
    } else {
      showResult();
    }
  }, 900);
}

function showResult(){
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  scoreText.textContent = `درجتك: ${score} من ${questions.length}`;
}

function restartQuiz(){
  currentIndex = 0;
  score = 0;
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
}

restartBtn.addEventListener("click", restartQuiz);

loadQuestion();