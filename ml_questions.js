// Machine Learning Practice & Mock Exam Question Bank (DSCI 35600)
// 100% Grounded in Official Course Lectures, PDFs, Jupyter Notebooks & Course Exams
// Exact Structure: 17 Sections × 100 Practice Questions (10/page) + 25 High-Yield Mock Exam Questions per Section

(function (global) {
  'use strict';

  const Core = global.MLQuestionCore;
  if (!Core) {
    console.error('MLQuestionCore is missing. Load ml_questions_core.js before ml_questions.js.');
    return;
  }

  const PRACTICE_PER_SECTION = 100;
  const MOCK_EXAM_PER_SECTION = 25;

  // Hash string to stable 32-bit seed so each section has a consistent, reproducible 100-Q Practice Set
  // (while "Shuffle / New Variation" can pass a fresh random seed if desired)
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  const MLQuestionBank = {
    CHAPTERS: Core.CHAPTERS,
    PRACTICE_PER_SECTION,
    MOCK_EXAM_PER_SECTION,

    /**
     * Generate the exact 100-question Practice Set for a section (or 100 balanced across All sections).
     */
    generatePracticeSet(type, chapter = 'All', opts = {}) {
      const difficulty = opts.difficulty || 'All';
      const seed = opts.fresh
        ? ((Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0)
        : (opts.seed || hashSeed(`practice::${type}::${chapter}::${difficulty}`));
      return Core.generateBatch(type, chapter, PRACTICE_PER_SECTION, {
        difficulty,
        seenSet: new Set(),
        seed,
        includeCurated: true
      });
    },

    /**
     * Generate the exact 25-question High-Yield Mock Exam for a section (or 25 balanced across All sections).
     * Prioritizes curated high-importance lecture/exam questions first, then fills with Medium/Hard lecture problems.
     */
    generateMockExam(type, chapter = 'All', opts = {}) {
      const seed = opts.fresh
        ? ((Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0)
        : (opts.seed || hashSeed(`mock_exam_v2::${type}::${chapter}`));
      const rng = Core.createRng(seed);
      const seenSet = new Set();

      if (chapter && chapter !== 'All') {
        // Pull ALL curated gold-standard high-yield lecture/exam questions for this chapter first
        const curatedFirst = Core.generateForChapter(type, chapter, MOCK_EXAM_PER_SECTION, {
          rng,
          seenSet,
          difficulty: 'All',
          includeCurated: true,
          prioritizeCurated: true
        });
        return curatedFirst.slice(0, MOCK_EXAM_PER_SECTION);
      }

      // Full-course 25-question Mock Exam spanning all 17 chapters
      return Core.generateBatch(type, 'All', MOCK_EXAM_PER_SECTION, {
        rng,
        seenSet,
        difficulty: 'All',
        includeCurated: true,
        prioritizeCurated: true
      }).slice(0, MOCK_EXAM_PER_SECTION);
    },

    getStats(type) {
      const base = Core.getStats(type);
      return {
        ...base,
        practicePerSection: PRACTICE_PER_SECTION,
        mockExamPerSection: MOCK_EXAM_PER_SECTION,
        totalPractice: Core.CHAPTERS.length * PRACTICE_PER_SECTION,
        totalMockExam: Core.CHAPTERS.length * MOCK_EXAM_PER_SECTION
      };
    }
  };

  global.MLQuestionBank = MLQuestionBank;
  global.mlTheoryQuestions = MLQuestionBank.generatePracticeSet('theory', 'All');
  global.mlCodeQuestions = MLQuestionBank.generatePracticeSet('code', 'All');
})(typeof window !== 'undefined' ? window : globalThis);
