// Machine Learning Practice Questions Entry Point
// Hybrid Curated + Procedural Generator Engine (1,000+ / Unlimited unique questions per chapter)
// Requires ml_questions_core.js, ml_questions_theory.js, and ml_questions_code.js

(function (global) {
  'use strict';

  const Core = global.MLQuestionCore;
  if (!Core) {
    console.error('MLQuestionCore is missing. Load ml_questions_core.js before ml_questions.js.');
    return;
  }

  const sessionSeen = {
    theory: new Set(),
    code: new Set()
  };

  const MLQuestionBank = {
    CHAPTERS: Core.CHAPTERS,

    /**
     * Generate a batch of fresh, unique questions for a quiz session.
     * @param {'theory'|'code'} type
     * @param {string} chapter - 'All' or one of the 17 exact chapter names
     * @param {number} count - how many questions to generate
     * @param {object} opts - { difficulty: 'All'|'Easy'|'Medium'|'Hard', resetSeen: boolean, seed?: number }
     */
    generate(type, chapter = 'All', count = 20, opts = {}) {
      if (opts.resetSeen) {
        sessionSeen[type] = new Set();
      }
      const seenSet = opts.seenSet || sessionSeen[type];
      let batch = Core.generateBatch(type, chapter, count, {
        difficulty: opts.difficulty || 'All',
        seenSet,
        seed: opts.seed
      });

      // If the user has exhausted thousands of questions in one sitting, gracefully roll over seen history
      if (batch.length < count && !opts.strictNoReset) {
        const freshSeen = new Set(batch.map(q => Core.fingerprint(q)));
        sessionSeen[type] = freshSeen;
        const extra = Core.generateBatch(type, chapter, count - batch.length, {
          difficulty: opts.difficulty || 'All',
          seenSet: freshSeen
        });
        batch = batch.concat(extra);
      }
      return batch;
    },

    /**
     * Materialize a full static bank of N unique questions for a given chapter (e.g. 1,000).
     */
    generateChapterPool(type, chapter, count = 1000, opts = {}) {
      return Core.generateForChapter(type, chapter, count, {
        difficulty: opts.difficulty || 'All',
        seenSet: new Set(),
        seed: opts.seed
      });
    },

    resetSeen(type) {
      if (type) sessionSeen[type] = new Set();
      else {
        sessionSeen.theory = new Set();
        sessionSeen.code = new Set();
      }
    },

    getStats(type) {
      return Core.getStats(type);
    }
  };

  global.MLQuestionBank = MLQuestionBank;

  // Backwards-compatible default arrays (fast initial sample of 170 questions each; quiz_app.js uses MLQuestionBank for unlimited 1,000+/chapter generation)
  global.mlTheoryQuestions = Core.generateBatch('theory', 'All', 170, { seed: 202601 });
  global.mlCodeQuestions = Core.generateBatch('code', 'All', 170, { seed: 202602 });
})(typeof window !== 'undefined' ? window : globalThis);
