document.addEventListener('DOMContentLoaded', () => {
  const navBtns = document.querySelectorAll('.nav-btn');
  const questionsContainer = document.getElementById('questions-container');
  const sectionTitle = document.getElementById('section-title');
  const questionCount = document.getElementById('question-count');
  const searchInput = document.getElementById('search-input');
  const filterSelect = document.getElementById('filter-select');

  let currentSectionKey = 'html';
  let currentQuestions = [];

  // Get completed questions from localStorage
  function getCompleted() {
    return JSON.parse(localStorage.getItem('completedQuestions') || '[]');
  }

  function renderQuestions() {
    const query = searchInput.value.toLowerCase();
    const filter = filterSelect.value;
    const completed = getCompleted();

    const filtered = currentQuestions.filter(q => {
      const matchesSearch = q.title.toLowerCase().includes(query) || (q.id && q.id.toLowerCase().includes(query));
      
      let matchesFilter = true;
      if (filter === 'interactive') matchesFilter = q.runnable === true;
      if (filter === 'code') matchesFilter = q.runnable !== true;
      if (filter === 'completed') matchesFilter = completed.includes(q.id);

      return matchesSearch && matchesFilter;
    });

    questionCount.innerText = filtered.length + ' Questions';
    questionsContainer.innerHTML = '';

    if (filtered.length === 0) {
      questionsContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 2rem;">No questions found matching your criteria.</div>';
      return;
    }

    filtered.forEach((q, index) => {
      const isCompleted = completed.includes(q.id);
      const card = document.createElement('div');
      card.className = `question-card animate-card ${isCompleted ? 'completed-card' : ''}`;
      card.style.animationDelay = (index * 0.05) + 's';
      card.innerHTML = `
        <div class="q-id">
          ${q.id}
          ${isCompleted ? '<span class="completed-badge">✓ Done</span>' : ''}
        </div>
        <h3>${q.title}</h3>
        <div class="card-footer">
          <span class="q-tag">${q.runnable ? 'Interactive' : 'Code Only'}</span>
          <button class="view-btn">View Solution</button>
        </div>
      `;

      card.addEventListener('click', () => {
        window.location.href = `solution.html?section=${currentSectionKey}&id=${q.id}`;
      });

      questionsContainer.appendChild(card);
    });
  }

  // Load section
  function loadSection(sectionKey) {
    currentSectionKey = sectionKey;
    currentQuestions = window.labData[sectionKey] || [];
    
    const sectionNames = {
      html: 'HTML5',
      css: 'CSS3',
      js: 'JavaScript',
      php: 'PHP',
      react: 'React'
    };
    
    sectionTitle.innerText = sectionNames[sectionKey] + ' Lab Questions';
    
    // Reset filters
    searchInput.value = '';
    filterSelect.value = 'all';

    renderQuestions();
  }

  searchInput.addEventListener('input', renderQuestions);
  filterSelect.addEventListener('change', renderQuestions);

  // Handle navigation clicks
  navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      navBtns.forEach(b => b.classList.remove('active'));
      const targetBtn = e.currentTarget;
      targetBtn.classList.add('active');
      const sectionKey = targetBtn.getAttribute('data-section');
      loadSection(sectionKey);
    });
  });

  // Load initial section (HTML)
  if (window.labData && window.labData.html) {
    loadSection('html');
  }
});
