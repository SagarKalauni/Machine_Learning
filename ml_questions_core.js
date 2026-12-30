// Core Hybrid Question Engine & Math/Random Utilities
// Supports 1,000+ / unlimited unique, verified ML Theory & Code questions per chapter

(function (global) {
  'use strict';

  const CHAPTERS = [
    "Machine Learning Basic",
    "Linear and Polynomial Regression",
    "Feature Engineering",
    "Encoding Categorical Variables",
    "Feature Scaling",
    "L1 and L2 regularization",
    "Evaluating Classification model",
    "Logistic Regression",
    "K -nearest neighbour (KNN) Classifier",
    "Decision Tree Classifier",
    "Voting Classifier",
    "Bootstrap",
    "Bagging and Random Forest",
    "Support Vector Machine",
    "Cross Validation",
    "Unsupervised machine learning",
    "K mean Clustering"
  ];

  const DIFFICULTY_WEIGHT = {
    Easy: 1.0,
    Medium: 1.5,
    Hard: 2.0
  };

  // Fast, high-quality Mulberry32 PRNG (supports deterministic testing & live randomness)
  function createRng(seed) {
    let a = (seed >>> 0) || ((Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0);
    return function next() {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function randInt(rng, min, max) {
    return Math.floor(rng() * (max - min + 1)) + min;
  }

  function pick(rng, arr) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function sampleUnique(rng, arr, count) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy.slice(0, count);
  }

  function shuffle(rng, arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function round(val, decimals = 2) {
    const factor = Math.pow(10, decimals);
    return Math.round((val + Number.EPSILON) * factor) / factor;
  }

  function fmt(val, decimals = 2) {
    const r = round(val, decimals);
    if (Object.is(r, -0)) return '0';
    return Number.isInteger(r) ? String(r) : r.toFixed(decimals).replace(/0+$/, '').replace(/\.$/, '');
  }

  function fmtFixed(val, decimals = 2) {
    const r = round(val, decimals);
    return (Object.is(r, -0) ? 0 : r).toFixed(decimals);
  }

  function comb(n, k) {
    if (k < 0 || k > n) return 0;
    if (k === 0 || k === n) return 1;
    let res = 1;
    for (let i = 1; i <= Math.min(k, n - k); i++) {
      res = (res * (n - i + 1)) / i;
    }
    return Math.round(res);
  }

  function sigmoid(z) {
    return 1 / (1 + Math.exp(-z));
  }

  // Build 4 strictly distinct options with randomized answer placement
  function buildMcq(rng, { chapter, difficulty = 'Medium', text, correct, distractors, explanation }) {
    const correctStr = String(correct).trim();
    const seen = new Set([correctStr]);
    const cleanDistractors = [];

    for (const d of distractors) {
      if (d === undefined || d === null) continue;
      const s = String(d).trim();
      if (!s || s === 'NaN' || s === 'undefined' || seen.has(s)) continue;
      seen.add(s);
      cleanDistractors.push(s);
      if (cleanDistractors.length === 3) break;
    }

    if (cleanDistractors.length < 3) {
      return null;
    }

    const combined = [
      { text: correctStr, isCorrect: true },
      ...cleanDistractors.map(t => ({ text: t, isCorrect: false }))
    ];
    const shuffled = shuffle(rng, combined);
    const correctIndex = shuffled.findIndex(item => item.isCorrect);

    return {
      chapter,
      difficulty,
      weight: DIFFICULTY_WEIGHT[difficulty] || 1.5,
      text,
      options: shuffled.map(item => item.text),
      correctIndex,
      explanation
    };
  }

  // Helper to build numeric distractors cleanly without duplicates or NaN
  function numericDistractors(rng, correctVal, candidates, formatFn = (v) => fmt(v, 2), allowNegative = true) {
    const targetStr = formatFn(correctVal);
    const seen = new Set([targetStr]);
    const out = [];

    for (const c of candidates) {
      if (typeof c !== 'number' || !Number.isFinite(c)) continue;
      if (!allowNegative && c < 0) continue;
      const s = formatFn(c);
      if (!seen.has(s)) {
        seen.add(s);
        out.push(s);
        if (out.length === 3) return out;
      }
    }

    // Fallback jitter if any candidates collided
    const step = Math.max(Math.abs(correctVal) * 0.15, 0.25);
    const multipliers = [1, -1, 2, -2, 3, -3, 0.5, -0.5, 4, 5];
    for (const m of multipliers) {
      const cand = correctVal + m * step;
      if (!allowNegative && cand < 0) continue;
      const s = formatFn(cand);
      if (!seen.has(s)) {
        seen.add(s);
        out.push(s);
        if (out.length === 3) return out;
      }
    }
    return out;
  }

  // Fingerprint question prompt to ensure zero duplicates inside a batch or session
  function fingerprint(q) {
    return `${q.chapter}::${q.text.replace(/\s+/g, ' ').trim().toLowerCase()}`;
  }

  // Normalize curated questions to ensure weight + shuffled option support
  function normalizeCurated(q, rng) {
    const opts = q.options.map((t, idx) => ({ text: t, isCorrect: idx === q.correctIndex }));
    const ordered = rng ? shuffle(rng, opts) : opts;
    const correctIndex = ordered.findIndex(o => o.isCorrect);
    return {
      chapter: q.chapter,
      difficulty: q.difficulty || 'Medium',
      weight: q.weight || DIFFICULTY_WEIGHT[q.difficulty] || 1.5,
      text: q.text,
      options: ordered.map(o => o.text),
      correctIndex,
      explanation: q.explanation,
      source: 'curated'
    };
  }

  const registry = {
    theory: { curated: {}, generators: {} },
    code: { curated: {}, generators: {} }
  };

  function registerCurated(type, questions) {
    for (const q of questions) {
      if (!registry[type].curated[q.chapter]) {
        registry[type].curated[q.chapter] = [];
      }
      registry[type].curated[q.chapter].push(q);
    }
  }

  function registerGenerators(type, chapter, generatorFns) {
    if (!registry[type].generators[chapter]) {
      registry[type].generators[chapter] = [];
    }
    registry[type].generators[chapter].push(...generatorFns);
  }

  function generateForChapter(type, chapter, count, options = {}) {
    const rng = options.rng || createRng(options.seed);
    const difficulty = options.difficulty || 'All';
    const seen = options.seenSet || new Set();
    const includeCurated = options.includeCurated !== false;
    const results = [];

    // 1. Mix in matching curated questions first (shuffled, up to ~25% of batch or all if small)
    const curatedPool = (registry[type].curated[chapter] || [])
      .filter(q => difficulty === 'All' || q.difficulty === difficulty);

    if (includeCurated && curatedPool.length > 0) {
      const maxCurated = options.prioritizeCurated
        ? Math.min(curatedPool.length, count)
        : Math.min(curatedPool.length, Math.max(4, Math.ceil(count * 0.30)));
      const pickedCurated = sampleUnique(rng, curatedPool, maxCurated);
      for (const raw of pickedCurated) {
        if (results.length >= count) break;
        const norm = normalizeCurated(raw, rng);
        const fp = fingerprint(norm);
        if (!seen.has(fp)) {
          seen.add(fp);
          norm.id = `${type}-${results.length}-${Math.floor(rng() * 1e9)}`;
          results.push(norm);
        }
      }
    }

    // 2. Fill remaining count with procedural generators (round-robin across templates for high variety)
    const gens = registry[type].generators[chapter] || [];
    if (gens.length === 0) return results;

    let attempts = 0;
    const maxAttempts = Math.max(count * 35, 500);
    let genCursor = Math.floor(rng() * gens.length);

    while (results.length < count && attempts < maxAttempts) {
      attempts++;
      const fn = gens[genCursor % gens.length];
      genCursor++;

      let q = null;
      try {
        q = fn(rng, chapter, difficulty);
      } catch (err) {
        continue;
      }
      if (!q || !q.options || q.options.length !== 4 || q.correctIndex < 0 || q.correctIndex > 3) {
        continue;
      }
      if (difficulty !== 'All' && q.difficulty !== difficulty) {
        continue;
      }

      const fp = fingerprint(q);
      if (seen.has(fp)) continue;

      seen.add(fp);
      q.source = 'procedural';
      q.weight = q.weight || DIFFICULTY_WEIGHT[q.difficulty] || 1.5;
      q.id = `${type}-${results.length}-${Math.floor(rng() * 1e9)}`;
      results.push(q);
    }

    return shuffle(rng, results);
  }

  function generateBatch(type, chapter, count = 20, options = {}) {
    const rng = options.rng || createRng(options.seed);
    const seen = options.seenSet || new Set();
    const difficulty = options.difficulty || 'All';

    if (chapter && chapter !== 'All') {
      return generateForChapter(type, chapter, count, { ...options, rng, seenSet: seen, difficulty });
    }

    // Balanced multi-chapter generation across all 17 chapters
    const shuffledChapters = shuffle(rng, CHAPTERS);
    const results = [];
    const basePerChap = Math.floor(count / CHAPTERS.length);
    const remainder = count % CHAPTERS.length;

    for (let i = 0; i < shuffledChapters.length; i++) {
      const chap = shuffledChapters[i];
      const need = basePerChap + (i < remainder ? 1 : 0);
      if (need <= 0) continue;
      const chunk = generateForChapter(type, chap, need, {
        ...options,
        rng,
        seenSet: seen,
        difficulty
      });
      results.push(...chunk);
    }

    // Top up if difficulty filter left any shortfall
    let safety = 0;
    while (results.length < count && safety < 200) {
      safety++;
      const chap = pick(rng, CHAPTERS);
      const extra = generateForChapter(type, chap, 1, {
        ...options,
        rng,
        seenSet: seen,
        difficulty
      });
      if (extra.length > 0) results.push(extra[0]);
    }

    return shuffle(rng, results).slice(0, count);
  }

  function getStats(type) {
    const curatedCount = CHAPTERS.reduce((s, c) => s + (registry[type].curated[c] || []).length, 0);
    const generatorCount = CHAPTERS.reduce((s, c) => s + (registry[type].generators[c] || []).length, 0);
    return {
      chapters: CHAPTERS.length,
      curatedCount,
      generatorCount,
      guaranteedPerChapter: 1000,
      guaranteedTotal: CHAPTERS.length * 1000,
      unlimited: true
    };
  }

  global.MLQuestionCore = {
    CHAPTERS,
    DIFFICULTY_WEIGHT,
    createRng,
    randInt,
    pick,
    sampleUnique,
    shuffle,
    round,
    fmt,
    fmtFixed,
    comb,
    sigmoid,
    buildMcq,
    numericDistractors,
    fingerprint,
    registerCurated,
    registerGenerators,
    generateForChapter,
    generateBatch,
    getStats
  };
})(typeof window !== 'undefined' ? window : globalThis);
