const questions = [
    {
      question: "O que significa HTML?",
      answers: [
        "Hyper Text Markup Language",
        "High Transfer Machine Language",
        "Home Tool Markup Language",
        "Hyper Tool Multi Language"
      ],
      correct: 0
    },
  
    {
      question: "Qual linguagem é usada para estilizar páginas?",
      answers: [
        "HTML",
        "Python",
        "CSS",
        "Java"
      ],
      correct: 2
    },
  
    {
      question: "Qual linguagem adiciona interatividade ao site?",
      answers: [
        "CSS",
        "JavaScript",
        "PHP",
        "SQL"
      ],
      correct: 1
    },
  
    {
      question: "Qual símbolo é usado para comentários em CSS?",
      answers: [
        "// comentário",
        "<!-- comentário -->",
        "/* comentário */",
        "# comentário"
      ],
      correct: 2
    },
  
    {
      question: "Qual método exibe mensagens no console?",
      answers: [
        "console.log()",
        "print()",
        "alert()",
        "write()"
      ],
      correct: 0
    }
  ];
  
  const questionElement = document.getElementById("question");
  const answersElement = document.getElementById("answers");
  const nextBtn = document.getElementById("nextBtn");
  
  const quizElement = document.getElementById("quiz");
  const resultElement = document.getElementById("result");
  
  const scoreText = document.getElementById("scoreText");
  const message = document.getElementById("message");
  
  const progressBar = document.getElementById("progressBar");
  
  let currentQuestion = 0;
  let score = 0;
  let selectedAnswer = null;
  
  showQuestion();
  
  function showQuestion() {
  
    resetState();
  
    const current = questions[currentQuestion];
  
    questionElement.textContent = current.question;
  
    updateProgress();
  
    current.answers.forEach((answer, index) => {
  
      const button = document.createElement("button");
  
      button.textContent = answer;
  
      button.addEventListener("click", () => {
        selectAnswer(button, index);
      });
  
      answersElement.appendChild(button);
    });
  }
  
  function resetState() {
  
    nextBtn.disabled = true;
  
    answersElement.innerHTML = "";
  }
  
  function selectAnswer(button, index) {
  
    const buttons = answersElement.querySelectorAll("button");
  
    buttons.forEach(btn => {
      btn.classList.remove("selected");
    });
  
    button.classList.add("selected");
  
    selectedAnswer = index;
  
    nextBtn.disabled = false;
  }
  
  nextBtn.addEventListener("click", () => {
  
    checkAnswer();
  
    currentQuestion++;
  
    if (currentQuestion < questions.length) {
  
      showQuestion();
  
    } else {
  
      showResult();
    }
  });
  
  function checkAnswer() {
  
    if (selectedAnswer === questions[currentQuestion].correct) {
      score++;
    }
  
    selectedAnswer = null;
  }
  
  function showResult() {
  
    quizElement.classList.add("hidden");
  
    resultElement.classList.remove("hidden");
  
    scoreText.textContent =
      `Você acertou ${score} de ${questions.length} perguntas!`;
  
    if (score === 5) {
  
      message.textContent = "Excelente! Você domina o assunto 🚀";
  
    } else if (score >= 3) {
  
      message.textContent = "Bom trabalho! 👍";
  
    } else {
  
      message.textContent = "Você precisa estudar mais 📚";
    }
  }
  
  function updateProgress() {
  
    const progress =
      ((currentQuestion) / questions.length) * 100;
  
    progressBar.style.width = `${progress}%`;
  }