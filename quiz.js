let quizQuestions = [];
let currentQuiz = null;

async function loadQuizQuestions() {
    const data = await loadQuiz();
    quizQuestions = data;
    return quizQuestions;
}

function getQuestionsByLesson(lessonId) {
    return quizQuestions.filter(q => q.lesson_id === lessonId);
}

function saveQuizScore(lessonId, score, total) {
    const percent = Math.round((score / total) * 100);
    let scores = JSON.parse(localStorage.getItem('quiz_scores') || '{}');
    scores[lessonId] = percent;
    localStorage.setItem('quiz_scores', JSON.stringify(scores));
    if (percent >= 70) markLessonCompleted(lessonId);
    return percent;
}

function getQuizScore(lessonId) {
    const scores = JSON.parse(localStorage.getItem('quiz_scores') || '{}');
    return scores[lessonId] || null;
}

function renderQuizList() {
    const container = document.getElementById('quizLessonsList');
    const scores = JSON.parse(localStorage.getItem('quiz_scores') || '{}');
    container.innerHTML = lessonsData.map(lesson => `
        <div class="lesson-card" data-id="${lesson.id}">
            <div class="lesson-info">
                <div class="lesson-code">${lesson.code}</div>
                <div class="lesson-title">${lesson.title}</div>
                <div class="lesson-desc">${lesson.description.substring(0,80)}...</div>
                <div class="lesson-badges">
                    ${scores[lesson.id] ? `<span class="badge-completed">Score: ${scores[lesson.id]}%</span>` : '<span class="badge-favorite">Non commence</span>'}
                </div>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('#quizLessonsList .lesson-card').forEach(card => {
        card.addEventListener('click', () => {
            const lessonId = parseInt(card.dataset.id);
            startQuiz(lessonId);
        });
    });
}

async function startQuiz(lessonId) {
    const lesson = lessonsData.find(l => l.id === lessonId);
    const questions = getQuestionsByLesson(lessonId);
    
    if (!questions.length) {
        showToast('Aucune question pour cette lecon');
        return;
    }
    
    currentQuiz = { lesson: lesson, questions: questions, currentIndex: 0, answers: [] };
    
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('quizPage').classList.add('active');
    document.getElementById('quizLessonsList').style.display = 'none';
    document.getElementById('quizArea').style.display = 'block';
    
    renderCurrentQuestion();
}

function renderCurrentQuestion() {
    const q = currentQuiz.questions[currentQuiz.currentIndex];
    const container = document.getElementById('quizArea');
    const progress = ((currentQuiz.currentIndex + 1) / currentQuiz.questions.length) * 100;
    const isLast = (currentQuiz.currentIndex === currentQuiz.questions.length - 1);
    
    container.innerHTML = `
        <div class="quiz-container">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <span style="background: var(--primary); color: white; padding: 4px 16px; border-radius: 20px;">Question ${currentQuiz.currentIndex+1}/${currentQuiz.questions.length}</span>
                <button id="closeQuizBtn" style="background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
            </div>
            <div style="background: var(--border); border-radius: 10px; height: 8px; margin-bottom: 24px;">
                <div style="width: ${progress}%; background: var(--primary); height: 100%; border-radius: 10px;"></div>
            </div>
            <div class="quiz-question">${q.question}</div>
            <div>
                ${['A', 'B', 'C', 'D'].map(letter => {
                    const opt = q['option_' + letter.toLowerCase()];
                    if (!opt) return '';
                    const isSelected = currentQuiz.answers[currentQuiz.currentIndex] === letter;
                    return `
                        <div class="quiz-option ${isSelected ? 'selected' : ''}" data-opt="${letter}">
                            <span class="opt-letter">${letter}</span>
                            <span>${opt}</span>
                        </div>
                    `;
                }).join('')}
            </div>
            <div class="quiz-nav">
                <button id="prevQuizBtn" class="quiz-nav-btn" ${currentQuiz.currentIndex === 0 ? 'disabled' : ''}>← Precedent</button>
                <button id="nextQuizBtn" class="quiz-nav-btn primary">${isLast ? 'Terminer' : 'Suivant →'}</button>
            </div>
        </div>
    `;
    
    document.querySelectorAll('.quiz-option').forEach(opt => {
        opt.addEventListener('click', () => {
            const selectedOpt = opt.dataset.opt;
            currentQuiz.answers[currentQuiz.currentIndex] = selectedOpt;
            document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
        });
    });
    
    document.getElementById('prevQuizBtn').onclick = () => {
        if (currentQuiz.currentIndex > 0) {
            currentQuiz.currentIndex--;
            renderCurrentQuestion();
        }
    };
    
    document.getElementById('nextQuizBtn').onclick = () => {
        if (!currentQuiz.answers[currentQuiz.currentIndex]) {
            showToast('Veuillez selectionner une reponse');
            return;
        }
        if (currentQuiz.currentIndex === currentQuiz.questions.length - 1) {
            finishQuiz();
        } else {
            currentQuiz.currentIndex++;
            renderCurrentQuestion();
        }
    };
    
    document.getElementById('closeQuizBtn').onclick = () => {
        document.getElementById('quizLessonsList').style.display = 'grid';
        document.getElementById('quizArea').style.display = 'none';
        document.querySelector('.nav-btn[data-page="quiz"]').click();
    };
}

function finishQuiz() {
    let score = 0;
    const results = [];
    
    for (let i = 0; i < currentQuiz.questions.length; i++) {
        const q = currentQuiz.questions[i];
        const userAnswer = currentQuiz.answers[i];
        const isCorrect = (userAnswer === q.correct_answer);
        if (isCorrect) score++;
        results.push({
            question: q.question,
            userAnswer: userAnswer,
            correctAnswer: q.correct_answer,
            isCorrect: isCorrect
        });
    }
    
    const percent = saveQuizScore(currentQuiz.lesson.id, score, currentQuiz.questions.length);
    const isPassed = percent >= 70;
    
    let resultsHtml = '';
    for (let i = 0; i < results.length; i++) {
        const r = results[i];
        resultsHtml += `
            <div class="result-item ${r.isCorrect ? 'correct' : 'wrong'}">
                <div class="result-question"><strong>Question ${i+1}:</strong> ${r.question}</div>
                <div class="result-answer">Votre reponse: ${r.userAnswer || 'Aucune'}</div>
                ${!r.isCorrect ? `<div class="result-correct">Bonne reponse: ${r.correctAnswer}</div>` : ''}
            </div>
        `;
    }
    
    document.getElementById('quizArea').innerHTML = `
        <div class="quiz-container result-container">
            <div class="result-icon">${isPassed ? '🏆' : '📚'}</div>
            <div class="result-score">${score}/${currentQuiz.questions.length}</div>
            <div class="result-percent">${percent}% de bonnes reponses</div>
            <div class="result-message ${isPassed ? 'success' : 'fail'}">
                ${isPassed ? 'Felicitations ! Quiz reussi !' : 'Relisez la lecon et reessayez !'}
            </div>
            <div style="display: flex; gap: 12px; justify-content: center; margin: 20px 0;">
                <button id="retryQuizBtn" class="btn-secondary">Recommencer</button>
                <button id="backToLessonsBtn" class="btn-primary">Retour aux lecons</button>
            </div>
            <div class="result-details">
                <h4>Detail des reponses</h4>
                ${resultsHtml}
            </div>
        </div>
    `;
    
    document.getElementById('retryQuizBtn')?.addEventListener('click', () => startQuiz(currentQuiz.lesson.id));
    document.getElementById('backToLessonsBtn')?.addEventListener('click', () => {
        document.getElementById('quizLessonsList').style.display = 'grid';
        document.getElementById('quizArea').style.display = 'none';
        document.querySelector('.nav-btn[data-page="lessons"]').click();
    });
    
    updateAllDisplays();
    if (isPassed) createConfettiEffect();
}

function createConfettiEffect() {
    for (let i = 0; i < 30; i++) {
        const c = document.createElement('div');
        c.className = 'confetti';
        c.style.left = Math.random() * 100 + '%';
        c.style.backgroundColor = 'hsl(' + Math.random() * 360 + ', 70%, 60%)';
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 1000);
    }
}

window.renderQuizList = renderQuizList;
window.startQuiz = startQuiz;