// Quiz Questions Data
const quizQuestions = [
    {
        question: "Which programming language is primarily used for web page interactivity?",
        options: ["Python", "JavaScript", "Java", "C++"],
        correctAnswer: 1,
        category: "Programming",
        explanation: "JavaScript is the primary language for adding interactivity to web pages."
    },
    {
        question: "What does CSS stand for in web development?",
        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        correctAnswer: 2,
        category: "Web Development",
        explanation: "CSS stands for Cascading Style Sheets, used for styling web pages."
    },
    {
        question: "Which of the following is not a JavaScript framework?",
        options: ["React", "Vue", "Angular", "Django"],
        correctAnswer: 3,
        category: "Web Development",
        explanation: "Django is a Python web framework, not a JavaScript framework."
    },
    {
        question: "What is the result of 5 + '5' in JavaScript?",
        options: ["10", "55", "Error", "undefined"],
        correctAnswer: 1,
        category: "JavaScript",
        explanation: "In JavaScript, adding a number and a string results in string concatenation: '55'."
    },
    {
        question: "Which HTML tag is used to link an external JavaScript file?",
        options: ["<script>", "<js>", "<javascript>", "<link>"],
        correctAnswer: 0,
        category: "HTML",
        explanation: "The <script> tag is used to link external JavaScript files or write inline JavaScript."
    }
];

// DOM Elements
const questionElement = document.getElementById('question');
const optionElements = document.querySelectorAll('.option');
const optionTextElements = document.querySelectorAll('.option-text');
const currentQuestionElement = document.getElementById('current-question');
const totalQuestionsElement = document.getElementById('total-questions');
const scoreElement = document.getElementById('score');
const finalScoreElement = document.getElementById('final-score');
const correctAnswersElement = document.getElementById('correct-answers');
const incorrectAnswersElement = document.getElementById('incorrect-answers');
const quizTimeElement = document.getElementById('quiz-time');
const questionCategoryElement = document.getElementById('question-category');
const feedbackElement = document.getElementById('feedback');
const progressBar = document.querySelector('.progress-bar');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const restartBtn = document.getElementById('restart-btn');
const playAgainBtn = document.getElementById('play-again-btn');
const quizCard = document.querySelector('.quiz-card');
const resultsContainer = document.querySelector('.results-container');
const quizContainer = document.querySelector('.quiz-container');

// Quiz State Variables
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;
let isAnswered = false;
let correctAnswers = 0;
let incorrectAnswers = 0;
let startTime = Date.now();
let quizTimer = null;

// Initialize Quiz
function initQuiz() {
    // Set total questions
    totalQuestionsElement.textContent = quizQuestions.length;
    
    // Reset quiz state
    currentQuestionIndex = 0;
    score = 0;
    selectedOption = null;
    isAnswered = false;
    correctAnswers = 0;
    incorrectAnswers = 0;
    startTime = Date.now();
    
    // Update UI
    scoreElement.textContent = score;
    currentQuestionElement.textContent = currentQuestionIndex + 1;
    
    // Show quiz card, hide results
    quizCard.style.display = 'block';
    resultsContainer.style.display = 'none';
    
    // Reset buttons
    submitBtn.style.display = 'flex';
    nextBtn.style.display = 'none';
    submitBtn.disabled = true;
    
    // Load first question
    loadQuestion(currentQuestionIndex);
    
    // Start timer
    if (quizTimer) clearInterval(quizTimer);
    quizTimer = setInterval(updateTimer, 1000);
}

// Load Question
function loadQuestion(index) {
    // Reset UI state
    resetOptions();
    feedbackElement.classList.remove('show', 'correct', 'incorrect');
    feedbackElement.textContent = '';
    
    // Update progress
    updateProgress();
    
    // Get question data
    const question = quizQuestions[index];
    
    // Update question elements
    questionElement.textContent = question.question;
    questionCategoryElement.textContent = question.category;
    
    // Update options
    optionTextElements.forEach((optionText, i) => {
        optionText.textContent = question.options[i];
    });
    
    // Update current question counter
    currentQuestionElement.textContent = index + 1;
    
    // Reset selection
    selectedOption = null;
    isAnswered = false;
    submitBtn.disabled = true;
    nextBtn.style.display = 'none';
    submitBtn.style.display = 'flex';
}

// Reset Options
function resetOptions() {
    optionElements.forEach(option => {
        option.classList.remove('selected', 'correct', 'incorrect');
        const feedbackIcon = option.querySelector('.option-feedback');
        feedbackIcon.innerHTML = '';
        feedbackIcon.style.display = 'none';
    });
}

// Update Progress
function updateProgress() {
    const progressPercent = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    progressBar.style.setProperty('--progress-width', `${progressPercent}%`);
    
    // Update the pseudo-element width
    const afterElement = progressBar;
    afterElement.style.width = `${progressPercent}%`;
}

// Option Selection
optionElements.forEach(option => {
    option.addEventListener('click', () => {
        if (isAnswered) return;
        
        // Remove selection from all options
        optionElements.forEach(opt => opt.classList.remove('selected'));
        
        // Add selection to clicked option
        option.classList.add('selected');
        
        // Update selected option index
        selectedOption = parseInt(option.dataset.index);
        
        // Enable submit button
        submitBtn.disabled = false;
        submitBtn.style.animation = 'pulse 1s infinite alternate';
        setTimeout(() => {
            submitBtn.style.animation = '';
        }, 1000);
    });
});

// Submit Answer
submitBtn.addEventListener('click', () => {
    if (selectedOption === null || isAnswered) return;
    
    isAnswered = true;
    submitBtn.style.display = 'none';
    nextBtn.style.display = 'flex';
    
    const question = quizQuestions[currentQuestionIndex];
    const isCorrect = selectedOption === question.correctAnswer;
    
    // Highlight correct and incorrect options
    optionElements.forEach((option, index) => {
        const feedbackIcon = option.querySelector('.option-feedback');
        
        if (index === question.correctAnswer) {
            option.classList.add('correct');
            feedbackIcon.innerHTML = '<i class="fas fa-check"></i>';
            feedbackIcon.style.display = 'flex';
        } else if (index === selectedOption && !isCorrect) {
            option.classList.add('incorrect');
            feedbackIcon.innerHTML = '<i class="fas fa-times"></i>';
            feedbackIcon.style.display = 'flex';
        }
    });
    
    // Update score and counters
    if (isCorrect) {
        score += 20;
        correctAnswers++;
        feedbackElement.textContent = `Correct! ${question.explanation}`;
        feedbackElement.classList.add('correct');
    } else {
        incorrectAnswers++;
        feedbackElement.textContent = `Incorrect. ${question.explanation}`;
        feedbackElement.classList.add('incorrect');
    }
    
    // Update UI
    scoreElement.textContent = score;
    feedbackElement.classList.add('show');
    
    // Add visual feedback
    quizCard.style.animation = 'pulse 0.5s ease';
    setTimeout(() => {
        quizCard.style.animation = '';
    }, 500);
});

// Next Question
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion(currentQuestionIndex);
    } else {
        showResults();
    }
});

// Show Results
function showResults() {
    // Stop timer
    clearInterval(quizTimer);
    
    // Calculate time taken
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    
    // Update results UI
    finalScoreElement.textContent = score;
    correctAnswersElement.textContent = correctAnswers;
    incorrectAnswersElement.textContent = incorrectAnswers;
    quizTimeElement.textContent = timeTaken;
    
    // Show results, hide quiz
    quizCard.style.display = 'none';
    resultsContainer.style.display = 'block';
}

// Update Timer
function updateTimer() {
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    quizTimeElement.textContent = timeTaken;
}

// Restart Quiz
restartBtn.addEventListener('click', initQuiz);
playAgainBtn.addEventListener('click', initQuiz);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Update total questions
    totalQuestionsElement.textContent = quizQuestions.length;
    
    // Initialize quiz
    initQuiz();
    
    // Add some initial animation
    quizCard.style.animation = 'slideIn 0.5s ease-out';
    setTimeout(() => {
        quizCard.style.animation = '';
    }, 500);
});

// Add some keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key >= '1' && e.key <= '4') {
        const optionIndex = parseInt(e.key) - 1;
        if (optionIndex < optionElements.length && !isAnswered) {
            optionElements[optionIndex].click();
        }
    }
    
    if (e.key === 'Enter' && !isAnswered && selectedOption !== null) {
        submitBtn.click();
    } else if (e.key === 'Enter' && isAnswered && currentQuestionIndex < quizQuestions.length) {
        nextBtn.click();
    }
});