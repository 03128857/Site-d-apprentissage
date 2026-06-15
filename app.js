let completedLessons = JSON.parse(localStorage.getItem('completed_lessons') || '[]');
let favoriteLessons = JSON.parse(localStorage.getItem('favorite_lessons') || '[]');
let currentFilter = 'all';

function isLessonCompleted(id) { return completedLessons.includes(id); }
function isFavorite(id) { return favoriteLessons.includes(id); }

function markLessonCompleted(id) {
    if (!completedLessons.includes(id)) {
        completedLessons.push(id);
        localStorage.setItem('completed_lessons', JSON.stringify(completedLessons));
        showToast('Lecon terminee !');
        updateAllDisplays();
    }
}

function toggleFavorite(id) {
    if (favoriteLessons.includes(id)) {
        favoriteLessons = favoriteLessons.filter(i => i !== id);
        showToast('Retire des favoris');
    } else {
        favoriteLessons.push(id);
        showToast('Ajoute aux favoris');
    }
    localStorage.setItem('favorite_lessons', JSON.stringify(favoriteLessons));
    updateAllDisplays();
}

function getStats() {
    const total = lessonsData.length;
    const completed = completedLessons.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    const scores = JSON.parse(localStorage.getItem('quiz_scores') || '{}');
    const values = Object.values(scores);
    const avgScore = values.length > 0 ? Math.round(values.reduce((a,b)=>a+b,0)/values.length) : 0;
    return { total, completed, percentage, avgScore, favorites: favoriteLessons.length };
}

function renderLessonCard(lesson) {
    const imgUrl = lesson.image_url || 'https://placehold.co/400x200/2A5F8A/white?text=' + encodeURIComponent(lesson.title);
    return `
        <div class="lesson-card" data-id="${lesson.id}">
            <img src="${imgUrl}" alt="${lesson.title}" loading="lazy">
            <div class="lesson-info">
                <div class="lesson-code">${lesson.code}</div>
                <div class="lesson-title">${lesson.title}</div>
                <div class="lesson-desc">${lesson.description.substring(0,80)}...</div>
                <div class="lesson-badges">
                    ${isLessonCompleted(lesson.id) ? '<span class="badge-completed">Termine</span>' : ''}
                    ${isFavorite(lesson.id) ? '<span class="badge-favorite">Favori</span>' : ''}
                    <button class="favorite-btn" data-id="${lesson.id}">❤️</button>
                </div>
            </div>
        </div>
    `;
}

function attachCardEvents() {
    document.querySelectorAll('.lesson-card').forEach(card => {
        card.removeEventListener('click', card._handler);
        card._handler = () => {
            const id = parseInt(card.dataset.id);
            const lesson = lessonsData.find(l => l.id === id);
            if (lesson) showLessonModal(lesson);
        };
        card.addEventListener('click', card._handler);
    });
    
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.removeEventListener('click', btn._favHandler);
        btn._favHandler = e => {
            e.stopPropagation();
            toggleFavorite(parseInt(btn.dataset.id));
        };
        btn.addEventListener('click', btn._favHandler);
    });
}

function showLessonModal(lesson) {
    const modal = document.getElementById('lessonModal');
    const body = document.getElementById('modalBody');
    const imgUrl = lesson.image_url || 'https://placehold.co/800x400/2A5F8A/white?text=' + encodeURIComponent(lesson.title);
    
    body.innerHTML = `
        <img src="${imgUrl}" alt="${lesson.title}">
        <h3>Description</h3>
        <p>${lesson.description}</p>
        <h3>A retenir</h3>
        <div style="line-height: 1.6;">${lesson.details.replace(/\n/g, '<br>')}</div>
        <h3>Mots importants</h3>
        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${lesson.vocabulary.split(',').map(v => `<span style="background: var(--primary-light); color: white; padding: 4px 12px; border-radius: 20px;">${v.trim()}</span>`).join('')}
        </div>
    `;
    
    document.getElementById('modalTitle').textContent = `${lesson.code} - ${lesson.title}`;
    document.getElementById('modalFavoriteBtn').textContent = isFavorite(lesson.id) ? 'Retirer' : 'Ajouter';
    document.getElementById('modalFavoriteBtn').onclick = () => { toggleFavorite(lesson.id); showLessonModal(lesson); };
    document.getElementById('modalAnimationBtn').onclick = () => { modal.classList.remove('show'); document.querySelector('.nav-btn[data-page="animations"]').click(); };
    document.getElementById('modalQuizBtn').onclick = () => { modal.classList.remove('show'); startQuiz(lesson.id); };
    
    const completeBtn = document.getElementById('modalCompleteBtn');
    if (isLessonCompleted(lesson.id)) {
        completeBtn.style.display = 'none';
    } else {
        completeBtn.style.display = 'inline-block';
        completeBtn.onclick = () => { markLessonCompleted(lesson.id); modal.classList.remove('show'); };
    }
    
    modal.classList.add('show');
    document.getElementById('closeModalBtn').onclick = () => modal.classList.remove('show');
}

function renderHomePage() {
    const stats = getStats();
    document.getElementById('statsContainer').innerHTML = `
        <div class="stat-card"><div class="stat-value">${stats.completed}/${stats.total}</div><div class="stat-label">Lecons</div></div>
        <div class="stat-card"><div class="stat-value">${stats.percentage}%</div><div class="stat-label">Progression</div></div>
        <div class="stat-card"><div class="stat-value">${stats.avgScore}%</div><div class="stat-label">Score moyen</div></div>
        <div class="stat-card"><div class="stat-value">${stats.favorites}</div><div class="stat-label">Favoris</div></div>
    `;
    document.getElementById('allLessons').innerHTML = lessonsData.slice(0, 6).map(l => renderLessonCard(l)).join('');
    attachCardEvents();
}

function renderAllLessons() {
    let filtered = [...lessonsData];
    if (currentFilter === 'completed') filtered = filtered.filter(l => isLessonCompleted(l.id));
    if (currentFilter === 'pending') filtered = filtered.filter(l => !isLessonCompleted(l.id));
    document.getElementById('allLessons').innerHTML = filtered.map(l => renderLessonCard(l)).join('');
    attachCardEvents();
}

function renderLessonsList() {
    document.getElementById('lessonsList').innerHTML = lessonsData.map(l => renderLessonCard(l)).join('');
    attachCardEvents();
}

function renderFavoritesList() {
    const favs = lessonsData.filter(l => isFavorite(l.id));
    document.getElementById('favoritesList').innerHTML = favs.length ? favs.map(l => renderLessonCard(l)).join('') : '<div style="text-align: center; padding: 60px;">Aucun favori</div>';
    attachCardEvents();
}

function renderVideosList() {
    document.getElementById('videosList').innerHTML = lessonsData.map(lesson => `
        <div class="video-card">
            <div class="video-container"><iframe src="${lesson.video_url}" frameborder="0" allowfullscreen></iframe></div>
            <div class="video-info"><div class="lesson-code">${lesson.code}</div><div class="video-title">${lesson.title}</div></div>
        </div>
    `).join('');
}

function renderProgressPage() {
    const stats = getStats();
    const scores = JSON.parse(localStorage.getItem('quiz_scores') || '{}');
    const dashoffset = 565 - (565 * stats.percentage / 100);
    
    document.getElementById('progressContainer').innerHTML = `
        <div class="progress-main-card">
            <div class="progress-circle-container">
                <svg class="progress-circle-svg" viewBox="0 0 200 200">
                    <circle class="progress-circle-bg" cx="100" cy="100" r="90"></circle>
                    <circle class="progress-circle-fill" cx="100" cy="100" r="90" style="stroke-dashoffset: ${dashoffset};"></circle>
                </svg>
                <div class="progress-circle-text">${stats.percentage}%</div>
            </div>
            <div class="progress-stats">
                <div class="progress-stat"><div class="progress-stat-value">${stats.completed}/${stats.total}</div><div class="progress-stat-label">Lecons</div></div>
                <div class="progress-stat"><div class="progress-stat-value">${stats.avgScore}%</div><div class="progress-stat-label">Score moyen</div></div>
                <div class="progress-stat"><div class="progress-stat-value">${stats.favorites}</div><div class="progress-stat-label">Favoris</div></div>
            </div>
        </div>
        <div style="display: flex; flex-direction: column; gap: 12px;">
            ${lessonsData.map(l => `
                <div class="progress-lesson-item" data-id="${l.id}" style="background: var(--bg-card); border-radius: 16px; padding: 16px; display: flex; align-items: center; gap: 16px; cursor: pointer;">
                    <div style="font-size: 24px;">${isLessonCompleted(l.id) ? '✅' : '⏳'}</div>
                    <div style="flex: 1;"><strong>${l.code}</strong> - ${l.title}</div>
                    ${scores[l.id] ? `<div style="color: var(--primary); font-weight: 600;">${scores[l.id]}%</div>` : ''}
                </div>
            `).join('')}
        </div>
    `;
    
    document.querySelectorAll('.progress-lesson-item').forEach(item => {
        item.addEventListener('click', () => {
            const id = parseInt(item.dataset.id);
            const lesson = lessonsData.find(l => l.id === id);
            if (lesson) showLessonModal(lesson);
        });
    });
}

function renderCertificatePage() {
    const stats = getStats();
    document.getElementById('certificateContainer').innerHTML = `
        <div style="background: var(--bg-card); border-radius: 24px; padding: 40px; text-align: center; border: 3px solid var(--secondary);">
            <div style="font-size: 64px;">🎓</div>
            <h2 style="color: var(--primary);">CERTIFICAT DE REUSSITE</h2>
            <p>Programme TIC 7eme - RDC</p>
            <p>Decerne a <strong>Eleve</strong></p>
            <p>Pour ${stats.completed}/${stats.total} lecons avec ${stats.avgScore}%</p>
            <div style="margin: 20px 0;">Le ${new Date().toLocaleDateString('fr-FR')}</div>
            <button id="printCertBtn" class="btn-primary">Imprimer</button>
        </div>
    `;
    document.getElementById('printCertBtn')?.addEventListener('click', () => window.print());
}

function updateDropdowns() {
    const docsList = document.getElementById('docsList');
    if (docsList) docsList.innerHTML = documentsData.map(d => `<a href="${d.file_path}" target="_blank">📄 ${d.title}</a>`).join('');
    const booksList = document.getElementById('booksList');
    if (booksList) booksList.innerHTML = booksData.map(b => `<a href="${b.pdf_path}" target="_blank">📖 ${b.title}</a>`).join('');
}

function updateAllDisplays() {
    renderHomePage();
    renderAllLessons();
    renderLessonsList();
    renderFavoritesList();
    renderVideosList();
    if (typeof renderQuizList === 'function') renderQuizList();
    renderProgressPage();
    renderCertificatePage();
    updateDropdowns();
    attachCardEvents();
    if (typeof renderAnimationsGrid === 'function') renderAnimationsGrid();
}

function initNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = btn.dataset.page;
            if (!page) return;
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.getElementById(`${page}Page`).classList.add('active');
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById('sidebar')?.classList.remove('open');
            if (page === 'videos') renderVideosList();
            if (page === 'quiz' && typeof renderQuizList === 'function') renderQuizList();
            if (page === 'favorites') renderFavoritesList();
            if (page === 'progress') renderProgressPage();
            if (page === 'certificate') renderCertificatePage();
            if (page === 'lessons') renderLessonsList();
            if (page === 'animations' && typeof renderAnimationsGrid === 'function') renderAnimationsGrid();
        });
    });
    
    document.getElementById('menuToggle')?.addEventListener('click', () => document.getElementById('sidebar')?.classList.add('open'));
    document.getElementById('closeSidebarBtn')?.addEventListener('click', () => document.getElementById('sidebar')?.classList.remove('open'));
    document.getElementById('viewAllLessonsBtn')?.addEventListener('click', () => document.querySelector('.nav-btn[data-page="lessons"]').click());
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderAllLessons();
        });
    });
}

function initTheme() {
    const themeBtn = document.getElementById('themeToggle');
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark');
        themeBtn.textContent = '☀️';
    }
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeBtn.textContent = isDark ? '☀️' : '🌙';
    });
}

function initDropdowns() {
    document.getElementById('docsDropdown')?.addEventListener('click', () => document.getElementById('docsList').classList.toggle('show'));
    document.getElementById('booksDropdown')?.addEventListener('click', () => document.getElementById('booksList').classList.toggle('show'));
}

function initSearch() {
    document.getElementById('searchInput')?.addEventListener('input', e => {
        const q = e.target.value.toLowerCase();
        const filtered = lessonsData.filter(l => l.title.toLowerCase().includes(q) || l.code.toLowerCase().includes(q));
        document.getElementById('lessonsList').innerHTML = filtered.map(l => renderLessonCard(l)).join('');
        attachCardEvents();
    });
}

function showToast(msg) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

async function init() {
    await loadLessons();
    await loadQuizQuestions();
    updateAllDisplays();
    initNavigation();
    initTheme();
    initDropdowns();
    initSearch();
    console.log('Application prete - TIC 7eme RDC');
    showToast('Bienvenue !');
}

init();