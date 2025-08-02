// DOM Elements
const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const backBtn = document.getElementById('backBtn');
const toggleMode = document.getElementById('toggleMode');
const leaderIcon = document.getElementById('leaderIcon');
const addQuestionBtn = document.getElementById('addQuestion');
const speakBtn = document.getElementById('speakBtn');
const shareBtn = document.getElementById('shareBtn');

const startPage = document.getElementById('startPage');
const gamePage = document.getElementById('gamePage');
const leaderboardSection = document.getElementById('leaderboardSection');
const questionText = document.getElementById('question');
const answerInput = document.getElementById('answer');
const responseText = document.getElementById('response');
const scoreDisplay = document.getElementById('score');
const usernameInput = document.getElementById('username');
const leaderboard = document.getElementById('leaderboard');
const feedbackSection = document.getElementById('feedbackSection');

let score = 0;
let currentQuestionIndex = 0;
let currentUser = '';
let questions = [
  "What's your favorite food?",
  "What's something you're scared of?",
  "What do you do when no one's watching?",
  "What's your guilty pleasure song?",
  "Tell me your biggest secret..."
];

// Event Bindings
startBtn.addEventListener('click', startGame);
nextBtn.addEventListener('click', handleNext);
backBtn.addEventListener('click', () => {
  gamePage.style.display = 'none';
  startPage.style.display = 'block';
  resetGame();
});
toggleMode.addEventListener('click', toggleDarkMode);
leaderIcon.addEventListener('click', () => {
  leaderboardSection.style.display =
    leaderboardSection.style.display === 'none' ? 'block' : 'none';
});
addQuestionBtn.addEventListener('click', () => {
  const newQ = document.getElementById('customQuestion').value;
  if (newQ) {
    questions.push(newQ);
    document.getElementById('customQuestion').value = '';
    alert('Custom question added!');
  }
});
speakBtn.addEventListener('click', () => {
  const msg = new SpeechSynthesisUtterance(responseText.innerText);
  speechSynthesis.speak(msg);
});
shareBtn.addEventListener('click', () => {
  const shareMsg = `🔥 ${currentUser} got roasted on Roast Me! Score: ${score}`;
  alert("Sharing: " + shareMsg);
});

document.querySelectorAll('.judgeBtn').forEach(btn => {
  btn.addEventListener('click', () => {
    alert(btn.dataset.vote === 'yes' ? "Glad you liked it!" : "We'll do better next time!");
    location.reload(); // Restart game
  });
});

// Functions
function startGame() {
  currentUser = usernameInput.value.trim();
  if (!currentUser) {
    alert("Please enter your name!");
    return;
  }
  startPage.style.display = 'none';
  gamePage.style.display = 'block';
  askQuestion();
}

function askQuestion() {
  if (currentQuestionIndex < questions.length) {
    questionText.innerText = questions[currentQuestionIndex];
    answerInput.value = '';
    responseText.innerText = '';
  } else {
    finishGame();
  }
}

function handleNext() {
  const answer = answerInput.value.trim();
  if (!answer) {
    alert("Please answer the question!");
    return;
  }

  // Funny response generator
  const roastLines = [
    "That’s cute… for a toddler.",
    "Your secret is safe. No one cares.",
    "Now we know what not to do!",
    "You should’ve kept that to yourself.",
    "The roast writes itself!"
  ];
  const complimentLines = [
    "Wow, you're cooler than a cucumber in sunglasses!",
    "You're the reason the sun shines!",
    "Keep being awesome 😎",
    "That was actually deep... respect!",
    "You deserve a crown 👑"
  ];

  const isRoast = Math.random() > 0.5;
  const chosenLine = isRoast
    ? roastLines[Math.floor(Math.random() * roastLines.length)]
    : complimentLines[Math.floor(Math.random() * complimentLines.length)];

  responseText.innerText = chosenLine;
  score += isRoast ? 1 : 2; // Reward both
  scoreDisplay.innerText = score;

  currentQuestionIndex++;
  setTimeout(askQuestion, 1200);
}

function finishGame() {
  responseText.innerText = score >= 7 ? "🔥 You got roasted!" : "💖 You received compliments!";
  feedbackSection.style.display = 'block';

  // Save to leaderboard (localStorage for demo)
  const existing = JSON.parse(localStorage.getItem('leaderboardData') || '[]');
  existing.push({ name: currentUser, score });
  localStorage.setItem('leaderboardData', JSON.stringify(existing));
  updateLeaderboard();
}

function resetGame() {
  currentQuestionIndex = 0;
  score = 0;
  scoreDisplay.innerText = '0';
  responseText.innerText = '';
  feedbackSection.style.display = 'none';
}

function updateLeaderboard() {
  leaderboard.innerHTML = '';
  const data = JSON.parse(localStorage.getItem('leaderboardData') || '[]');
  const sorted = data.sort((a, b) => b.score - a.score).slice(0, 5);
  sorted.forEach(entry => {
    const li = document.createElement('li');
    li.innerText = `${entry.name}: ${entry.score}`;
    leaderboard.appendChild(li);
  });
}

function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
}
