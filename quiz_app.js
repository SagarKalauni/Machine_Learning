class MLQuizEngine {
  constructor(quizType) {
    this.quizType = quizType; // 'theory' or 'code'
    this.user = null;
    this.questions = [];
    this.selectedChapter = "Machine Learning Basic";
    this.selectedDifficulty = "All";
    this.quizMode = "practice"; // 'practice' (100 Q, 10/page) or 'exam' (25 High-Yield Q)

    this.pageSize = 10;
    this.currentPage = 1;

    this.sessionData = {
      answers: {},
      timer: 0,
      fisherGain: 0
    };

    this.timerInterval = null;
    this.charts = {};
    this.isSubmitted = false;
    this.showAllTests = false;
    this.audioCtx = null;
    this.lastCompletedSession = null;

    this.QUESTION_UNLOCK_KEY = 'ml_unlocked_questions';
    this.QUESTION_PASSCODE = 'ML26';

    this.checkExistingUser();
    this.init();
  }

  isQuestionsUnlocked() {
    return localStorage.getItem(this.QUESTION_UNLOCK_KEY) === 'true';
  }

  // Safely escape HTML and format inline `code` & fenced ```code``` blocks
  formatContent(text) {
    if (text === undefined || text === null) return '';
    let s = String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    s = s.replace(/```(?:\w+)?\n([\s\S]*?)```/g, (_, code) => {
      return `<pre class="code-block"><code>${code.trim()}</code></pre>`;
    });

    s = s.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    s = s.replace(/\n/g, '<br>');
    return s;
  }

  // Web Audio feedback
  playTone(freq, type, duration) {
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.04, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.00001, this.audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + duration);
    } catch (e) {}
  }

  playClick() { this.playTone(600, 'sine', 0.08); }
  playSuccess() { this.playTone(880, 'sine', 0.15); setTimeout(() => this.playTone(1320, 'sine', 0.2), 100); }
  playError() { this.playTone(220, 'sawtooth', 0.25); }

  checkExistingUser() {
    const lastUser = localStorage.getItem('ml_current_user');
    const unlocked = this.isQuestionsUnlocked();

    if (lastUser) {
      this.user = JSON.parse(lastUser);
      setTimeout(() => {
        const nameInput = document.getElementById('user-name');
        const phoneInput = document.getElementById('user-phone');
        if (nameInput && !nameInput.value) nameInput.value = this.user.name || '';
        if (phoneInput && !phoneInput.value) phoneInput.value = this.user.phone || '';

        if (unlocked) {
          this.enterMainInterface();
        }
      }, 60);
    } else if (unlocked) {
      // Hide passcode field if already unlocked on another quiz page
      setTimeout(() => {
        const passGroup = document.getElementById('passcode-group');
        if (passGroup) {
          const hint = document.getElementById('passcode-unlocked-note');
          if (hint) hint.style.display = 'block';
        }
      }, 60);
    }
  }

  enterMainInterface() {
    document.getElementById('header-user').textContent = this.user.name;
    document.getElementById('header-id').textContent = `Student ID: ${this.user.phone}`;
    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('main-interface').style.display = 'block';

    const lockPill = document.getElementById('nav-question-status');
    if (lockPill) {
      lockPill.textContent = 'Questions Unlocked ✓';
      lockPill.classList.add('unlocked-pill');
    }

    // Sync initial chapter dropdown selection
    const chSel = document.getElementById('chapter-selector');
    if (chSel) this.selectedChapter = chSel.value;

    this.updateAttemptCounter();
    this.startSession();
  }

  init() {
    const btnInit = document.getElementById('btn-init');
    if (btnInit) btnInit.onclick = () => this.initializeUser();

    const passInput = document.getElementById('question-passcode');
    if (passInput) {
      passInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') this.initializeUser();
      });
    }

    document.getElementById('submit-all-btn').onclick = () => this.confirmSubmission();
    document.getElementById('analysis-trigger').onclick = () => this.toggleModal(true);

    const dlPdfBtn = document.getElementById('download-pdf-btn');
    if (dlPdfBtn) dlPdfBtn.onclick = () => this.downloadWorkPdf(dlPdfBtn);
    const modalDlPdfBtn = document.getElementById('modal-download-pdf-btn');
    if (modalDlPdfBtn) modalDlPdfBtn.onclick = () => this.downloadWorkPdf(modalDlPdfBtn);
    document.getElementById('toggle-all-tests').onclick = () => {
      this.showAllTests = !this.showAllTests;
      document.getElementById('toggle-all-tests').textContent = this.showAllTests ? "Show Last 12" : "Show All";
      this.renderArchive(this.getHistory());
    };
    document.querySelector('.modal-close-btn').onclick = () => this.toggleModal(false);

    document.querySelectorAll('.tab-trigger').forEach(btn => {
      btn.onclick = (e) => this.switchTab(e.target.dataset.tab);
    });

    const chapterSelector = document.getElementById('chapter-selector');
    if (chapterSelector) {
      chapterSelector.onchange = (e) => {
        this.selectedChapter = e.target.value;
        this.playClick();
        this.startSession();
      };
    }

    const modeSelector = document.getElementById('mode-selector');
    if (modeSelector) {
      modeSelector.onchange = (e) => {
        this.setMode(e.target.value);
      };
    }

    const diffSelector = document.getElementById('difficulty-selector');
    if (diffSelector) {
      diffSelector.onchange = (e) => {
        this.selectedDifficulty = e.target.value;
        this.playClick();
        this.startSession();
      };
    }

    // Mode pill buttons (Practice 100 Q vs Mock Exam 25 Q)
    const btnPractice = document.getElementById('mode-btn-practice');
    const btnExam = document.getElementById('mode-btn-exam');
    if (btnPractice) btnPractice.onclick = () => this.setMode('practice');
    if (btnExam) btnExam.onclick = () => this.setMode('exam');
  }

  setMode(mode) {
    this.quizMode = mode;
    const modeSel = document.getElementById('mode-selector');
    if (modeSel) modeSel.value = mode;

    const btnPractice = document.getElementById('mode-btn-practice');
    const btnExam = document.getElementById('mode-btn-exam');
    if (btnPractice) btnPractice.classList.toggle('active', mode === 'practice');
    if (btnExam) btnExam.classList.toggle('active', mode === 'exam');

    const diffWrap = document.getElementById('difficulty-filter-wrap');
    if (diffWrap) diffWrap.style.opacity = mode === 'exam' ? '0.5' : '1';
    const diffSel = document.getElementById('difficulty-selector');
    if (diffSel) diffSel.disabled = mode === 'exam';

    this.playClick();
    this.startSession();
  }

  initializeUser() {
    const name = document.getElementById('user-name').value.trim();
    const phone = document.getElementById('user-phone').value.trim();
    const passEl = document.getElementById('question-passcode');
    const errEl = document.getElementById('auth-error');

    if (errEl) errEl.textContent = '';

    if (!name || !phone) {
      if (errEl) errEl.textContent = "Please enter your full name and Student ID / Phone.";
      this.playError();
      return;
    }

    if (!this.isQuestionsUnlocked()) {
      const code = passEl ? passEl.value.trim().toUpperCase() : '';
      if (code !== this.QUESTION_PASSCODE) {
        if (errEl) errEl.textContent = "Invalid Question Access Passcode. Please contact your instructor for the course passcode.";
        this.playError();
        return;
      }
      localStorage.setItem(this.QUESTION_UNLOCK_KEY, 'true');
    }

    this.user = {
      name,
      phone,
      id: 'MLX-' + Math.random().toString(36).substr(2, 6).toUpperCase()
    };

    localStorage.setItem('ml_current_user', JSON.stringify(this.user));
    this.playSuccess();
    this.enterMainInterface();
  }

  getHistoryKey() {
    return `ml_${this.quizType}_history_${this.user.phone}`;
  }

  getHistory() {
    return JSON.parse(localStorage.getItem(this.getHistoryKey()) || '[]');
  }

  updateAttemptCounter() {
    const history = this.getHistory();
    document.getElementById('exam-counter').textContent = ` Attempt No: ${history.length + 1}`;
  }

  startSession() {
    if (!this.isQuestionsUnlocked()) return;

    if (this.quizMode === 'exam') {
      // Exact 25 High-Yield Mock Exam Questions for this section
      this.questions = window.MLQuestionBank.generateMockExam(this.quizType, this.selectedChapter);
    } else {
      // Exact 100 Practice Questions for this section (10 per page across 10 pages)
      this.questions = window.MLQuestionBank.generatePracticeSet(this.quizType, this.selectedChapter, {
        difficulty: this.selectedDifficulty
      });
    }

    this.currentPage = 1;
    this.sessionData = {
      answers: {},
      timer: 0,
      fisherGain: 0
    };
    this.isSubmitted = false;

    const submitBtn = document.getElementById('submit-all-btn');
    submitBtn.textContent = this.quizMode === 'exam' ? "Submit Mock Exam (25 Q)" : "Finish & View Analytics";
    submitBtn.disabled = false;
    submitBtn.onclick = () => this.confirmSubmission();

    const modeBadge = document.getElementById('session-mode-label');
    if (modeBadge) {
      modeBadge.textContent = this.quizMode === 'exam'
        ? `HIGH-YIELD MOCK EXAM (25 Q)`
        : `PRACTICE SESSION (100 Q · 10/PAGE)`;
    }

    this.renderQuiz();
    this.updateTelemetry();

    if (this.quizMode === "exam") {
      document.getElementById('timer-card').style.display = 'block';
      this.startTimer();
    } else {
      document.getElementById('timer-card').style.display = 'none';
      if (this.timerInterval) clearInterval(this.timerInterval);
    }
  }

  getTotalPages() {
    return Math.max(1, Math.ceil(this.questions.length / this.pageSize));
  }

  goToPage(pageNum) {
    const totalPages = this.getTotalPages();
    const clamped = Math.max(1, Math.min(totalPages, pageNum));
    if (clamped === this.currentPage) return;
    this.currentPage = clamped;
    this.playClick();
    this.renderQuiz();
    this.updateTelemetry();
    const topEl = document.getElementById('quiz-container');
    if (topEl) topEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  nextPage() {
    this.goToPage(this.currentPage + 1);
  }

  prevPage() {
    this.goToPage(this.currentPage - 1);
  }

  startTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    const limit = 35 * 60; // 35 minutes for 25-question Mock Exam

    const timerEl = document.getElementById('timer-display');
    if (timerEl) timerEl.textContent = '35:00';

    this.timerInterval = setInterval(() => {
      this.sessionData.timer++;
      const remaining = limit - this.sessionData.timer;

      if (remaining <= 0) {
        this.sessionData.timer = limit;
        document.getElementById('timer-display').textContent = "00:00 - SUBMITTING...";
        this.playError();
        this.finishSession();
        return;
      }

      const m = Math.floor(remaining / 60).toString().padStart(2, '0');
      const s = (remaining % 60).toString().padStart(2, '0');
      document.getElementById('timer-display').textContent = `${m}:${s}`;
      document.getElementById('timer-display').style.color =
        remaining < 180 ? 'var(--accent-pink)' : 'var(--accent-teal)';
    }, 1000);
  }

  buildQuestionCardHtml(q, globalIdx) {
    const isSelected = (optIdx) => this.sessionData.answers[globalIdx] === optIdx;
    const isCorrect = (optIdx) => q.correctIndex === optIdx;

    let questionHtml = `
      <div class="question-box" id="qbox_${globalIdx}">
        <div style="display:flex; justify-content:space-between; margin-bottom:1rem; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span class="badge badge-purple">${this.formatContent(q.chapter)}</span>
            ${this.quizMode === 'exam' ? '<span class="badge badge-gold">HIGH-YIELD EXAM</span>' : ''}
          </div>
          <span class="badge ${q.difficulty === 'Easy' ? 'badge-success' : q.difficulty === 'Medium' ? 'badge-teal' : 'badge-danger'}">${q.difficulty}</span>
        </div>
        <div class="question-text"><strong>Q${globalIdx + 1}.</strong> ${this.formatContent(q.text)}</div>
        <div class="options-group">
    `;

    q.options.forEach((opt, optIdx) => {
      let labelClass = 'option-label';
      let disabledAttr = this.isSubmitted ? 'disabled' : '';
      let checkedAttr = isSelected(optIdx) ? 'checked' : '';

      if (isSelected(optIdx)) labelClass += ' selected';

      if (this.isSubmitted || (this.quizMode === 'practice' && this.sessionData.answers[globalIdx] !== undefined)) {
        if (isCorrect(optIdx)) {
          labelClass += ' correct';
        } else if (isSelected(optIdx)) {
          labelClass += ' wrong';
        }
      }

      questionHtml += `
        <label class="${labelClass}" id="label_${globalIdx}_${optIdx}">
          <input type="radio" name="q${globalIdx}" value="${optIdx}" ${checkedAttr} ${disabledAttr}
            onclick="window.quiz.selectOption(${globalIdx}, ${optIdx})">
          <span><strong>${String.fromCharCode(65 + optIdx)} )</strong> ${this.formatContent(opt)}</span>
        </label>
      `;
    });

    questionHtml += `</div>`;

    const hasAnsweredPractice = (this.quizMode === 'practice' && this.sessionData.answers[globalIdx] !== undefined);
    if (this.isSubmitted || hasAnsweredPractice) {
      questionHtml += `
        <div class="explanation-box" id="exp_${globalIdx}">
          <h4 style="color:var(--accent-teal); margin-bottom:0.5rem; font-size:0.85rem; font-family:var(--font-display);">Lecture Verification Explanation</h4>
          <div style="font-size:0.9rem; color:var(--text-main);">${this.formatContent(q.explanation)}</div>
        </div>
      `;
    }

    questionHtml += `</div>`;
    return questionHtml;
  }

  buildPaginationBarHtml(position) {
    const total = this.questions.length;
    const totalPages = this.getTotalPages();
    const startIdx = (this.currentPage - 1) * this.pageSize;
    const endIdx = Math.min(total, startIdx + this.pageSize);

    let pillsHtml = '';
    for (let p = 1; p <= totalPages; p++) {
      const pStart = (p - 1) * this.pageSize;
      const pEnd = Math.min(total, pStart + this.pageSize);
      let answeredOnPage = 0;
      for (let k = pStart; k < pEnd; k++) {
        if (this.sessionData.answers[k] !== undefined) answeredOnPage++;
      }
      const isComplete = answeredOnPage === (pEnd - pStart);
      const isActive = p === this.currentPage;
      pillsHtml += `
        <button type="button"
          class="page-pill ${isActive ? 'active' : ''} ${isComplete ? 'completed' : ''}"
          onclick="window.quiz.goToPage(${p})"
          title="Page ${p}: Q${pStart + 1}–Q${pEnd} (${answeredOnPage}/${pEnd - pStart} answered)">
          ${p}
        </button>
      `;
    }

    return `
      <div class="pagination-bar glass-panel" data-pos="${position}">
        <div class="pagination-meta">
          <span class="badge ${this.quizMode === 'exam' ? 'badge-gold' : 'badge-teal'}">
            PAGE ${this.currentPage} OF ${totalPages}
          </span>
          <span style="font-size:0.88rem; color:var(--text-muted);">
            Showing <strong style="color:#fff;">Q${startIdx + 1}–Q${endIdx}</strong> of <strong style="color:#fff;">${total}</strong>
          </span>
        </div>
        <div class="pagination-controls">
          <button type="button" class="btn-cyber-outline page-nav-btn"
            onclick="window.quiz.prevPage()" ${this.currentPage <= 1 ? 'disabled' : ''}>
            ← Previous
          </button>
          <div class="page-pills-row">${pillsHtml}</div>
          <button type="button" class="btn-cyber page-nav-btn"
            onclick="window.quiz.nextPage()" ${this.currentPage >= totalPages ? 'disabled' : ''}>
            Next Page →
          </button>
        </div>
      </div>
    `;
  }

  renderSingleQuestion(globalIdx) {
    const existing = document.getElementById(`qbox_${globalIdx}`);
    const q = this.questions[globalIdx];
    if (!existing || !q) return;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = this.buildQuestionCardHtml(q, globalIdx);
    existing.replaceWith(wrapper.firstElementChild);

    // Update page completion badges without resetting scroll
    document.querySelectorAll('.pagination-bar').forEach(bar => {
      const pos = bar.dataset.pos;
      const tmp = document.createElement('div');
      tmp.innerHTML = this.buildPaginationBarHtml(pos);
      bar.replaceWith(tmp.firstElementChild);
    });
  }

  renderQuiz() {
    const container = document.getElementById('quiz-container');
    if (this.questions.length === 0) {
      container.innerHTML = `<div class="glass-panel" style="padding:2rem; text-align:center; color:var(--text-muted);">No questions matched this filter. Switch difficulty back to "All Difficulties".</div>`;
      return;
    }

    const startIdx = (this.currentPage - 1) * this.pageSize;
    const endIdx = Math.min(this.questions.length, startIdx + this.pageSize);
    const pageQuestions = this.questions.slice(startIdx, endIdx);

    const cardsHtml = pageQuestions.map((q, offset) => this.buildQuestionCardHtml(q, startIdx + offset)).join('');
    const topBar = this.buildPaginationBarHtml('top');
    const bottomBar = this.buildPaginationBarHtml('bottom');

    container.innerHTML = `${topBar}<div id="quiz-questions-list">${cardsHtml}</div>${bottomBar}`;
  }

  selectOption(globalIdx, optIdx) {
    if (this.isSubmitted) return;

    this.sessionData.answers[globalIdx] = optIdx;
    this.updateTelemetry();

    if (this.quizMode === 'practice') {
      this.renderSingleQuestion(globalIdx);
      const q = this.questions[globalIdx];
      if (optIdx === q.correctIndex) this.playSuccess();
      else this.playError();
    } else {
      const qBox = document.getElementById(`qbox_${globalIdx}`);
      if (qBox) {
        qBox.querySelectorAll('.option-label').forEach((lbl, idx) => {
          lbl.classList.toggle('selected', idx === optIdx);
        });
      }
      this.playClick();
      const nextCard = document.getElementById(`qbox_${globalIdx + 1}`);
      if (nextCard) {
        nextCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  updateTelemetry() {
    const total = this.questions.length;
    const attempted = Object.keys(this.sessionData.answers).length;
    const remaining = total - attempted;

    document.getElementById('tele-attempted').textContent = `${attempted} / ${total}`;
    document.getElementById('tele-remaining').textContent = remaining;

    const pageStat = document.getElementById('tele-page');
    if (pageStat) pageStat.textContent = `${this.currentPage} / ${this.getTotalPages()}`;

    let gain = 0;
    let correctCount = 0;
    let wrongCount = 0;
    Object.entries(this.sessionData.answers).forEach(([idx, ans]) => {
      const q = this.questions[idx];
      if (!q) return;
      if (ans === q.correctIndex) {
        correctCount++;
        gain += (typeof q.weight === 'number' && !Number.isNaN(q.weight)) ? q.weight : 1.5;
      } else {
        wrongCount++;
      }
    });

    const pointsEl = document.getElementById('tele-points');
    if (pointsEl) {
      if (this.quizMode === 'exam' && !this.isSubmitted) {
        pointsEl.textContent = 'Submit to Grade';
        pointsEl.style.color = 'var(--accent-gold)';
      } else {
        const neg = this.quizMode === 'exam' ? wrongCount * 0.25 : 0;
        const pts = Math.max(0, correctCount - neg);
        const ptsLabel = Number.isInteger(pts) ? pts : pts.toFixed(2);
        pointsEl.textContent = `${ptsLabel} / ${total} pts`;
        pointsEl.style.color = 'var(--success)';
      }
    }

    this.sessionData.fisherGain = gain;

    const maxPossibleWeight = this.questions.reduce(
      (sum, q) => sum + ((typeof q.weight === 'number' && !Number.isNaN(q.weight)) ? q.weight : 1.5),
      0
    );
    const gainPct = maxPossibleWeight > 0 ? (gain / maxPossibleWeight) * 100 : 0;

    document.getElementById('fisher-value').textContent = gain.toFixed(2);
    document.getElementById('fisher-progress').style.width = `${gainPct}%`;
  }

  confirmSubmission() {
    const total = this.questions.length;
    const attempted = Object.keys(this.sessionData.answers).length;

    if (attempted < total) {
      if (!confirm(`You have answered ${attempted} out of ${total} questions. Submit and view your analytics report?`)) {
        return;
      }
    } else {
      if (!confirm("Submit your completed session and calculate performance analytics?")) {
        return;
      }
    }
    this.finishSession();
  }

  finishSession() {
    this.isSubmitted = true;
    if (this.timerInterval) clearInterval(this.timerInterval);

    this.playSuccess();

    const metrics = this.calculateMetrics();
    this.saveResults(metrics);
    this.lastCompletedSession = {
      user: { ...this.user },
      chapter: this.selectedChapter,
      quizType: this.quizType,
      quizMode: this.quizMode,
      questions: [...this.questions],
      answers: { ...this.sessionData.answers },
      duration: this.sessionData.timer
    };
    this.renderQuiz();
    this.updateTelemetry();

    const submitBtn = document.getElementById('submit-all-btn');
    submitBtn.textContent = "Start New Attempt";
    submitBtn.disabled = false;
    submitBtn.onclick = () => this.resetSession();

    this.toggleModal(true);
  }

  downloadWorkPdf(triggerBtn) {
    if (!window.MLPdfReport) {
      alert("PDF export module is still loading. Please refresh and try again.");
      return;
    }

    const currentAttempted = Object.keys(this.sessionData.answers).length;
    let exportPayload = null;

    if (currentAttempted > 0) {
      if (this.quizMode === 'exam' && !this.isSubmitted) {
        if (!confirm("Submit your Mock Exam first to calculate your final points and download your graded PDF report?")) {
          return;
        }
        this.finishSession();
      }
      exportPayload = {
        user: this.user,
        chapter: this.selectedChapter,
        quizType: this.quizType,
        quizMode: this.quizMode,
        questions: this.questions,
        answers: this.sessionData.answers,
        duration: this.sessionData.timer
      };
    } else if (this.lastCompletedSession && Object.keys(this.lastCompletedSession.answers).length > 0) {
      exportPayload = this.lastCompletedSession;
    } else {
      this.playError();
      alert("Please answer at least one question in this section before downloading your PDF work report.");
      return;
    }

    const result = window.MLPdfReport.downloadSessionPdf(exportPayload);
    if (result && result.ok) {
      this.playSuccess();
      if (triggerBtn) {
        const origText = triggerBtn.dataset.origText || triggerBtn.textContent;
        triggerBtn.dataset.origText = origText;
        triggerBtn.textContent = "✓ PDF Downloaded!";
        setTimeout(() => {
          triggerBtn.textContent = origText;
        }, 2200);
      }
    }
  }

  resetSession() {
    if (confirm("Start a fresh attempt for this section?")) {
      this.updateAttemptCounter();
      this.startSession();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  calculateMetrics() {
    const total = this.questions.length;
    let correct = 0, wrong = 0, skipped = 0;

    const topicStats = {};
    const diffStats = { Easy: { t: 0, c: 0 }, Medium: { t: 0, c: 0 }, Hard: { t: 0, c: 0 } };

    this.questions.forEach((q, i) => {
      const ans = this.sessionData.answers[i];
      if (!topicStats[q.chapter]) topicStats[q.chapter] = { t: 0, c: 0 };
      topicStats[q.chapter].t++;
      if (diffStats[q.difficulty]) diffStats[q.difficulty].t++;

      if (ans === undefined) skipped++;
      else if (ans === q.correctIndex) {
        correct++;
        topicStats[q.chapter].c++;
        if (diffStats[q.difficulty]) diffStats[q.difficulty].c++;
      } else wrong++;
    });

    const negative = this.quizMode === 'exam' ? wrong * 0.25 : 0;
    const finalScore = Math.max(0, correct - negative);
    const scorePct = total > 0 ? (finalScore / total) * 100 : 0;
    const p = total > 0 ? correct / total : 0;
    const entropy = (p > 0 && p < 1) ? -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p)) : 0;
    const stability = total > 0 ? (1 - entropy) * (correct / total) * 100 : 0;

    return {
      timestamp: new Date().toISOString(),
      mode: this.quizMode,
      chapter: this.selectedChapter,
      total,
      correct,
      wrong,
      skipped,
      score: parseFloat(finalScore.toFixed(2)),
      negative: parseFloat(negative.toFixed(2)),
      scorePct: parseFloat(scorePct.toFixed(1)),
      entropy: parseFloat(entropy.toFixed(2)),
      stability: parseFloat(stability.toFixed(1)),
      fisherDistance: parseFloat(this.sessionData.fisherGain.toFixed(2)),
      topicStats,
      diffStats,
      duration: this.sessionData.timer
    };
  }

  saveResults(metrics) {
    const history = this.getHistory();
    history.push(metrics);
    localStorage.setItem(this.getHistoryKey(), JSON.stringify(history));
  }

  toggleModal(show) {
    const modal = document.getElementById('analytics-modal');
    if (show) {
      modal.classList.add('active');
      this.renderDashboard();
    } else {
      modal.classList.remove('active');
    }
  }

  switchTab(tabId) {
    document.querySelectorAll('.tab-trigger').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    document.querySelectorAll('.tab-content').forEach(pane => {
      pane.classList.toggle('active', pane.id === tabId);
    });
    this.playClick();
  }

  renderDashboard() {
    const history = this.getHistory();
    if (history.length === 0) return;
    const lastAttempt = history[history.length - 1];

    document.getElementById('ana-correct').textContent = lastAttempt.correct;
    document.getElementById('ana-attempted').textContent = lastAttempt.total - lastAttempt.skipped;
    document.getElementById('ana-entropy').textContent = lastAttempt.entropy;
    document.getElementById('ana-stability').textContent = lastAttempt.stability + '%';
    document.getElementById('ana-score').textContent = lastAttempt.score.toFixed(1) + '/' + lastAttempt.total;

    this.renderCharts(lastAttempt, history);
    this.renderRecommendations(lastAttempt);
    this.renderTopology(lastAttempt);
    this.renderArchive(history);
  }

  renderCharts(last, history) {
    const ctxRadar = document.getElementById('chart-radar-mastery').getContext('2d');
    if (this.charts.radar) this.charts.radar.destroy();

    const topicLabels = Object.keys(last.topicStats);
    const topicData = Object.values(last.topicStats).map(s => s.t > 0 ? (s.c / s.t) * 100 : 0);

    this.charts.radar = new Chart(ctxRadar, {
      type: 'radar',
      data: {
        labels: topicLabels,
        datasets: [{
          label: 'Concept Mastery (%)',
          data: topicData,
          borderColor: '#8b5cf6',
          backgroundColor: 'rgba(139, 92, 246, 0.2)',
          pointBackgroundColor: '#00ffcc',
          pointBorderColor: '#fff',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            grid: { color: 'rgba(255, 255, 255, 0.08)' },
            angleLines: { color: 'rgba(255, 255, 255, 0.08)' },
            pointLabels: { color: '#94a3b8', font: { size: 10 } },
            ticks: { display: false, max: 100, min: 0 }
          }
        },
        plugins: { legend: { display: false } }
      }
    });

    const ctxLine = document.getElementById('chart-trajectory').getContext('2d');
    if (this.charts.line) this.charts.line.destroy();

    const lineLabels = history.slice(-10).map((_, i) => `Epoch ${i + 1}`);
    const scoreHistory = history.slice(-10).map(h => h.scorePct);
    const fisherHistory = history.slice(-10).map(h => h.fisherDistance || 0);

    this.charts.line = new Chart(ctxLine, {
      type: 'line',
      data: {
        labels: lineLabels,
        datasets: [
          {
            label: 'Accuracy (%)',
            data: scoreHistory,
            borderColor: '#00ffcc',
            backgroundColor: 'rgba(0, 255, 204, 0.05)',
            fill: true,
            tension: 0.3,
            borderWidth: 2
          },
          {
            label: 'Fisher Information Gain',
            data: fisherHistory,
            borderColor: '#8b5cf6',
            borderDash: [5, 5],
            fill: false,
            tension: 0.3,
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } },
          x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
        },
        plugins: { legend: { labels: { color: '#94a3b8' } } }
      }
    });

    const ctxForecast = document.getElementById('chart-forecast').getContext('2d');
    if (this.charts.forecast) this.charts.forecast.destroy();

    let slope = 0;
    let forecastVal = last.scorePct;
    if (history.length >= 2) {
      const x = history.map((_, i) => i);
      const y = history.map(h => h.scorePct);
      const n = x.length;
      const sumX = x.reduce((a, b) => a + b, 0);
      const sumY = y.reduce((a, b) => a + b, 0);
      const sumXY = x.reduce((a, b, idx) => a + (b * y[idx]), 0);
      const sumX2 = x.reduce((a, b) => a + (b * b), 0);
      const denom = (n * sumX2) - (sumX * sumX);
      if (denom !== 0) slope = ((n * sumXY) - (sumX * sumY)) / denom;
    }

    const nextAttempts = ['Forecast +1', 'Forecast +2', 'Forecast +3'];
    const actualData = history.map(h => h.scorePct);
    const forecastData = [...actualData];
    for (let i = 1; i <= 3; i++) {
      forecastVal = Math.min(100, Math.max(0, last.scorePct + (slope * i)));
      forecastData.push(forecastVal);
    }

    document.getElementById('forecast-velocity').textContent = (slope >= 0 ? '+' : '') + slope.toFixed(1) + '%';
    document.getElementById('forecast-velocity').style.color = slope >= 0 ? 'var(--success)' : 'var(--danger)';

    const stabilityS = last.stability > 0 ? last.stability : 10;
    const halfLifeDays = Math.log(0.5) * -stabilityS / 10;
    document.getElementById('forecast-halflife').textContent = Math.max(1, halfLifeDays).toFixed(1) + ' Days';

    this.charts.forecast = new Chart(ctxForecast, {
      type: 'line',
      data: {
        labels: [...history.map((_, i) => `Epoch ${i + 1}`), ...nextAttempts],
        datasets: [
          { label: 'Actual Trajectory', data: actualData, borderColor: '#00ffcc', pointRadius: 4, fill: false, borderWidth: 2 },
          { label: 'Geodesic Forecast', data: forecastData, borderColor: 'rgba(139, 92, 246, 0.4)', borderDash: [6, 6], fill: false, borderWidth: 2 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } },
          x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
        }
      }
    });
  }

  renderRecommendations(last) {
    const list = document.getElementById('recommendation-list');
    list.innerHTML = '';
    let warningCount = 0;

    Object.entries(last.topicStats).forEach(([chapter, stat]) => {
      const accuracy = (stat.c / stat.t) * 100;
      if (accuracy < 50) {
        warningCount++;
        const item = document.createElement('div');
        item.className = 'glass-panel glow-border-purple';
        item.style.padding = '1.25rem';
        item.style.marginBottom = '1rem';
        item.style.borderRadius = '12px';
        item.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
            <strong style="color:var(--accent-pink); font-family:var(--font-display); font-size:0.8rem;">[ REVIEW RECOMMENDED ]</strong>
            <span class="badge badge-danger">${accuracy.toFixed(0)}% Accuracy</span>
          </div>
          <p style="font-size:0.9rem; color:var(--text-main);">Low mastery detected in <strong>${chapter}</strong>.</p>
          <div style="font-size:0.8rem; color:var(--text-muted); margin-top:0.5rem; border-top:1px solid rgba(255,255,255,0.05); padding-top:0.5rem;">
            Recommendation: Re-watch the lecture video, review the attached lecture PDF &amp; Jupyter Notebook, and re-attempt this section's 100-question Practice set.
          </div>
        `;
        list.appendChild(item);
      }
    });

    const completionPct = Math.max(0, 100 - (warningCount * 15));
    document.getElementById('goal-completion-progress').style.width = `${completionPct}%`;
    document.getElementById('goal-status-text').textContent = warningCount === 0
      ? "All evaluated course domains meet mastery threshold."
      : `${warningCount} section(s) need targeted lecture review.`;
  }

  renderTopology(last) {
    const grid = document.getElementById('neural-grid-heatmap');
    grid.innerHTML = '';

    for (let i = 0; i < 100; i++) {
      const cell = document.createElement('div');
      cell.style.width = '100%';
      cell.style.paddingTop = '100%';
      cell.style.borderRadius = '4px';
      cell.style.position = 'relative';
      cell.style.cursor = 'pointer';
      cell.style.transition = 'all 0.2s ease';

      let status = 'empty';
      let infoText = `Node #${i + 1} - Unmapped`;

      if (i < this.questions.length) {
        const ans = this.sessionData.answers[i];
        const q = this.questions[i];
        if (ans === undefined) {
          status = 'skipped';
          infoText = `Q${i + 1} - Skipped: ${q.chapter}`;
        } else if (ans === q.correctIndex) {
          status = 'correct';
          infoText = `Q${i + 1} - Correct: ${q.chapter}`;
        } else {
          status = 'wrong';
          infoText = `Q${i + 1} - Incorrect: ${q.chapter}`;
        }
      } else {
        const chapters = Object.keys(last.topicStats);
        if (chapters.length > 0) {
          const chap = chapters[i % chapters.length];
          const acc = last.topicStats[chap].c / last.topicStats[chap].t;
          status = acc > 0.7 ? 'correct' : acc >= 0.4 ? 'medium' : 'wrong';
          infoText = `Mesh Node #${i + 1} - ${chap}: ${(acc * 100).toFixed(0)}%`;
        }
      }

      if (status === 'correct') { cell.style.background = 'rgba(0, 255, 204, 0.8)'; }
      else if (status === 'medium') { cell.style.background = 'rgba(139, 92, 246, 0.6)'; }
      else if (status === 'wrong') { cell.style.background = 'rgba(255, 0, 85, 0.7)'; }
      else if (status === 'skipped') { cell.style.background = 'rgba(245, 158, 11, 0.5)'; }
      else { cell.style.background = 'rgba(255, 255, 255, 0.05)'; }

      cell.onmouseenter = () => {
        cell.style.transform = 'scale(1.15)';
        cell.style.zIndex = '5';
        document.getElementById('node-spec-text').textContent = infoText;
      };
      cell.onmouseleave = () => {
        cell.style.transform = 'scale(1)';
        cell.style.zIndex = '1';
      };

      grid.appendChild(cell);
    }
  }

  renderArchive(history) {
    const list = document.getElementById('archive-history-list');
    list.innerHTML = '';

    const sortedHistory = [...history].reverse();
    const visibleAttempts = this.showAllTests ? sortedHistory : sortedHistory.slice(0, 12);

    list.innerHTML = visibleAttempts.map((h, i) => `
      <div class="archive-item">
        <div>
          <div class="label">Attempt #</div>
          <div class="val" style="color:var(--accent-teal)">${history.length - i}</div>
          <div style="font-size:0.65rem; color:var(--text-muted);">${new Date(h.timestamp).toLocaleDateString()}</div>
        </div>
        <div><div class="label">Correct</div><div class="val" style="color:var(--success)">${h.correct}</div></div>
        <div><div class="label">Wrong</div><div class="val" style="color:var(--accent-pink)">${h.wrong}</div></div>
        <div><div class="label">Deduction</div><div class="val" style="color:var(--accent-pink)">-${h.negative.toFixed(2)}</div></div>
        <div><div class="label">Final Score</div><div class="val" style="color:#fff">${h.score}/${h.total}</div></div>
        <div><div class="label">Stability</div><div class="val" style="color:var(--accent-purple)">${h.stability}%</div></div>
        <div>
          <div class="label">Mode</div>
          <div class="val badge ${h.mode === 'exam' ? 'badge-danger' : 'badge-teal'}" style="font-size:0.6rem; padding: 2px 6px;">
            ${h.mode === 'exam' ? 'MOCK EXAM' : 'PRACTICE'}
          </div>
        </div>
      </div>
    `).join('');
  }
}
