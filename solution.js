document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const sectionKey = urlParams.get('section');
  const qId = urlParams.get('id');

  if (!sectionKey || !qId || !window.labData || !window.labData[sectionKey]) {
    document.getElementById('q-text').innerText = "Question not found.";
    return;
  }

  const question = window.labData[sectionKey].find(q => q.id === qId);
  if (!question) {
    document.getElementById('q-text').innerText = "Question not found.";
    return;
  }

  // Set Question Text
  document.getElementById('q-text').innerText = question.question;

  // Set Code
  const codeBlock = document.getElementById('code-block');
  codeBlock.textContent = question.code;
  
  // Set Language for Prism
  let lang = 'language-html';
  if (sectionKey === 'php') lang = 'language-php';
  if (sectionKey === 'react' || sectionKey === 'js') lang = 'language-javascript';
  if (sectionKey === 'css') lang = 'language-css';
  if (question.code.includes('<html')) lang = 'language-html'; // Override if full HTML
  
  codeBlock.className = lang;
  if (window.Prism) {
    Prism.highlightElement(codeBlock);
  }

  // Handle Output Frame
  const outputContainer = document.getElementById('output-container');
  const runBtn = document.getElementById('run-btn');

  if (question.runnable) {
    runBtn.style.display = 'block';
    
    // Initial placeholder
    outputContainer.innerHTML = `
      <div class="not-runnable">
        <i>🚀</i>
        <h3>Ready to Run</h3>
        <p>Click the "Run Code" button above to execute this code.</p>
      </div>
    `;

    runBtn.addEventListener('click', () => {
      outputContainer.innerHTML = ''; // clear placeholder
      const iframe = document.createElement('iframe');
      iframe.className = 'output-frame';
      // Use srcdoc for safer and more reliable execution
      iframe.srcdoc = question.code;
      outputContainer.appendChild(iframe);
      
      runBtn.innerText = 'Running...';
      setTimeout(() => runBtn.innerText = 'Run Code', 1000);
    });
  } else {
    // Show placeholder for non-runnable (PHP/React)
    const icon = sectionKey === 'php' ? '🐘' : '⚛️';
    const type = sectionKey === 'php' ? 'PHP Server-Side Code' : 'React Component';
    outputContainer.innerHTML = `
      <div class="not-runnable">
        <i>${icon}</i>
        <h3>${type}</h3>
        <p>This code requires a build step or a server environment to run. Please copy the code and run it in your local environment.</p>
      </div>
    `;
  }

  // Copy Button
  document.getElementById('copy-btn').addEventListener('click', (e) => {
    navigator.clipboard.writeText(question.code).then(() => {
      e.target.innerText = "Copied!";
      setTimeout(() => e.target.innerText = "Copy Code", 2000);
    });
  });

  // Mark Completed Button
  const markBtn = document.getElementById('mark-completed-btn');
  const markBtnText = markBtn.querySelector('span');
  
  let completed = JSON.parse(localStorage.getItem('completedQuestions') || '[]');
  let isCompleted = completed.includes(qId);
  
  function updateBtnState() {
    if (isCompleted) {
      markBtn.style.background = 'rgba(16, 185, 129, 0.4)';
      markBtnText.innerText = 'Completed';
    } else {
      markBtn.style.background = 'rgba(16, 185, 129, 0.1)';
      markBtnText.innerText = 'Mark as Completed';
    }
  }
  
  updateBtnState();
  
  markBtn.addEventListener('click', () => {
    isCompleted = !isCompleted;
    if (isCompleted) {
      if (!completed.includes(qId)) completed.push(qId);
    } else {
      completed = completed.filter(id => id !== qId);
    }
    localStorage.setItem('completedQuestions', JSON.stringify(completed));
    updateBtnState();
  });
});
