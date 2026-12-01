type OptionId = 'A' | 'B' | 'C' | 'D';

interface QuestionMeta {
  id: string;
  number: number;
  examNumber?: number;
  topicId: string;
  topicLabel: string;
  title: string;
  correctOptionId: OptionId;
  feedbackByOption: Record<OptionId, string>;
}

interface QuestionRecord {
  firstAttemptSelected?: OptionId;
  firstAttemptCorrect?: boolean;
  assistedBeforeAttempt?: boolean;
  practiceSelected?: OptionId;
}

type StoredQuizState = Record<string, QuestionRecord>;

const CHECK_SVG =
  '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const CROSS_SVG =
  '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

function safeReadStorage(key: string): StoredQuizState {
  if (typeof window === 'undefined' || !('localStorage' in window)) return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as StoredQuizState) : {};
  } catch {
    return {};
  }
}

function safeWriteStorage(key: string, data: StoredQuizState): void {
  if (typeof window === 'undefined' || !('localStorage' in window)) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore storage quota or restricted-mode errors gracefully.
  }
}

function safeClearStorage(key: string): void {
  if (typeof window === 'undefined' || !('localStorage' in window)) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore errors gracefully.
  }
}

export function initQuizEngine(): void {
  if (typeof document === 'undefined') return;

  const progressEl = document.querySelector<HTMLElement>('[data-quiz-progress]');
  const summaryRoot = document.querySelector<HTMLElement>('[data-quiz-summary]');
  const storageKey =
    progressEl?.dataset.storageKey ??
    summaryRoot?.dataset.storageKey ??
    'thrinath-dev-quiz-v1';
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-mcq-card]'));
  if (!cards.length) return;

  // Prevent double-binding if multiple quiz components import initQuizEngine().
  if (document.documentElement.dataset.quizEngineInit === storageKey) return;
  document.documentElement.dataset.quizEngineInit = storageKey;

  let state: StoredQuizState = safeReadStorage(storageKey);
  const metaById = new Map<string, QuestionMeta>();

  cards.forEach((card) => {
    const metaScript = card.querySelector<HTMLScriptElement>('[data-mcq-meta]');
    if (!metaScript?.textContent) return;
    try {
      const meta = JSON.parse(metaScript.textContent) as QuestionMeta;
      metaById.set(meta.id, meta);
    } catch {
      // Skip malformed metadata safely.
    }
  });

  const renderCard = (card: HTMLElement) => {
    const id = card.dataset.questionId;
    if (!id) return;
    const meta = metaById.get(id);
    if (!meta) return;

    const record = state[id] ?? {};
    const activeSelection = record.practiceSelected;
    const hasFirstAttempt = record.firstAttemptSelected !== undefined;
    const isPracticeRetry =
      hasFirstAttempt &&
      activeSelection !== undefined &&
      activeSelection !== record.firstAttemptSelected;

    const attemptBadge = card.querySelector<HTMLElement>('[data-attempt-badge]');
    const assistedBadge = card.querySelector<HTMLElement>('[data-assisted-badge]');
    const optionButtons = Array.from(card.querySelectorAll<HTMLButtonElement>('[data-option-btn]'));
    const feedbackBox = card.querySelector<HTMLElement>('[data-feedback-box]');
    const feedbackVerdict = card.querySelector<HTMLElement>('[data-feedback-verdict]');
    const feedbackBody = card.querySelector<HTMLElement>('[data-feedback-body]');
    const feedbackNote = card.querySelector<HTMLElement>('[data-feedback-note]');
    const tryAgainBtn = card.querySelector<HTMLButtonElement>('[data-try-again]');

    if (assistedBadge) {
      assistedBadge.hidden = !record.assistedBeforeAttempt;
    }

    if (attemptBadge) {
      if (hasFirstAttempt && activeSelection === undefined) {
        attemptBadge.textContent = 'Practice retry · 1st attempt saved';
        attemptBadge.hidden = false;
      } else {
        attemptBadge.hidden = true;
      }
    }

    optionButtons.forEach((btn) => {
      const optId = btn.dataset.optionId as OptionId | undefined;
      if (!optId) return;
      const statusEl = btn.querySelector<HTMLElement>('[data-option-status]');

      if (activeSelection === undefined) {
        btn.disabled = false;
        btn.removeAttribute('data-state');
        btn.setAttribute('aria-pressed', 'false');
        if (statusEl) {
          statusEl.innerHTML = '';
          statusEl.setAttribute('aria-hidden', 'true');
        }
        return;
      }

      btn.disabled = true;
      btn.setAttribute('aria-pressed', String(optId === activeSelection));

      const isCorrectOpt = optId === meta.correctOptionId;
      const isSelected = optId === activeSelection;

      if (isCorrectOpt) {
        btn.dataset.state = 'correct';
        if (statusEl) {
          statusEl.innerHTML = `${CHECK_SVG}<span>Correct answer</span>`;
          statusEl.removeAttribute('aria-hidden');
        }
      } else if (isSelected) {
        btn.dataset.state = 'incorrect';
        if (statusEl) {
          statusEl.innerHTML = `${CROSS_SVG}<span>Incorrect answer</span>`;
          statusEl.removeAttribute('aria-hidden');
        }
      } else {
        btn.removeAttribute('data-state');
        if (statusEl) {
          statusEl.innerHTML = '';
          statusEl.setAttribute('aria-hidden', 'true');
        }
      }
    });

    if (feedbackBox && feedbackVerdict && feedbackBody && feedbackNote) {
      if (activeSelection === undefined) {
        feedbackBox.hidden = true;
        feedbackBox.removeAttribute('data-tone');
        feedbackNote.hidden = true;
      } else {
        const isCorrect = activeSelection === meta.correctOptionId;
        feedbackBox.hidden = false;
        feedbackBox.dataset.tone = isCorrect ? 'correct' : 'incorrect';
        feedbackVerdict.innerHTML = isCorrect
          ? `${CHECK_SVG}<span>Correct answer (Option ${activeSelection})</span>`
          : `${CROSS_SVG}<span>Incorrect answer — you selected Option ${activeSelection} (Correct: Option ${meta.correctOptionId})</span>`;
        feedbackBody.textContent = meta.feedbackByOption[activeSelection] ?? '';

        const notes: string[] = [];
        if (isPracticeRetry || (hasFirstAttempt && record.practiceSelected !== undefined && record.firstAttemptCorrect !== isCorrect)) {
          notes.push(
            `Practice retry — your recorded first-attempt score (${record.firstAttemptCorrect ? 'Correct' : 'Incorrect'}) remains unchanged.`
          );
        }
        if (record.assistedBeforeAttempt) {
          notes.push('Recorded as assisted because the explanation was opened before your first attempt.');
        }

        if (notes.length > 0) {
          feedbackNote.textContent = notes.join(' ');
          feedbackNote.hidden = false;
        } else {
          feedbackNote.hidden = true;
        }
      }
    }

    if (tryAgainBtn) {
      tryAgainBtn.hidden = activeSelection === undefined;
    }
  };

  const renderProgressAndSummary = () => {
    const metas = Array.from(metaById.values());
    const total = metas.length;
    let attempted = 0;
    let correct = 0;
    let incorrect = 0;
    let unassistedAttempted = 0;
    let unassistedCorrect = 0;
    let assistedAttempted = 0;

    const topicTotals = new Map<string, { total: number; attempted: number; correct: number }>();
    const missedQuestions: QuestionMeta[] = [];

    metas.forEach((meta) => {
      const bucket = topicTotals.get(meta.topicId) ?? { total: 0, attempted: 0, correct: 0 };
      bucket.total += 1;

      const rec = state[meta.id];
      if (rec?.firstAttemptSelected !== undefined) {
        attempted += 1;
        bucket.attempted += 1;
        if (rec.firstAttemptCorrect) {
          correct += 1;
          bucket.correct += 1;
          if (!rec.assistedBeforeAttempt) unassistedCorrect += 1;
        } else {
          incorrect += 1;
          missedQuestions.push(meta);
        }
        if (rec.assistedBeforeAttempt) {
          assistedAttempted += 1;
        } else {
          unassistedAttempted += 1;
        }
      }

      topicTotals.set(meta.topicId, bucket);

      // Update topic jump pill status
      const pill = document.querySelector<HTMLElement>(`[data-topic-pill="${meta.id}"]`);
      if (pill) {
        if (rec?.firstAttemptSelected === undefined) {
          pill.removeAttribute('data-status');
        } else {
          pill.dataset.status = rec.firstAttemptCorrect ? 'correct' : 'incorrect';
        }
        pill.dataset.assisted = rec?.assistedBeforeAttempt ? 'true' : 'false';
      }
    });

    const remaining = total - attempted;
    const accuracy = attempted === 0 ? 0 : Math.round((correct / attempted) * 100);
    const completionPct = total === 0 ? 0 : Math.round((attempted / total) * 100);

    if (progressEl) {
      const setStat = (sel: string, val: string) => {
        const el = progressEl.querySelector<HTMLElement>(sel);
        if (el) el.textContent = val;
      };
      setStat('[data-stat-total]', String(total));
      setStat('[data-stat-attempted]', String(attempted));
      setStat('[data-stat-correct]', String(correct));
      setStat('[data-stat-incorrect]', String(incorrect));
      setStat('[data-stat-remaining]', String(remaining));
      setStat('[data-stat-accuracy]', `${accuracy}%`);

      const bar = progressEl.querySelector<HTMLElement>('[data-progress-bar]');
      const fill = progressEl.querySelector<HTMLElement>('[data-progress-fill]');
      if (bar) bar.setAttribute('aria-valuenow', String(attempted));
      if (fill) fill.style.width = `${completionPct}%`;

      const note = progressEl.querySelector<HTMLElement>('[data-progress-note]');
      if (note) {
        if (attempted === 0) {
          note.textContent =
            'Your first attempt on each question is recorded locally in your browser. Accuracy is calculated from attempted questions (unassisted vs. assisted tracked separately).';
        } else {
          const unassistedAcc =
            unassistedAttempted === 0
              ? '—'
              : `${Math.round((unassistedCorrect / unassistedAttempted) * 100)}%`;
          note.textContent = `Completion: ${completionPct}% (${attempted}/${total}). Unassisted accuracy: ${unassistedAcc} (${unassistedCorrect}/${unassistedAttempted}). Assisted attempts: ${assistedAttempted}.`;
        }
      }
    }

    const summaryEl = document.querySelector<HTMLElement>('[data-quiz-summary]');
    if (summaryEl) {
      const overallEl = summaryEl.querySelector<HTMLElement>('[data-summary-overall]');
      const assistedEl = summaryEl.querySelector<HTMLElement>('[data-summary-assisted]');
      if (overallEl) {
        overallEl.textContent =
          attempted === 0
            ? `0 / ${total} attempted`
            : `${correct} / ${attempted} correct (${accuracy}% accuracy)`;
      }
      if (assistedEl) {
        if (attempted === 0) {
          assistedEl.textContent =
            'Answer questions above to see your topic breakdown and revisit any missed concepts.';
        } else {
          assistedEl.textContent = `Unassisted: ${unassistedCorrect} correct out of ${unassistedAttempted} unassisted attempts · Assisted (explanation opened first): ${assistedAttempted} · Remaining: ${remaining}.`;
        }
      }

      topicTotals.forEach((stats, topicId) => {
        const bar = summaryEl.querySelector<HTMLElement>(
          `[data-summary-topic-bar="${topicId}"]`
        );
        const nums = summaryEl.querySelector<HTMLElement>(
          `[data-summary-topic-nums="${topicId}"]`
        );
        const pct = stats.total === 0 ? 0 : Math.round((stats.correct / stats.total) * 100);
        if (bar) bar.style.width = `${pct}%`;
        if (nums) {
          nums.textContent = `${stats.correct} / ${stats.total} correct (${stats.attempted} attempted)`;
        }
      });

      const emptyEl = summaryEl.querySelector<HTMLElement>('[data-review-empty]');
      const listEl = summaryEl.querySelector<HTMLUListElement>('[data-review-list]');
      if (emptyEl && listEl) {
        listEl.innerHTML = '';
        if (missedQuestions.length === 0) {
          emptyEl.hidden = false;
          emptyEl.textContent =
            attempted === 0
              ? 'No incorrect answers recorded yet.'
              : 'Great job — zero incorrect first attempts recorded so far.';
          listEl.hidden = true;
        } else {
          emptyEl.hidden = true;
          listEl.hidden = false;
          missedQuestions.forEach((q) => {
            const li = document.createElement('li');
            li.className = 'quiz-review-item';
            const label = document.createElement('span');
            label.textContent = `Q${q.number} (${q.topicLabel}): ${q.title}`;
            const link = document.createElement('a');
            link.href = `#${q.id}`;
            link.className = 'quiz-review-jump';
            link.textContent = 'Revisit →';
            li.append(label, link);
            listEl.append(li);
          });
        }
      }
    }
  };

  // Wire card interactions
  cards.forEach((card) => {
    const id = card.dataset.questionId;
    if (!id) return;
    const meta = metaById.get(id);
    if (!meta) return;

    const optionButtons = Array.from(card.querySelectorAll<HTMLButtonElement>('[data-option-btn]'));
    const explainBtn = card.querySelector<HTMLButtonElement>('[data-explain-toggle]');
    const explainPanel = card.querySelector<HTMLElement>('[data-explanation-panel]');
    const explainHint = card.querySelector<HTMLElement>('[data-explain-hint]');
    const tryAgainBtn = card.querySelector<HTMLButtonElement>('[data-try-again]');

    optionButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.optionId as OptionId | undefined;
        if (!chosen) return;

        const current = state[id] ?? {};
        // Prevent repeated clicks from changing state once answered until Try Again is clicked.
        if (current.practiceSelected !== undefined) return;

        const next: QuestionRecord = { ...current, practiceSelected: chosen };
        if (current.firstAttemptSelected === undefined) {
          next.firstAttemptSelected = chosen;
          next.firstAttemptCorrect = chosen === meta.correctOptionId;
        }
        state[id] = next;
        safeWriteStorage(storageKey, state);
        renderCard(card);
        renderProgressAndSummary();
      });
    });

    explainBtn?.addEventListener('click', () => {
      if (!explainPanel) return;
      const willOpen = explainPanel.hidden;
      explainPanel.hidden = !willOpen;
      explainBtn.setAttribute('aria-expanded', String(willOpen));
      explainBtn.textContent = willOpen ? 'Hide Explanation' : 'Show Explanation';
      if (explainHint) explainHint.hidden = willOpen;

      if (willOpen) {
        const current = state[id] ?? {};
        if (current.firstAttemptSelected === undefined && !current.assistedBeforeAttempt) {
          state[id] = { ...current, assistedBeforeAttempt: true };
          safeWriteStorage(storageKey, state);
          renderCard(card);
          renderProgressAndSummary();
        }
      }
    });

    tryAgainBtn?.addEventListener('click', () => {
      const current = state[id];
      if (!current) return;
      state[id] = { ...current, practiceSelected: undefined };
      safeWriteStorage(storageKey, state);
      renderCard(card);
    });

    renderCard(card);
  });

  // Wire reset confirmation (supports reset controls in either QuizProgress or QuizSummary)
  const resetRoot = progressEl ?? summaryRoot;
  const resetInit = resetRoot?.querySelector<HTMLButtonElement>('[data-reset-init]');
  const resetConfirmBox = resetRoot?.querySelector<HTMLElement>('[data-reset-confirm]');
  const resetConfirmBtn = resetRoot?.querySelector<HTMLButtonElement>('[data-reset-confirm-btn]');
  const resetCancelBtn = resetRoot?.querySelector<HTMLButtonElement>('[data-reset-cancel-btn]');

  resetInit?.addEventListener('click', () => {
    if (!resetConfirmBox || !resetInit) return;
    resetInit.hidden = true;
    resetConfirmBox.hidden = false;
    resetConfirmBtn?.focus();
  });

  resetCancelBtn?.addEventListener('click', () => {
    if (!resetConfirmBox || !resetInit) return;
    resetConfirmBox.hidden = true;
    resetInit.hidden = false;
    resetInit.focus();
  });

  resetConfirmBtn?.addEventListener('click', () => {
    state = {};
    safeClearStorage(storageKey);

    cards.forEach((card) => {
      const explainBtn = card.querySelector<HTMLButtonElement>('[data-explain-toggle]');
      const explainPanel = card.querySelector<HTMLElement>('[data-explanation-panel]');
      const explainHint = card.querySelector<HTMLElement>('[data-explain-hint]');
      if (explainPanel && !explainPanel.hidden) {
        explainPanel.hidden = true;
        if (explainBtn) {
          explainBtn.setAttribute('aria-expanded', 'false');
          explainBtn.textContent = 'Show Explanation';
        }
        if (explainHint) explainHint.hidden = false;
      }
      renderCard(card);
    });

    renderProgressAndSummary();

    if (resetConfirmBox && resetInit) {
      resetConfirmBox.hidden = true;
      resetInit.hidden = false;
      resetInit.focus();
    }
  });

  renderProgressAndSummary();
}
