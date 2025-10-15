// --- Word list ---
const words = ["Hello", "World", "School", "Friend", "Teacher", "Smart"];
let currentIndex = 0;

// --- Progress tracking ---
let wordsAttempted = 0;
let wordsCorrect = 0;
let streak = 0;

// --- DOM Elements ---
const wordEl = document.getElementById("word");
const attemptedEl = document.getElementById("attempted");
const correctEl = document.getElementById("correct");
const streakEl = document.getElementById("streak");
const feedbackSection = document.getElementById("feedback");
const feedbackText = document.getElementById("feedbackText");

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const playTTS = document.getElementById("playTTS");
const nextWordBtn = document.getElementById("nextWord");
const tryAgainBtn = document.getElementById("tryAgain");

let recognition;
let isRecording = false;

// --- Setup Speech Recognition ---
if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    analyzePronunciation(transcript);
  };

  recognition.onerror = (e) => {
    alert("Speech recognition error: " + e.error);
    stopRecording();
  };

  recognition.onend = () => {
    isRecording = false;
    startBtn.disabled = false;
    stopBtn.disabled = true;
  };
}

// --- Pronunciation Analysis (Mock AI) ---
function analyzePronunciation(transcript) {
  const target = wordEl.textContent.toLowerCase();
  const confidence = similarity(transcript, target);

  wordsAttempted++;
  attemptedEl.textContent = wordsAttempted;

  if (confidence > 0.8) {
    wordsCorrect++;
    streak++;
    correctEl.textContent = wordsCorrect;
    streakEl.textContent = streak;
    showFeedback(`✅ Excellent! You said "${transcript}" correctly!`);
  } else {
    streak = 0;
    streakEl.textContent = 0;
    showFeedback(`❌ You said "${transcript}". Try again!`);
  }
}

// --- String similarity helper ---
function similarity(a, b) {
  const minLen = Math.min(a.length, b.length);
  let match = 0;
  for (let i = 0; i < minLen; i++) if (a[i] === b[i]) match++;
  return match / b.length;
}

// --- Controls ---
startBtn.onclick = () => {
  if (recognition) {
    recognition.start();
    startBtn.disabled = true;
    stopBtn.disabled = false;
  } else {
    // fallback
    setTimeout(() => analyzePronunciation(wordEl.textContent), 3000);
  }
};

stopBtn.onclick = () => stopRecording();
function stopRecording() {
  if (recognition) recognition.stop();
  startBtn.disabled = false;
  stopBtn.disabled = true;
}

// --- Text to Speech ---
playTTS.onclick = () => {
  const utterance = new SpeechSynthesisUtterance(wordEl.textContent);
  utterance.lang = "en-US";
  utterance.rate = 0.8;
  window.speechSynthesis.speak(utterance);
};

// --- Feedback ---
function showFeedback(message) {
  feedbackText.textContent = message;
  feedbackSection.classList.remove("hidden");
}

// --- Next Word / Try Again ---
nextWordBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % words.length;
  wordEl.textContent = words[currentIndex];
  feedbackSection.classList.add("hidden");
};

tryAgainBtn.onclick = () => {
  feedbackSection.classList.add("hidden");
};
