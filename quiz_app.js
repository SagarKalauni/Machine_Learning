class MLQuizEngine {
  constructor(quizType) {
    this.quizType = quizType; // 'theory' or 'code'
    this.user = null;
    this.questions = [];
    this.allQuestions = [];
    this.selectedChapter = "All";
    this.selectedDifficulty = "All";
    this.quizMode = "practice"; // 'practice' or 'exam'
    this.batchSize = 20;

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

    this.checkExistingUser();
    this.init();
  }

  // Safely escape HTML and render inline `code` & fenced ```code``` blocks
  formatContent(text) {
    if (text === undefined || text === null) return '';
    let s = String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Fenced code blocks ```python ... ```
    s = s.replace(/```(?:\w+)?\n([\s\S]*?)```/g, (_, code) => {
      return `<pre class="code-block"><code>${code.trim()}</code></pre>`;
    });

    // Inline code `...`
    s = s.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');

    // Preserve explicit line breaks outside <pre>
    s = s.replace(/\n/g, '<br>');
    return s;
  }

  // Audio Feedback using Web Audio API (no external files needed!)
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
    } catch (e) {
      console.warn("Audio Context error:", e);
    }
  }

  playClick() { this.playTone(600, 'sine', 0.08); }
  playSuccess() { this.playTone(880, 'sine', 0.15); setTimeout(() => this.playTone(1320, 'sine', 0.2), 100); }
  playError() { this.playTone(220, 'sawtooth', 0.25); }

  checkExistingUser() {
    const lastUser = localStorage.getItem('ml_current_user');
    if (lastUser) {
      this.user = JSON.parse(lastUser);
      setTimeout(() => {
        document.getElementById('header-user').textContent = this.user.name;
        document.getElementById('header-id').textContent = `Phone: ${this.user.phone}`;
        document.getElementById('auth-screen').style.display = 'none';
        document.getElementById('main-interface').style.display = 'block';
        this.updateAttemptCounter();
        this.loadQuestions();
      }, 100);
    }
  }

  init() {
    document.getElementById('btn-init').onclick = () => this.initializeUser();
    document.getElementById('submit-all-btn').onclick = () => this.confirmSubmission();
    document.getElementById('analysis-trigger').onclick = () => this.toggleModal(true);
    document.getElementById('toggle-all-tests').onclick = () => {
      this.showAllTests = !this.showAllTests;
      document.getElementById('toggle-all-tests').textContent = this.showAllTests ? "Show Last 12" : "Show All";
      const history = this.getHistory();
      this.renderArchive(history);
    };
    document.querySelector('.modal-close-btn').onclick = () => this.toggleModal(false);

    // Tab toggles inside modal
    document.querySelectorAll('.tab-trigger').forEach(btn => {
      btn.onclick = (e) => this.switchTab(e.target.dataset.tab);
    });

    // Chapter filter
    const chapterSelector = document.getElementById('chapter-selector');
    if (chapterSelector) {
      chapterSelector.onchange = (e) => {
        this.selectedChapter = e.target.value;
        this.playClick();
        this.startSession();
      };
    }

    // Mode switch
    const modeSelector = document.getElementById('mode-selector');
    if (modeSelector) {
      modeSelector.onchange = (e) => {
        this.quizMode = e.target.value;
        this.playClick();
        this.startSession();
      };
    }

    // Difficulty filter
    const diffSelector = document.getElementById('difficulty-selector');
    if (diffSelector) {
      diffSelector.onchange = (e) => {
        this.selectedDifficulty = e.target.value;
        this.playClick();
        this.startSession();
      };
    }

    // Batch size selector
    const batchSelector = document.getElementById('batch-selector');
    if (batchSelector) {
      batchSelector.onchange = (e) => {
        this.batchSize = parseInt(e.target.value, 10) || 20;
        this.playClick();
        this.startSession();
      };
    }

    // Fresh set button in telemetry sidebar
    const freshBtn = document.getElementById('btn-fresh-set');
    if (freshBtn) {
      freshBtn.onclick = () => this.generateFreshSet();
    }
  }

  initializeUser() {
    const name = document.getElementById('user-name').value.trim();
    const phone = document.getElementById('user-phone').value.trim();

    if (!name || !phone) return alert("User details are required to initialize the cognitive platform.");

    this.user = {
      name,
      phone,
      id: 'MLX-' + Math.random().toString(36).substr(2, 6).toUpperCase()
    };

    localStorage.setItem('ml_current_user', JSON.stringify(this.user));

    document.getElementById('header-user').textContent = this.user.name;
    document.getElementById('header-id').textContent = `Phone: ${this.user.phone}`;

    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('main-interface').style.display = 'block';

    this.playSuccess();
    this.updateAttemptCounter();
    this.loadQuestions();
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

  loadQuestions() {
    this.allQuestions = this.quizType === 'theory' ? window.mlTheoryQuestions : window.mlCodeQuestions;
    this.startSession();
  }

  fetchBatch(count) {
    if (window.MLQuestionBank && typeof window.MLQuestionBank.generate === 'function') {
      return window.MLQuestionBank.generate(this.quizType, this.selectedChapter, count, {
        difficulty: this.selectedDifficulty
      });
    }
    // Fallback if MLQuestionBank is absent
    let pool = this.selectedChapter === "All"
      ? [...this.allQuestions]
      : this.allQuestions.filter(q => q.chapter === this.selectedChapter);
    if (this.selectedDifficulty !== "All") {
      pool = pool.filter(q => q.difficulty === this.selectedDifficulty);
    }
    return pool.sort(() => 0.5 - Math.random()).slice(0, count);
  }

  startSession() {
    const targetCount = this.batchSize || 20;
    this.questions = this.fetchBatch(targetCount);

    this.sessionData = {
      answers: {},
      timer: 0,
      fisherGain: 0
    };
    this.isSubmitted = false;

    const submitBtn = document.getElementById('submit-all-btn');
    submitBtn.textContent = "Submit Mapping";
    submitBtn.disabled = false;
    submitBtn.onclick = () => this.confirmSubmission();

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

  generateFreshSet() {
    const attempted = Object.keys(this.sessionData.answers).length;
    if (attempted > 0 && !this.isSubmitted) {
      if (!confirm(`Generate a brand-new set of ${this.batchSize} fresh questions? Current unanswered progress will be replaced.`)) {
        return;
      }
    }
    this.playClick();
    this.startSession();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  loadMoreQuestions(extraCount = 10) {
    if (this.isSubmitted) return;
    const more = this.fetchBatch(extraCount);
    if (!more || more.length === 0) return;

    const startIdx = this.questions.length;
    this.questions.push(...more);
    this.playSuccess();

    const listEl = document.getElementById('quiz-questions-list');
    if (listEl) {
      const frag = document.createElement('div');
      frag.innerHTML = more.map((q, offset) => this.buildQuestionCardHtml(q, startIdx + offset)).join('');
      while (frag.firstChild) {
        listEl.appendChild(frag.firstChild);
      }
      this.updateUnlimitedBar();
    } else {
      this.renderQuiz();
    }

    this.updateTelemetry();
    const firstNew = document.getElementById(`qbox_${startIdx}`);
    if (firstNew) {
      firstNew.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  startTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    const limit = 50 * 60; // 50 minutes in seconds

    this.timerInterval = setInterval(() => {
      this.sessionData.timer++;
      const remaining = limit - this.sessionData.timer;

      if (remaining <= 0) {
        this.sessionData.timer = limit;
        document.getElementById('timer-display').textContent = "Time: 50:00 - AUTO SUBMITTING...";
        this.playError();
        this.finishSession();
        return;
      }

      const m = Math.floor(remaining / 60).toString().padStart(2, '0');
      const s = (remaining % 60).toString().padStart(2, '0');
      document.getElementById('timer-display').textContent = `${m}:${s}`;

      if (remaining < 120) {
        document.getElementById('timer-display').style.color = 'var(--accent-pink)';
      } else {
        document.getElementById('timer-display').style.color = 'var(--accent-teal)';
      }
    }, 1000);
  }

  buildQuestionCardHtml(q, i) {
    const isSelected = (optIdx) => this.sessionData.answers[i] === optIdx;
    const isCorrect = (optIdx) => q.correctIndex === optIdx;

    let questionHtml = `
      <div class="question-box" id="qbox_${i}">
        <div style="display:flex; justify-content:space-between; margin-bottom:1rem; align-items:center; flex-wrap:wrap; gap:8px;">
          <span class="badge badge-purple">${this.formatContent(q.chapter)}</span>
          <span class="badge ${q.difficulty === 'Easy' ? 'badge-success' : q.difficulty === 'Medium' ? 'badge-teal' : 'badge-danger'}">${q.difficulty}</span>
        </div>
        <div class="question-text"><strong>Q${i + 1}.</strong> ${this.formatContent(q.text)}</div>
        <div class="options-group">
    `;

    q.options.forEach((opt, optIdx) => {
      let labelClass = 'option-label';
      let disabledAttr = this.isSubmitted ? 'disabled' : '';
      let checkedAttr = isSelected(optIdx) ? 'checked' : '';

      if (isSelected(optIdx)) labelClass += ' selected';

      if (this.isSubmitted || (this.quizMode === 'practice' && this.sessionData.answers[i] !== undefined)) {
        if (isCorrect(optIdx)) {
          labelClass += ' correct';
        } else if (isSelected(optIdx)) {
          labelClass += ' wrong';
        }
      }

      questionHtml += `
        <label class="${labelClass}" id="label_${i}_${optIdx}">
          <input type="radio" name="q${i}" value="${optIdx}" ${checkedAttr} ${disabledAttr}
            onclick="window.quiz.selectOption(${i}, ${optIdx})">
          <span><strong>${String.fromCharCode(65 + optIdx)} )</strong> ${this.formatContent(opt)}</span>
        </label>
      `;
    });

    questionHtml += `</div>`;

    const hasAnsweredPractice = (this.quizMode === 'practice' && this.sessionData.answers[i] !== undefined);
    if (this.isSubmitted || hasAnsweredPractice) {
      questionHtml += `
        <div class="explanation-box" id="exp_${i}">
          <h4 style="color:var(--accent-teal); margin-bottom:0.5rem; font-size:0.85rem; font-family:var(--font-display);">Verification Explanation</h4>
          <div style="font-size:0.9rem; color:var(--text-main);">${this.formatContent(q.explanation)}</div>
        </div>
      `;
    }

    questionHtml += `</div>`;
    return questionHtml;
  }

  renderSingleQuestion(qIdx) {
    const existing = document.getElementById(`qbox_${qIdx}`);
    const q = this.questions[qIdx];
    if (!existing || !q) return;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = this.buildQuestionCardHtml(q, qIdx);
    existing.replaceWith(wrapper.firstElementChild);
  }

  updateUnlimitedBar() {
    const countEl = document.getElementById('unlimited-loaded-count');
    if (countEl) {
      countEl.textContent = `Loaded ${this.questions.length} unique questions · Unlimited Generator Active (1,000+ per chapter)`;
    }
  }

  renderQuiz() {
    const container = document.getElementById('quiz-container');
    if (this.questions.length === 0) {
      container.innerHTML = `<div style="padding:2rem; text-align:center; color:var(--text-muted);">No questions matched the selected filters. Try switching difficulty to "All Difficulties".</div>`;
      return;
    }

    const cardsHtml = this.questions.map((q, i) => this.buildQuestionCardHtml(q, i)).join('');
    let footerHtml = '';

    if (this.quizMode === 'practice' && !this.isSubmitted) {
      footerHtml = `
        <div class="unlimited-bar glass-panel">
          <div style="margin-bottom:0.9rem;">
            <span class="badge badge-teal" style="margin-bottom:0.4rem;">UNLIMITED QUESTION ENGINE</span>
            <p id="unlimited-loaded-count" style="font-size:0.85rem; color:var(--text-muted); margin-top:4px;">
              Loaded ${this.questions.length} unique questions · Unlimited Generator Active (1,000+ per chapter)
            </p>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.75rem; justify-content:center;">
            <button class="btn-cyber" type="button" onclick="window.quiz.loadMoreQuestions(10)">+ Load 10 More</button>
            <button class="btn-cyber-outline" type="button" onclick="window.quiz.loadMoreQuestions(25)">+ Load 25 More</button>
            <button class="btn-cyber-outline" type="button" onclick="window.quiz.generateFreshSet()">↻ Fresh Set</button>
          </div>
        </div>
      `;
    }

    container.innerHTML = `<div id="quiz-questions-list">${cardsHtml}</div>${footerHtml}`;
  }

  selectOption(qIdx, optIdx) {
    if (this.isSubmitted) return;

    this.sessionData.answers[qIdx] = optIdx;
    this.updateTelemetry();

    if (this.quizMode === 'practice') {
      // Update only this single question card — instant feedback with zero scroll jump!
      this.renderSingleQuestion(qIdx);

      const q = this.questions[qIdx];
      if (optIdx === q.correctIndex) {
        this.playSuccess();
      } else {
        this.playError();
      }
    } else {
      // Update selected highlight on this card in exam mode
      const qBox = document.getElementById(`qbox_${qIdx}`);
      if (qBox) {
        qBox.querySelectorAll('.option-label').forEach((lbl, idx) => {
          lbl.classList.toggle('selected', idx === optIdx);
        });
      }
      this.playClick();
      const nextCard = document.getElementById(`qbox_${qIdx + 1}`);
      if (nextCard) {
        nextCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  updateTelemetry() {
    const total = this.questions.length;
    const attempted = Object.keys(this.sessionData.answers).length;
    const remaining = total - attempted;

    document.getElementById('tele-attempted').textContent = attempted;
    document.getElementById('tele-remaining').textContent = remaining;

    const loadedStat = document.getElementById('tele-loaded');
    if (loadedStat) loadedStat.textContent = total;

    // Calculate dynamic Fisher Gain (with safe fallback weight)
    let gain = 0;
    Object.entries(this.sessionData.answers).forEach(([idx, ans]) => {
      const q = this.questions[idx];
      if (q && ans === q.correctIndex) {
        gain += (typeof q.weight === 'number' && !Number.isNaN(q.weight)) ? q.weight : 1.5;
      }
    });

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
      if (!confirm(`You have only mapped ${attempted} out of ${total} nodes. Proceed with partial neural analysis?`)) {
        return;
      }
    } else {
      if (!confirm("Commit your network configurations and calculate stability?")) {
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

    this.renderQuiz();

    const submitBtn = document.getElementById('submit-all-btn');
    submitBtn.textContent = "Initialize New Epoch";
    submitBtn.disabled = false;
    submitBtn.onclick = () => this.resetSession();

    this.toggleModal(true);
  }

  resetSession() {
    if (confirm("Reset current neural network and initialize a new training set?")) {
      this.updateAttemptCounter();
      this.startSession();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  calculateMetrics() {
    const total = this.questions.length;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    const topicStats = {};
    const diffStats = { Easy: { t: 0, c: 0 }, Medium: { t: 0, c: 0 }, Hard: { t: 0, c: 0 } };

    this.questions.forEach((q, i) => {
      const ans = this.sessionData.answers[i];

      if (!topicStats[q.chapter]) {
        topicStats[q.chapter] = { t: 0, c: 0 };
      }
      topicStats[q.chapter].t++;

      if (diffStats[q.difficulty]) {
        diffStats[q.difficulty].t++;
      }

      if (ans === undefined) {
        skipped++;
      } else if (ans === q.correctIndex) {
        correct++;
        topicStats[q.chapter].c++;
        if (diffStats[q.difficulty]) diffStats[q.difficulty].c++;
      } else {
        wrong++;
      }
    });

    const negative = this.quizMode === 'exam' ? wrong * 0.25 : 0;
    const rawScore = correct - negative;
    const finalScore = Math.max(0, rawScore);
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
        plugins: {
          legend: { display: false }
        }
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
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#94a3b8' }
          },
          x: {
            grid: { display: false },
            ticks: { color: '#94a3b8' }
          }
        },
        plugins: {
          legend: { labels: { color: '#94a3b8' } }
        }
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

      const denominator = (n * sumX2) - (sumX * sumX);
      if (denominator !== 0) {
        slope = ((n * sumXY) - (sumX * sumY)) / denominator;
      }
    }

    const nextAttempts = ['Forecast Epoch +1', 'Forecast Epoch +2', 'Forecast Epoch +3'];
    const actualData = history.map(h => h.scorePct);
    const forecastData = [...actualData];

    for (let i = 1; i <= 3; i++) {
      forecastVal = Math.min(100, Math.max(0, last.scorePct + (slope * i)));
      forecastData.push(forecastVal);
    }

    const forecastLabels = [...history.map((_, i) => `Epoch ${i + 1}`), ...nextAttempts];

    document.getElementById('forecast-velocity').textContent = (slope >= 0 ? '+' : '') + slope.toFixed(1) + '%';
    document.getElementById('forecast-velocity').style.color = slope >= 0 ? 'var(--success)' : 'var(--danger)';

    const stabilityS = last.stability > 0 ? last.stability : 10;
    const halfLifeDays = Math.log(0.5) * -stabilityS / 10;
    document.getElementById('forecast-halflife').textContent = Math.max(1, halfLifeDays).toFixed(1) + ' Days';

    this.charts.forecast = new Chart(ctxForecast, {
      type: 'line',
      data: {
        labels: forecastLabels,
        datasets: [
          {
            label: 'Actual Trajectory',
            data: actualData,
            borderColor: '#00ffcc',
            pointRadius: 4,
            fill: false,
            borderWidth: 2
          },
          {
            label: 'Geodesic Forecast',
            data: forecastData,
            borderColor: 'rgba(139, 92, 246, 0.4)',
            borderDash: [6, 6],
            fill: false,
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
            <strong style="color:var(--accent-pink); font-family:var(--font-display); font-size:0.8rem;">[ KNOWLEDGE VOID WARNING ]</strong>
            <span class="badge badge-danger">${accuracy.toFixed(0)}% Accuracy</span>
          </div>
          <p style="font-size:0.9rem; color:var(--text-main);">
            High cognitive decay found in <strong>${chapter}</strong>.
          </p>
          <div style="font-size:0.8rem; color:var(--text-muted); margin-top:0.5rem; border-top:1px solid rgba(255, 255, 255, 0.05); padding-top:0.5rem;">
            Recommendation: Review study lectures in the video library and re-run custom practice sets for this chapter.
          </div>
        `;
        list.appendChild(item);
      }
    });

    const completionPct = Math.max(0, 100 - (warningCount * 15));
    document.getElementById('goal-completion-progress').style.width = `${completionPct}%`;
    document.getElementById('goal-status-text').textContent = warningCount === 0
      ? "All knowledge domains within normal limits. Network operational stability fully verified."
      : `${warningCount} major knowledge voids detected in active schemas. Repair required.`;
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
          infoText = `Q${i + 1} - Skipped Node: ${q.chapter}`;
        } else if (ans === q.correctIndex) {
          status = 'correct';
          infoText = `Q${i + 1} - Integrity Verified (Correct): ${q.chapter}`;
        } else {
          status = 'wrong';
          infoText = `Q${i + 1} - Synapse Failure (Incorrect): ${q.chapter}`;
        }
      } else {
        const chapters = Object.keys(last.topicStats);
        if (chapters.length > 0) {
          const chap = chapters[i % chapters.length];
          const acc = last.topicStats[chap].c / last.topicStats[chap].t;
          status = acc > 0.7 ? 'correct' : acc >= 0.4 ? 'medium' : 'wrong';
          infoText = `Synaptic Layer Node #${i + 1} - ${chap} Mastery: ${(acc * 100).toFixed(0)}%`;
        }
      }

      if (status === 'correct') {
        cell.style.background = 'rgba(0, 255, 204, 0.8)';
        cell.style.boxShadow = '0 0 10px rgba(0, 255, 204, 0.3)';
      } else if (status === 'medium') {
        cell.style.background = 'rgba(139, 92, 246, 0.6)';
        cell.style.boxShadow = '0 0 8px rgba(139, 92, 246, 0.2)';
      } else if (status === 'wrong') {
        cell.style.background = 'rgba(255, 0, 85, 0.7)';
        cell.style.boxShadow = '0 0 8px rgba(255, 0, 85, 0.2)';
      } else if (status === 'skipped') {
        cell.style.background = 'rgba(245, 158, 11, 0.5)';
        cell.style.boxShadow = '0 0 8px rgba(245, 158, 11, 0.2)';
      } else {
        cell.style.background = 'rgba(255, 255, 255, 0.05)';
      }

      cell.onmouseenter = () => {
        cell.style.transform = 'scale(1.15)';
        cell.style.zIndex = '5';
        document.getElementById('node-spec-text').textContent = infoText;
        this.playClick();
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
          <div class="label">Epoch #</div>
          <div class="val" style="color:var(--accent-teal)">${history.length - i}</div>
          <div style="font-size:0.65rem; color:var(--text-muted);">${new Date(h.timestamp).toLocaleDateString()}</div>
        </div>
        <div>
          <div class="label">Correct</div>
          <div class="val" style="color:var(--success)">${h.correct}</div>
        </div>
        <div>
          <div class="label">Wrong</div>
          <div class="val" style="color:var(--accent-pink)">${h.wrong}</div>
        </div>
        <div>
          <div class="label">Deduction</div>
          <div class="val" style="color:var(--accent-pink)">-${h.negative.toFixed(2)}</div>
        </div>
        <div>
          <div class="label">Final Score</div>
          <div class="val" style="color:#fff">${h.score}/${h.total}</div>
        </div>
        <div>
          <div class="label">Stability</div>
          <div class="val" style="color:var(--accent-purple)">${h.stability}%</div>
        </div>
        <div>
          <div class="label">Mode</div>
          <div class="val badge ${h.mode === 'exam' ? 'badge-danger' : 'badge-teal'}" style="font-size:0.6rem; padding: 2px 6px;">
            ${h.mode.toUpperCase()}
          </div>
        </div>
      </div>
    `).join('');
  }
}
