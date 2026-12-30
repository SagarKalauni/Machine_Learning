/**
 * DSCI 35600 Machine Learning Portal — Student Work PDF Report Generator
 * Generates a clean, vector PDF showing Student Name, Points Achieved,
 * full questions, all options, and student selections (highlighted in RED on mistakes).
 */
(function (global) {
  'use strict';

  const UNICODE_REPLACEMENTS = [
    [/\u2192/g, '->'],
    [/\u21D2/g, '=>'],
    [/\u2190/g, '<-'],
    [/\u2014/g, ' - '],
    [/\u2013/g, '-'],
    [/\u2212/g, '-'],
    [/\u00D7/g, 'x'],
    [/\u00B7/g, '*'],
    [/\u2248/g, '~='],
    [/\u2264/g, '<='],
    [/\u2265/g, '>='],
    [/\u2260/g, '!='],
    [/\u221A/g, 'sqrt'],
    [/\u03A3/g, 'Sum'],
    [/\u03B1/g, 'alpha'],
    [/\u03B2/g, 'beta'],
    [/\u03B3/g, 'gamma'],
    [/\u03B5/g, 'epsilon'],
    [/\u03B8/g, 'theta'],
    [/\u03BB/g, 'lambda'],
    [/\u03BC/g, 'mu'],
    [/\u03C0/g, 'pi'],
    [/\u03C3/g, 'sigma'],
    [/\u0177/g, 'y_hat'],
    [/\u0233/g, 'y_bar'],
    [/([A-Za-z0-9])\u0302/g, '$1_hat'],
    [/([A-Za-z0-9])\u0304/g, '$1_bar'],
    [/\u0302/g, '^'],
    [/\u0304/g, '_bar'],
    [/\u2070/g, '^0'],
    [/\u00B9/g, '^1'],
    [/\u00B2/g, '^2'],
    [/\u00B3/g, '^3'],
    [/\u207B/g, '^-'],
    [/\u1DBB/g, '^z'],
    [/\u2080/g, '_0'],
    [/\u2081/g, '_1'],
    [/\u2082/g, '_2'],
    [/\u2083/g, '_3'],
    [/\u2084/g, '_4'],
    [/\u2018|\u2019/g, "'"],
    [/\u201C|\u201D/g, '"'],
    [/\u2026/g, '...'],
    [/\u00A0/g, ' ']
  ];

  function sanitizePdfText(raw) {
    if (raw === undefined || raw === null) return '';
    let text = String(raw);
    for (const [pattern, replacement] of UNICODE_REPLACEMENTS) {
      text = text.replace(pattern, replacement);
    }
    // Keep printable ASCII + newlines + tabs so built-in jsPDF fonts never mojibake
    return text.replace(/[^\x09\x0A\x0D\x20-\x7E]/g, '');
  }

  function stripInlineCodeTicks(text) {
    return sanitizePdfText(text).replace(/`([^`]+)`/g, '$1');
  }

  /**
   * Splits text into prose and fenced code segments so Python snippets
   * render in clean monospace boxes inside the PDF.
   */
  function parseContentSegments(raw) {
    const clean = sanitizePdfText(raw);
    const segments = [];
    const fenceRe = /```(?:\w+)?\n?([\s\S]*?)```/g;
    let lastIdx = 0;
    let match;

    while ((match = fenceRe.exec(clean)) !== null) {
      if (match.index > lastIdx) {
        const before = clean.slice(lastIdx, match.index).replace(/`([^`]+)`/g, '$1').trim();
        if (before) segments.push({ type: 'text', value: before });
      }
      const codeBody = match[1].replace(/\s+$/, '');
      if (codeBody) segments.push({ type: 'code', value: codeBody });
      lastIdx = fenceRe.lastIndex;
    }

    if (lastIdx < clean.length) {
      const tail = clean.slice(lastIdx).replace(/`([^`]+)`/g, '$1').trim();
      if (tail) segments.push({ type: 'text', value: tail });
    }

    if (segments.length === 0) {
      segments.push({ type: 'text', value: clean.replace(/`([^`]+)`/g, '$1') });
    }
    return segments;
  }

  function formatDuration(seconds) {
    const sec = Math.max(0, Math.floor(seconds || 0));
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function makeSafeFilename(studentName, chapter, quizType, quizMode) {
    const clean = (s) => String(s || 'Student')
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 40);
    const track = quizType === 'code' ? 'Code' : 'Theory';
    const mode = quizMode === 'exam' ? 'MockExam' : 'Practice';
    return `${clean(studentName)}_${clean(chapter)}_${track}_${mode}.pdf`;
  }

  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  /**
   * Computes exact student work items & summary metrics for export.
   */
  function buildReportPayload(payload) {
    const questions = payload.questions || [];
    const answers = payload.answers || {};
    const quizMode = payload.quizMode || 'practice';
    const quizType = payload.quizType || 'theory';
    const total = questions.length;

    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    const allItems = questions.map((q, idx) => {
      const selectedIdx = answers[idx];
      const hasAnswer = selectedIdx !== undefined && selectedIdx !== null;
      const isCorrect = hasAnswer && selectedIdx === q.correctIndex;
      const isWrong = hasAnswer && selectedIdx !== q.correctIndex;

      if (!hasAnswer) skipped++;
      else if (isCorrect) correct++;
      else wrong++;

      return {
        number: idx + 1,
        question: q,
        selectedIdx: hasAnswer ? selectedIdx : null,
        correctIdx: q.correctIndex,
        status: !hasAnswer ? 'skipped' : isCorrect ? 'correct' : 'wrong'
      };
    });

    const attempted = correct + wrong;
    const negative = quizMode === 'exam' ? parseFloat((wrong * 0.25).toFixed(2)) : 0;
    const pointsAchieved = parseFloat(Math.max(0, correct - negative).toFixed(2));
    const overallPct = total > 0 ? parseFloat(((pointsAchieved / total) * 100).toFixed(1)) : 0;
    const attemptedPct = attempted > 0 ? parseFloat(((correct / attempted) * 100).toFixed(1)) : 0;

    // In Mock Exam (25 Q), include all 25 questions so the graded exam sheet is complete.
    // In Practice Mode (100 Q), include all answered questions (or all 100 if all answered)
    // so students don't get 80 blank pages when exporting a partial practice session.
    const items = (quizMode === 'exam' || skipped === 0)
      ? allItems
      : allItems.filter((item) => item.status !== 'skipped');

    return {
      studentName: (payload.user && payload.user.name) ? payload.user.name : 'Student',
      studentId: (payload.user && payload.user.phone) ? payload.user.phone : 'N/A',
      chapter: payload.chapter || 'Course Section',
      quizType,
      quizMode,
      duration: payload.duration || 0,
      generatedAt: new Date(),
      total,
      attempted,
      correct,
      wrong,
      skipped,
      negative,
      pointsAchieved,
      overallPct,
      attemptedPct,
      omittedUnanswered: (quizMode !== 'exam' && skipped > 0) ? skipped : 0,
      items
    };
  }

  /**
   * Generates and immediately downloads a vector PDF using jsPDF.
   */
  function generateVectorPdf(report) {
    const jsPDFCtor = (global.jspdf && global.jspdf.jsPDF) || global.jsPDF;
    if (!jsPDFCtor) return false;

    const doc = new jsPDFCtor({ orientation: 'portrait', unit: 'mm', format: 'letter' });
    const pageW = doc.internal.pageSize.getWidth();   // 215.9 mm
    const pageH = doc.internal.pageSize.getHeight();  // 279.4 mm
    const marginX = 14;
    const contentW = pageW - marginX * 2;
    const topYAfterRunningHeader = 18;
    const bottomLimitY = pageH - 16;

    const trackLabel = report.quizType === 'code' ? 'CODE' : 'THEORY';
    const modeLabel = report.quizMode === 'exam'
      ? `HIGH-YIELD MOCK EXAM (${report.total} Q)`
      : `PRACTICE SESSION (${report.total} Q)`;
    const dateStr = report.generatedAt.toLocaleString();
    const ptsText = Number.isInteger(report.pointsAchieved)
      ? `${report.pointsAchieved} / ${report.total} pts`
      : `${report.pointsAchieved.toFixed(2)} / ${report.total} pts`;

    const COLORS = {
      navy: [30, 27, 75],
      indigo: [79, 70, 229],
      teal: [13, 148, 136],
      slate900: [15, 23, 42],
      slate700: [51, 65, 85],
      slate500: [100, 116, 139],
      slate200: [226, 232, 240],
      slate100: [241, 245, 249],
      slate50: [248, 250, 252],
      greenText: [6, 95, 70],
      greenBorder: [16, 185, 129],
      greenBg: [209, 250, 229],
      greenSoftBg: [236, 253, 245],
      redText: [185, 28, 28],
      redBorder: [220, 38, 38],
      redBg: [254, 226, 226],
      amberText: [180, 83, 9],
      amberBorder: [217, 119, 6],
      amberBg: [254, 243, 199],
      white: [255, 255, 255]
    };

    let y = 12;

    // ---------------------------------------------------------
    // 1. TOP HEADER BANNER (Page 1)
    // ---------------------------------------------------------
    doc.setFillColor(...COLORS.navy);
    doc.roundedRect(marginX, y, contentW, 24, 3, 3, 'F');
    doc.setFillColor(...COLORS.teal);
    doc.rect(marginX, y + 22.5, contentW, 1.8, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(94, 234, 212);
    doc.text('DSCI 35600  |  MACHINE LEARNING MASTERCLASS', marginX + 6, y + 7.5);

    doc.setFontSize(15);
    doc.setTextColor(...COLORS.white);
    doc.text('Student Section Work Report', marginX + 6, y + 15.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(203, 213, 225);
    doc.text(`${trackLabel}  *  ${modeLabel}`, marginX + 6, y + 20.5);

    // Right-side course badge
    doc.setFillColor(55, 48, 163);
    doc.roundedRect(pageW - marginX - 42, y + 6, 36, 11, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.white);
    doc.text('OFFICIAL WORK', pageW - marginX - 24, y + 10.7, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(199, 210, 254);
    doc.text(`${trackLabel} TRACK`, pageW - marginX - 24, y + 14.8, { align: 'center' });

    y += 28;

    // ---------------------------------------------------------
    // 2. STUDENT NAME & POINTS ACHIEVED SUMMARY BOX
    // ---------------------------------------------------------
    const summaryH = 34;
    doc.setFillColor(...COLORS.slate50);
    doc.setDrawColor(...COLORS.slate200);
    doc.setLineWidth(0.4);
    doc.roundedRect(marginX, y, contentW, summaryH, 3, 3, 'FD');

    // Left column: Student identity & section metadata
    const leftX = marginX + 6;
    const leftMaxW = contentW - 68;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.slate500);
    doc.text('STUDENT NAME', leftX, y + 6.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...COLORS.slate900);
    const nameLines = doc.splitTextToSize(sanitizePdfText(report.studentName), leftMaxW);
    doc.text(nameLines[0] || 'Student', leftX, y + 12.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.slate700);
    doc.text(`Student ID: ${sanitizePdfText(report.studentId)}`, leftX, y + 17.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.indigo);
    const secLines = doc.splitTextToSize(`Section: ${sanitizePdfText(report.chapter)}`, leftMaxW);
    doc.text(secLines[0] || '', leftX, y + 23.0);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.slate500);
    const timeLine = report.quizMode === 'exam'
      ? `Submitted: ${sanitizePdfText(dateStr)}  |  Time Used: ${formatDuration(report.duration)}`
      : `Exported: ${sanitizePdfText(dateStr)}`;
    doc.text(timeLine, leftX, y + 28.8);

    // Right column: Prominent Points Achieved card
    const scoreBoxW = 58;
    const scoreBoxX = pageW - marginX - scoreBoxW - 4;
    const scoreBoxY = y + 4;
    const scoreBoxH = summaryH - 8;

    const scoreRatio = report.attempted > 0 ? (report.correct / report.attempted) : 0;
    const scoreBg = scoreRatio >= 0.7 ? COLORS.greenSoftBg : scoreRatio >= 0.5 ? [238, 242, 255] : COLORS.redBg;
    const scoreBorder = scoreRatio >= 0.7 ? COLORS.greenBorder : scoreRatio >= 0.5 ? COLORS.indigo : COLORS.redBorder;
    const scoreText = scoreRatio >= 0.7 ? COLORS.greenText : scoreRatio >= 0.5 ? COLORS.navy : COLORS.redText;

    doc.setFillColor(...scoreBg);
    doc.setDrawColor(...scoreBorder);
    doc.setLineWidth(0.5);
    doc.roundedRect(scoreBoxX, scoreBoxY, scoreBoxW, scoreBoxH, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...scoreText);
    doc.text('POINTS ACHIEVED', scoreBoxX + scoreBoxW / 2, scoreBoxY + 6.2, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14.5);
    doc.setTextColor(...scoreText);
    doc.text(ptsText, scoreBoxX + scoreBoxW / 2, scoreBoxY + 14.2, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.slate700);
    const pctDetail = report.quizMode === 'exam'
      ? `Score: ${report.overallPct}% (-0.25/wrong)`
      : `Attempted Accuracy: ${report.attemptedPct}%`;
    doc.text(pctDetail, scoreBoxX + scoreBoxW / 2, scoreBoxY + 20.5, { align: 'center' });

    y += summaryH + 4;

    // ---------------------------------------------------------
    // 3. METRICS BREAKDOWN STRIP
    // ---------------------------------------------------------
    const stats = [
      { label: 'ATTEMPTED', val: `${report.attempted} / ${report.total}`, color: COLORS.navy },
      { label: 'CORRECT', val: `${report.correct}`, color: COLORS.greenText },
      { label: 'INCORRECT', val: `${report.wrong}`, color: COLORS.redText },
      { label: 'UNANSWERED', val: `${report.skipped}`, color: COLORS.slate500 }
    ];
    if (report.quizMode === 'exam') {
      stats.push({ label: 'DEDUCTION', val: `-${report.negative.toFixed(2)}`, color: COLORS.redText });
    }

    const cellGap = 3;
    const cellW = (contentW - cellGap * (stats.length - 1)) / stats.length;
    const cellH = 13;

    stats.forEach((st, idx) => {
      const cx = marginX + idx * (cellW + cellGap);
      doc.setFillColor(...COLORS.white);
      doc.setDrawColor(...COLORS.slate200);
      doc.setLineWidth(0.35);
      doc.roundedRect(cx, y, cellW, cellH, 2, 2, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.8);
      doc.setTextColor(...COLORS.slate500);
      doc.text(st.label, cx + cellW / 2, y + 4.7, { align: 'center' });

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(...st.color);
      doc.text(st.val, cx + cellW / 2, y + 10.4, { align: 'center' });
    });

    y += cellH + 4;

    // Color legend strip
    doc.setFillColor(...COLORS.slate100);
    doc.roundedRect(marginX, y, contentW, 7.5, 1.5, 1.5, 'F');

    let lx = marginX + 4;
    const legendItems = [
      { color: COLORS.redBorder, text: 'Red = Incorrect Student Selection' },
      { color: COLORS.greenBorder, text: 'Green = Correct Answer / Correct Selection' },
      { color: COLORS.amberBorder, text: 'Amber = Unanswered' }
    ];
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    legendItems.forEach((item) => {
      doc.setFillColor(...item.color);
      doc.rect(lx, y + 2.3, 2.8, 2.8, 'F');
      doc.setTextColor(...COLORS.slate700);
      doc.text(item.text, lx + 4.2, y + 4.9);
      lx += doc.getTextWidth(item.text) + 12;
    });

    y += 10.5;

    if (report.omittedUnanswered > 0) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8);
      doc.setTextColor(...COLORS.slate500);
      doc.text(
        `Showing all ${report.items.length} answered question(s) in this section (${report.omittedUnanswered} unanswered practice questions omitted).`,
        marginX,
        y + 2
      );
      y += 6;
    }

    // ---------------------------------------------------------
    // 4. RENDER EACH QUESTION CARD
    // ---------------------------------------------------------
    const innerPadX = 5.5;
    const innerW = contentW - innerPadX * 2 - 2; // account for 2.5mm left stripe

    function measureQuestionCard(item) {
      const q = item.question;
      let h = 10; // card header row + top padding

      // Question text & optional code blocks
      const qSegments = parseContentSegments(`Q${item.number}. ${q.text}`);
      qSegments.forEach((seg) => {
        if (seg.type === 'code') {
          doc.setFont('courier', 'normal');
          doc.setFontSize(8);
          const rawLines = seg.value.split('\n');
          let codeLineCount = 0;
          rawLines.forEach((rl) => {
            codeLineCount += Math.max(1, doc.splitTextToSize(rl || ' ', innerW - 6).length);
          });
          h += codeLineCount * 3.8 + 5;
        } else {
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9.5);
          const lines = doc.splitTextToSize(seg.value, innerW);
          h += lines.length * 4.4 + 2;
        }
      });

      h += 1.5;

      // Options A-D
      q.options.forEach((opt, optIdx) => {
        const letter = String.fromCharCode(65 + optIdx);
        const isSel = item.selectedIdx === optIdx;
        const isCorr = item.correctIdx === optIdx;
        let tag = '';
        if (isSel && !isCorr) tag = '  <-- YOUR SELECTION (INCORRECT)';
        else if (isSel && isCorr) tag = '  <-- YOUR SELECTION (CORRECT)';
        else if (isCorr) tag = '  (CORRECT ANSWER)';

        const prefix = isSel && !isCorr ? `[X] ${letter}) `
          : isSel && isCorr ? `[OK] ${letter}) `
          : isCorr ? `[*] ${letter}) `
          : `[ ] ${letter}) `;

        doc.setFont('helvetica', (isSel || isCorr) ? 'bold' : 'normal');
        doc.setFontSize(8.8);
        const optLines = doc.splitTextToSize(`${prefix}${stripInlineCodeTicks(opt)}${tag}`, innerW - 5);
        h += Math.max(6.2, optLines.length * 4.0 + 2.8) + 1.4;
      });

      // Verdict summary line
      h += 6.2;

      // Explanation
      if (q.explanation) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.1);
        const expText = `Explanation: ${stripInlineCodeTicks(q.explanation).replace(/\s+/g, ' ')}`;
        const expLines = doc.splitTextToSize(expText, innerW);
        h += expLines.length * 3.7 + 3.5;
      }

      h += 3; // bottom padding
      return h;
    }

    function ensureSpace(neededH) {
      if (y + neededH > bottomLimitY) {
        doc.addPage();
        y = topYAfterRunningHeader;
      }
    }

    report.items.forEach((item) => {
      const q = item.question;
      const estimatedH = measureQuestionCard(item);
      const maxCardOnFreshPage = bottomLimitY - topYAfterRunningHeader;

      // Keep entire question card intact on one page whenever it fits on a page
      if (estimatedH <= maxCardOnFreshPage && y + estimatedH > bottomLimitY) {
        doc.addPage();
        y = topYAfterRunningHeader;
      } else if (estimatedH > maxCardOnFreshPage && y + 40 > bottomLimitY) {
        doc.addPage();
        y = topYAfterRunningHeader;
      }

      const startY = y;
      const singlePageCard = (y + estimatedH <= bottomLimitY);

      const stripeColor = item.status === 'correct'
        ? COLORS.greenBorder
        : item.status === 'wrong'
          ? COLORS.redBorder
          : COLORS.amberBorder;

      // Pre-draw full card box if it stays on one page
      if (singlePageCard) {
        doc.setFillColor(...COLORS.white);
        doc.setDrawColor(...COLORS.slate200);
        doc.setLineWidth(0.35);
        doc.roundedRect(marginX, startY, contentW, estimatedH, 2.2, 2.2, 'FD');

        // Left colored status bar
        doc.setFillColor(...stripeColor);
        doc.rect(marginX, startY + 0.5, 2.4, estimatedH - 1, 'F');
      }

      let cy = startY + 5.8;
      const tx = marginX + 2.4 + innerPadX;

      // Card Header: Question # + Difficulty + Status pill
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...COLORS.indigo);
      doc.text(`QUESTION #${item.number}`, tx, cy);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLORS.slate500);
      doc.text(`|  ${sanitizePdfText(q.difficulty || 'Medium')}  |  ${sanitizePdfText(q.chapter || report.chapter)}`, tx + 24, cy);

      // Right status badge
      const statusBadgeText = item.status === 'correct'
        ? 'CORRECT (+1 pt)'
        : item.status === 'wrong'
          ? (report.quizMode === 'exam' ? 'INCORRECT (-0.25 pt)' : 'INCORRECT (0 pts)')
          : 'NOT ANSWERED (0 pts)';
      const badgeBg = item.status === 'correct' ? COLORS.greenBg : item.status === 'wrong' ? COLORS.redBg : COLORS.amberBg;
      const badgeFg = item.status === 'correct' ? COLORS.greenText : item.status === 'wrong' ? COLORS.redText : COLORS.amberText;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      const badgeW = doc.getTextWidth(statusBadgeText) + 6;
      const badgeX = pageW - marginX - badgeW - 3.5;
      doc.setFillColor(...badgeBg);
      doc.roundedRect(badgeX, cy - 3.8, badgeW, 5.2, 1.2, 1.2, 'F');
      doc.setTextColor(...badgeFg);
      doc.text(statusBadgeText, badgeX + badgeW / 2, cy - 0.3, { align: 'center' });

      cy += 4.5;

      // Question text & fenced code blocks
      const qSegments = parseContentSegments(`Q${item.number}. ${q.text}`);
      qSegments.forEach((seg) => {
        if (seg.type === 'code') {
          doc.setFont('courier', 'normal');
          doc.setFontSize(8);
          const wrappedCode = [];
          seg.value.split('\n').forEach((rl) => {
            const parts = doc.splitTextToSize(rl || ' ', innerW - 6);
            parts.forEach((p) => wrappedCode.push(p));
          });
          const blockH = wrappedCode.length * 3.8 + 3.6;
          if (!singlePageCard && cy + blockH > bottomLimitY) {
            doc.addPage();
            cy = topYAfterRunningHeader;
          }
          doc.setFillColor(...COLORS.slate100);
          doc.setDrawColor(...COLORS.slate200);
          doc.setLineWidth(0.25);
          doc.roundedRect(tx, cy - 1, innerW, blockH, 1.5, 1.5, 'FD');
          doc.setTextColor(...COLORS.slate900);
          let codeY = cy + 2.6;
          wrappedCode.forEach((cl) => {
            doc.text(cl, tx + 3, codeY);
            codeY += 3.8;
          });
          cy += blockH + 1.8;
        } else {
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9.5);
          doc.setTextColor(...COLORS.slate900);
          const lines = doc.splitTextToSize(seg.value, innerW);
          if (!singlePageCard && cy + lines.length * 4.4 > bottomLimitY) {
            doc.addPage();
            cy = topYAfterRunningHeader;
          }
          lines.forEach((ln) => {
            doc.text(ln, tx, cy);
            cy += 4.4;
          });
          cy += 1.5;
        }
      });

      cy += 1.0;

      // Options A-D
      q.options.forEach((opt, optIdx) => {
        const letter = String.fromCharCode(65 + optIdx);
        const isSel = item.selectedIdx === optIdx;
        const isCorr = item.correctIdx === optIdx;

        let tag = '';
        let prefix = `[ ] ${letter}) `;
        if (isSel && !isCorr) {
          prefix = `[X] ${letter}) `;
          tag = '  <-- YOUR SELECTION (INCORRECT)';
        } else if (isSel && isCorr) {
          prefix = `[OK] ${letter}) `;
          tag = '  <-- YOUR SELECTION (CORRECT)';
        } else if (isCorr) {
          prefix = `[*] ${letter}) `;
          tag = '  (CORRECT ANSWER)';
        }

        doc.setFont('helvetica', (isSel || isCorr) ? 'bold' : 'normal');
        doc.setFontSize(8.8);
        const optLines = doc.splitTextToSize(`${prefix}${stripInlineCodeTicks(opt)}${tag}`, innerW - 5);
        const rowH = Math.max(6.2, optLines.length * 4.0 + 2.8);

        if (!singlePageCard && cy + rowH > bottomLimitY) {
          doc.addPage();
          cy = topYAfterRunningHeader;
        }

        if (isSel && !isCorr) {
          // RED HIGHLIGHT FOR STUDENT MISTAKE
          doc.setFillColor(...COLORS.redBg);
          doc.setDrawColor(...COLORS.redBorder);
          doc.setLineWidth(0.45);
          doc.roundedRect(tx, cy - 3.6, innerW, rowH, 1.5, 1.5, 'FD');
          doc.setTextColor(...COLORS.redText);
        } else if (isSel && isCorr) {
          // GREEN HIGHLIGHT FOR CORRECT STUDENT SELECTION
          doc.setFillColor(...COLORS.greenBg);
          doc.setDrawColor(...COLORS.greenBorder);
          doc.setLineWidth(0.45);
          doc.roundedRect(tx, cy - 3.6, innerW, rowH, 1.5, 1.5, 'FD');
          doc.setTextColor(...COLORS.greenText);
        } else if (isCorr) {
          // SOFT GREEN HIGHLIGHT FOR THE RIGHT ANSWER WHEN STUDENT MISSED IT
          doc.setFillColor(...COLORS.greenSoftBg);
          doc.setDrawColor(...COLORS.greenBorder);
          doc.setLineWidth(0.3);
          doc.roundedRect(tx, cy - 3.6, innerW, rowH, 1.5, 1.5, 'FD');
          doc.setTextColor(...COLORS.greenText);
        } else {
          doc.setFillColor(252, 252, 254);
          doc.setDrawColor(235, 239, 245);
          doc.setLineWidth(0.2);
          doc.roundedRect(tx, cy - 3.6, innerW, rowH, 1.5, 1.5, 'FD');
          doc.setTextColor(...COLORS.slate700);
        }

        let oy = cy + 0.2;
        optLines.forEach((ol) => {
          doc.text(ol, tx + 2.5, oy);
          oy += 4.0;
        });

        cy += rowH + 1.4;
      });

      // Verdict summary line
      if (!singlePageCard && cy + 8 > bottomLimitY) {
        doc.addPage();
        cy = topYAfterRunningHeader;
      }

      const selLetter = item.selectedIdx !== null ? String.fromCharCode(65 + item.selectedIdx) : 'None';
      const corrLetter = String.fromCharCode(65 + item.correctIdx);

      cy += 1.2;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      if (item.status === 'wrong') {
        doc.setTextColor(...COLORS.redText);
        const wrongTxt = `Your Selection: Option ${selLetter} (Incorrect)`;
        doc.text(wrongTxt, tx, cy);
        const offsetX = doc.getTextWidth(wrongTxt) + 5;
        doc.setTextColor(...COLORS.greenText);
        doc.text(`|  Correct Answer: Option ${corrLetter}`, tx + offsetX, cy);
      } else if (item.status === 'correct') {
        doc.setTextColor(...COLORS.greenText);
        doc.text(`Your Selection: Option ${selLetter} (Correct)`, tx, cy);
      } else {
        doc.setTextColor(...COLORS.amberText);
        const skipTxt = 'Your Selection: None (Unanswered)';
        doc.text(skipTxt, tx, cy);
        const offsetX = doc.getTextWidth(skipTxt) + 5;
        doc.setTextColor(...COLORS.greenText);
        doc.text(`|  Correct Answer: Option ${corrLetter}`, tx + offsetX, cy);
      }

      cy += 4.5;

      // Lecture verification explanation
      if (q.explanation) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.1);
        doc.setTextColor(...COLORS.slate500);
        const expText = `Explanation: ${stripInlineCodeTicks(q.explanation).replace(/\s+/g, ' ')}`;
        const expLines = doc.splitTextToSize(expText, innerW);
        expLines.forEach((el) => {
          if (!singlePageCard && cy + 4 > bottomLimitY) {
            doc.addPage();
            cy = topYAfterRunningHeader;
          }
          doc.text(el, tx, cy);
          cy += 3.7;
        });
      }

      y = singlePageCard ? (startY + estimatedH + 4) : (cy + 5);
    });

    // ---------------------------------------------------------
    // 5. RUNNING HEADERS (Pages 2+) & FOOTERS (All Pages)
    // ---------------------------------------------------------
    const totalPages = doc.internal.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);

      if (p > 1) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        doc.setTextColor(...COLORS.slate500);
        doc.text(
          `Student: ${sanitizePdfText(report.studentName)}  |  ${sanitizePdfText(report.chapter)}  |  Points: ${ptsText}`,
          marginX,
          10.5
        );
        doc.setDrawColor(...COLORS.slate200);
        doc.setLineWidth(0.3);
        doc.line(marginX, 12.5, pageW - marginX, 12.5);
      }

      doc.setDrawColor(...COLORS.slate200);
      doc.setLineWidth(0.3);
      doc.line(marginX, pageH - 12, pageW - marginX, pageH - 12);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(...COLORS.slate500);
      doc.text('DSCI 35600 Machine Learning Portal  |  100% Course Lecture Materials', marginX, pageH - 7.5);
      doc.text(`Page ${p} of ${totalPages}`, pageW - marginX, pageH - 7.5, { align: 'right' });
    }

    const filename = makeSafeFilename(report.studentName, report.chapter, report.quizType, report.quizMode);
    doc.save(filename);
    return true;
  }

  /**
   * Fallback printable HTML window (triggers Save as PDF) if jsPDF CDN is unavailable.
   */
  function openPrintFallback(report) {
    const win = global.open('', '_blank', 'width=960,height=780');
    if (!win) {
      alert('Popup blocked. Please allow popups or check your internet connection to download the PDF.');
      return;
    }

    const ptsText = Number.isInteger(report.pointsAchieved)
      ? `${report.pointsAchieved} / ${report.total} pts`
      : `${report.pointsAchieved.toFixed(2)} / ${report.total} pts`;

    const cardsHtml = report.items.map((item) => {
      const q = item.question;
      const borderColor = item.status === 'correct' ? '#10b981' : item.status === 'wrong' ? '#dc2626' : '#d97706';
      const statusText = item.status === 'correct'
        ? 'CORRECT (+1 pt)'
        : item.status === 'wrong'
          ? (report.quizMode === 'exam' ? 'INCORRECT (-0.25 pt)' : 'INCORRECT (0 pts)')
          : 'NOT ANSWERED (0 pts)';

      const optsHtml = q.options.map((opt, optIdx) => {
        const letter = String.fromCharCode(65 + optIdx);
        const isSel = item.selectedIdx === optIdx;
        const isCorr = item.correctIdx === optIdx;
        let cls = 'opt';
        let note = '';
        if (isSel && !isCorr) { cls += ' opt-wrong'; note = ' &larr; YOUR SELECTION (INCORRECT)'; }
        else if (isSel && isCorr) { cls += ' opt-correct-sel'; note = ' &larr; YOUR SELECTION (CORRECT)'; }
        else if (isCorr) { cls += ' opt-correct'; note = ' (CORRECT ANSWER)'; }
        return `<div class="${cls}"><strong>${letter})</strong> ${escapeHtml(opt)}<span class="opt-note">${note}</span></div>`;
      }).join('');

      return `
        <div class="q-card" style="border-left:5px solid ${borderColor};">
          <div class="q-head">
            <span><strong>Question #${item.number}</strong> &middot; ${escapeHtml(q.difficulty || '')} &middot; ${escapeHtml(q.chapter || '')}</span>
            <span class="status status-${item.status}">${statusText}</span>
          </div>
          <div class="q-text">Q${item.number}. ${escapeHtml(q.text).replace(/\n/g, '<br>')}</div>
          <div class="opts">${optsHtml}</div>
          ${q.explanation ? `<div class="exp"><strong>Explanation:</strong> ${escapeHtml(q.explanation)}</div>` : ''}
        </div>
      `;
    }).join('');

    win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${escapeHtml(report.studentName)} - ${escapeHtml(report.chapter)} Work Report</title>
      <style>
        * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        body { font-family: Arial, sans-serif; color: #0f172a; margin: 24px; background: #fff; }
        .banner { background: #1e1b4b; color: #fff; padding: 18px 22px; border-radius: 10px; border-bottom: 4px solid #0d9488; margin-bottom: 16px; }
        .summary { display: flex; justify-content: space-between; align-items: center; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 10px; padding: 16px 20px; margin-bottom: 18px; }
        .points-box { background: #eef2ff; border: 2px solid #4f46e5; border-radius: 8px; padding: 10px 18px; text-align: center; }
        .points-val { font-size: 22px; font-weight: 800; color: #1e1b4b; }
        .q-card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px; margin-bottom: 14px; page-break-inside: avoid; }
        .q-head { display: flex; justify-content: space-between; font-size: 12px; color: #475569; margin-bottom: 8px; }
        .status { padding: 2px 8px; border-radius: 4px; font-weight: 700; }
        .status-correct { background: #d1fae5; color: #065f46; }
        .status-wrong { background: #fee2e2; color: #b91c1c; }
        .status-skipped { background: #fef3c7; color: #b45309; }
        .q-text { font-weight: 700; font-size: 14px; margin-bottom: 10px; }
        .opt { padding: 7px 10px; border: 1px solid #e2e8f0; border-radius: 6px; margin-bottom: 6px; font-size: 13px; }
        .opt-wrong { background: #fee2e2; border-color: #dc2626; color: #b91c1c; font-weight: 700; }
        .opt-correct-sel { background: #d1fae5; border-color: #059669; color: #065f46; font-weight: 700; }
        .opt-correct { background: #ecfdf5; border-color: #10b981; color: #047857; font-weight: 700; }
        .exp { font-size: 12px; color: #475569; margin-top: 8px; }
      </style>
    </head><body>
      <div class="banner">
        <div style="font-size:11px; color:#5eead4; font-weight:700;">DSCI 35600 · MACHINE LEARNING MASTERCLASS</div>
        <h1 style="margin:4px 0 2px; font-size:20px;">Student Section Work Report</h1>
        <div style="font-size:12px; color:#cbd5e1;">${report.quizType.toUpperCase()} · ${report.quizMode === 'exam' ? 'MOCK EXAM' : 'PRACTICE SESSION'}</div>
      </div>
      <div class="summary">
        <div>
          <div style="font-size:11px; color:#64748b; font-weight:700;">STUDENT NAME</div>
          <div style="font-size:18px; font-weight:800;">${escapeHtml(report.studentName)}</div>
          <div style="font-size:13px; color:#334155;">ID: ${escapeHtml(report.studentId)} &middot; Section: <strong>${escapeHtml(report.chapter)}</strong></div>
          <div style="font-size:12px; color:#64748b;">Correct: ${report.correct} &middot; Incorrect: <span style="color:#dc2626; font-weight:700;">${report.wrong}</span> &middot; Unanswered: ${report.skipped}</div>
        </div>
        <div class="points-box">
          <div style="font-size:10px; font-weight:700; color:#4f46e5;">POINTS ACHIEVED</div>
          <div class="points-val">${ptsText}</div>
          <div style="font-size:11px; color:#475569;">${report.quizMode === 'exam' ? `${report.overallPct}% Overall` : `${report.attemptedPct}% of Attempted`}</div>
        </div>
      </div>
      ${cardsHtml}
      <script>window.onload = function(){ window.print(); };</script>
    </body></html>`);
    win.document.close();
  }

  global.MLPdfReport = {
    sanitizePdfText,
    buildReportPayload,
    downloadSessionPdf: function (payload) {
      const report = buildReportPayload(payload);
      if (report.attempted === 0) {
        return { ok: false, reason: 'no_answers' };
      }
      const generated = generateVectorPdf(report);
      if (!generated) {
        openPrintFallback(report);
        return { ok: true, method: 'print_fallback', report };
      }
      return { ok: true, method: 'jspdf', report };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
