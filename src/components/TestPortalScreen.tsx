import React, { useEffect, useMemo, useState } from 'react';
import { QUIZ_SETS } from '../data/seedData';
import { useAppData } from '../context/AppDataContext';

interface TestPortalScreenProps {
  initialMode?: 'daily' | 'weekly';
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function TestPortalScreen({ initialMode = 'daily' }: TestPortalScreenProps) {
  const { weeklyRegistered, registerWeeklyTest, saveTestAttempt, testAttempts, showToast } =
    useAppData();

  const [mode, setMode] = useState<'daily' | 'weekly'>(initialMode);
  const [activeSetId, setActiveSetId] = useState<string>(
    initialMode === 'weekly' ? 'weekly-mega' : 'daily-14'
  );
  const [examFilter, setExamFilter] = useState<'all' | 'HSTR' | 'FDA' | 'SDA'>('all');

  const activeSet = QUIZ_SETS[activeSetId] || QUIZ_SETS['daily-14'];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    new Array(activeSet.questions.length).fill(null)
  );
  const [submitted, setSubmitted] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(activeSet.durationMinutes * 60 - 15);

  useEffect(() => {
    setMode(initialMode);
    const nextId = initialMode === 'weekly' ? 'weekly-mega' : 'daily-14';
    const nextSet = QUIZ_SETS[nextId];
    setActiveSetId(nextId);
    setCurrentIdx(0);
    setAnswers(new Array(nextSet.questions.length).fill(null));
    setSubmitted(false);
    setShowReview(false);
    setSecondsLeft(nextSet.durationMinutes * 60 - 15);
  }, [initialMode]);

  // Real countdown timer while quiz is active
  useEffect(() => {
    if (submitted) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [submitted, activeSetId]);

  const formattedTimer = useMemo(() => {
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [secondsLeft]);

  const loadQuizSet = (setId: string, nextMode?: 'daily' | 'weekly', announce?: boolean) => {
    const set = QUIZ_SETS[setId];
    if (!set) return;
    setActiveSetId(setId);
    setMode(nextMode || set.mode);
    setCurrentIdx(0);
    setAnswers(new Array(set.questions.length).fill(null));
    setSubmitted(false);
    setShowReview(false);
    setSecondsLeft(set.durationMinutes * 60 - 15);
    if (announce) {
      showToast(`${set.title} ಪರೀಕ್ಷೆ ಲೋಡ್ ಆಗಿದೆ!`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectOption = (optionIdx: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIdx] = optionIdx;
      return next;
    });
  };

  const score = useMemo(() => {
    return activeSet.questions.reduce((acc, q, idx) => {
      return acc + (answers[idx] === q.correct ? 1 : 0);
    }, 0);
  }, [activeSet.questions, answers]);

  const accuracy = Math.round((score / activeSet.questions.length) * 100);

  const handleSubmitQuiz = async () => {
    setSubmitted(true);
    setShowReview(true);
    await saveTestAttempt({
      testTitle: activeSet.title,
      mode: activeSet.mode,
      score,
      total: activeSet.questions.length,
      accuracy,
    });
    showToast(`ಪರೀಕ್ಷೆ ಪೂರ್ಣಗೊಂಡಿದೆ! ನಿಮ್ಮ ಅಂಕ: ${score}/${activeSet.questions.length}`);
  };

  const currentQuestion = activeSet.questions[currentIdx];
  const progressPct = Math.round(((currentIdx + 1) / activeSet.questions.length) * 100);

  const scheduleSets = useMemo(() => {
    const list = [
      {
        id: 'set-13',
        examTokens: 'FDA SDA',
        label: 'FDA / SDA · ಸೆಟ್ 13',
        title: 'ಭಾರತೀಯ ಸಂವಿಧಾನ & ಪಂಚಾಯತ್ ರಾಜ್',
        meta: '25 ಪ್ರಶ್ನೆಗಳು · 20 ನಿಮಿಷ',
      },
      {
        id: 'set-12',
        examTokens: 'HSTR',
        label: 'HSTR · ಸೆಟ್ 12',
        title: 'ಬೋಧನಾ ವಿಧಾನ & ಶೈಕ್ಷಣಿಕ ಮನೋವಿಜ್ಞಾನ',
        meta: '25 ಪ್ರಶ್ನೆಗಳು · 20 ನಿಮಿಷ',
      },
      {
        id: 'daily-14',
        examTokens: 'HSTR FDA SDA',
        label: 'FDA / SDA · ಸೆಟ್ 14',
        title: 'ಸಾಮಾನ್ಯ ಜ್ಞಾನ ಮತ್ತು ಕನ್ನಡ ಸಾಹಿತ್ಯ',
        meta: '25 ಪ್ರಶ್ನೆಗಳು · 20 ನಿಮಿಷ',
      },
    ];
    return list.filter(
      (item) => examFilter === 'all' || item.examTokens.includes(examFilter)
    );
  }, [examFilter]);

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Mode Switcher & Category Filter */}
      <section aria-label="ಪರೀಕ್ಷಾ ಪ್ರಕಾರ ಆಯ್ಕೆ" className="flex flex-col gap-gutter-md">
        <div
          className="grid grid-cols-2 max-w-md rounded-full bg-light-surface-container p-gutter-xs gap-gutter-xs"
          role="tablist"
          aria-label="ದೈನಂದಿನ ಮತ್ತು ವಾರದ ಪರೀಕ್ಷೆ"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'daily'}
            onClick={() => loadQuizSet('daily-14', 'daily')}
            className={`rounded-full py-gutter-sm px-gutter-md font-label text-label-lg font-semibold transition-colors duration-150 whitespace-nowrap ${
              mode === 'daily'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            ದೈನಂದಿನ ಪರೀಕ್ಷೆ
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'weekly'}
            onClick={() => loadQuizSet('weekly-mega', 'weekly')}
            className={`rounded-full py-gutter-sm px-gutter-md font-label text-label-lg font-semibold transition-colors duration-150 whitespace-nowrap ${
              mode === 'weekly'
                ? 'bg-light-secondary text-light-on-secondary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            ವಾರದ ಪರೀಕ್ಷೆ
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="ಪರೀಕ್ಷಾ ವರ್ಗ">
          {(
            [
              { id: 'all', label: 'ಎಲ್ಲಾ' },
              { id: 'HSTR', label: 'HSTR' },
              { id: 'FDA', label: 'FDA' },
              { id: 'SDA', label: 'SDA' },
            ] as const
          ).map((chip) => {
            const active = examFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={active}
                onClick={() => setExamFilter(chip.id)}
                className={`inline-flex items-center justify-center rounded-full px-gutter-lg py-gutter-sm font-label text-label-md font-semibold transition-colors duration-150 whitespace-nowrap ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Responsive Split: Quiz Player Left + Schedule & Attempts Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Live Interactive Quiz Player */}
        <section aria-label="ಲೈವ್ ಪರೀಕ್ಷೆ" className="lg:col-span-7 flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col">
              <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
                {activeSet.title}
              </h2>
              <span className="font-label text-label-md text-light-on-surface-variant">
                {activeSet.subtitle}
              </span>
            </div>
            <div className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-lowest px-gutter-md py-gutter-xs border border-light-outline-variant/30 shrink-0">
              <span className="material-symbols-outlined text-[18px] text-light-tertiary" aria-hidden="true">
                timer
              </span>
              <span className="font-mono text-mono-md font-semibold text-light-on-surface tabular-nums">
                {formattedTimer}
              </span>
            </div>
          </div>

          {!submitted ? (
            <article className="w-full rounded-xl bg-light-surface-container-lowest p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md border border-light-outline-variant/25">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md font-semibold text-light-primary tabular-nums">
                  ಪ್ರಶ್ನೆ {currentIdx + 1} / {activeSet.questions.length}
                </span>
                <span className="font-label text-label-md font-semibold text-light-secondary">
                  {currentQuestion.tag}
                </span>
              </header>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                <div
                  className="h-full rounded-full bg-light-primary transition-all duration-200"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {/* Question Text */}
              <h3 className="font-title text-title-md lg:text-title-lg font-semibold text-light-on-surface">
                {currentQuestion.text}
              </h3>

              {/* Options List */}
              <div className="flex flex-col gap-gutter-sm" role="radiogroup" aria-label="ಉತ್ತರ ಆಯ್ಕೆಗಳು">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = answers[currentIdx] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full rounded-lg px-gutter-md py-gutter-md flex items-center gap-gutter-md text-left transition-colors duration-150 min-h-[48px] ${
                        isSelected
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full font-mono text-mono-md font-semibold flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-light-primary-container text-light-on-primary-container'
                            : 'bg-light-surface-container-lowest text-light-on-surface'
                        }`}
                      >
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span className="font-body text-body-md">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Action Footer */}
              <footer className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container text-light-on-surface px-gutter-lg py-gutter-sm font-label text-label-md font-semibold disabled:bg-light-surface-container-low disabled:text-light-on-surface-variant disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_back
                  </span>
                  <span>ಹಿಂದಿನದು</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (currentIdx < activeSet.questions.length - 1) {
                      setCurrentIdx((i) => i + 1);
                    } else {
                      handleSubmitQuiz();
                    }
                  }}
                  className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-sm font-label text-label-lg font-semibold transition-colors duration-150 hover:bg-light-primary-container whitespace-nowrap"
                >
                  <span>
                    {currentIdx === activeSet.questions.length - 1 ? 'ಪರೀಕ್ಷೆ ಮುಗಿಸಿ' : 'ಮುಂದಿನದು'}
                  </span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </footer>
            </article>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {/* Result Summary Card */}
              <article className="w-full rounded-xl bg-light-primary text-light-on-primary p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md font-semibold text-light-on-primary-container">
                      ಪರೀಕ್ಷಾ ಫಲಿತಾಂಶ
                    </span>
                    <h3 className="font-headline text-headline-md font-bold text-light-on-primary">
                      {accuracy >= 60 ? 'ಅಭಿನಂದನೆಗಳು!' : 'ಉತ್ತಮ ಪ್ರಯತ್ನ!'}
                    </h3>
                  </div>
                  <span className="font-display text-display-lg-mobile font-semibold text-light-on-primary tabular-nums">
                    {score}/{activeSet.questions.length}
                  </span>
                </header>
                <p className="font-body text-body-md text-light-on-primary-container tabular-nums">
                  ನಿಮ್ಮ ನಿಖರತೆ: {accuracy}% · ಸರಿ ಉತ್ತರಗಳೊಂದಿಗೆ ಅಭ್ಯಾಸ ಮುಂದುವರಿಸಿ.
                </p>
                <footer className="flex flex-wrap items-center justify-end gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setShowReview((v) => !v)}
                    className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container px-gutter-lg py-gutter-sm font-label text-label-md font-semibold whitespace-nowrap"
                  >
                    {showReview ? 'ವಿವರಣೆ ಮರೆಮಾಡಿ' : 'ಸರಿ ಉತ್ತರ ನೋಡಿ'}
                  </button>
                  <button
                    type="button"
                    onClick={() => loadQuizSet(activeSet.id)}
                    className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary px-gutter-xl py-gutter-sm font-label text-label-lg font-semibold whitespace-nowrap"
                  >
                    ಮತ್ತೆ ಬರೆಯಿರಿ
                  </button>
                </footer>
              </article>

              {/* Answer Key Review */}
              {showReview && (
                <div className="rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md border border-light-outline-variant/25">
                  <h4 className="font-title text-title-md font-semibold text-light-on-surface">
                    ಸರಿ ಉತ್ತರಗಳು ಮತ್ತು ವಿವರಣೆ
                  </h4>
                  <div className="flex flex-col divide-y divide-light-outline-variant/30">
                    {activeSet.questions.map((q, idx) => {
                      const userAns = answers[idx];
                      const isCorrect = userAns === q.correct;
                      return (
                        <div key={q.id} className="py-gutter-md first:pt-0 last:pb-0 flex flex-col gap-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-title text-body-md font-semibold text-light-on-surface">
                              {idx + 1}. {q.text}
                            </p>
                            <span
                              className={`font-label text-label-md font-semibold shrink-0 ${
                                isCorrect ? 'text-light-primary' : 'text-light-error'
                              }`}
                            >
                              {isCorrect ? 'ಸರಿ ✓' : 'ತಪ್ಪು ✕'}
                            </span>
                          </div>
                          <p className="font-body text-label-md text-light-primary font-semibold">
                            ಸರಿ ಉತ್ತರ: {q.options[q.correct]}
                          </p>
                          <p className="font-body text-body-md text-light-on-surface-variant">
                            {q.explanation}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Weekly Test & Recent Sets Schedule */}
        <section aria-label="ಮುಂಬರುವ ಮತ್ತು ಹಳೆಯ ಪರೀಕ್ಷೆಗಳು" className="lg:col-span-5 flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
              ವಾರದ &amp; ಹಳೆಯ ಪರೀಕ್ಷೆಗಳು
            </h2>
            <span className="font-label text-label-md font-semibold text-light-secondary tabular-nums">
              {scheduleSets.length} ಸೆಟ್‌ಗಳು
            </span>
          </div>

          {/* Weekly Test Highlight */}
          <article className="rounded-xl bg-light-secondary text-light-on-secondary p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md font-semibold text-light-on-secondary">
                ವಾರದ ಮಹಾ ಪರೀಕ್ಷೆ · ಭಾನುವಾರ
              </span>
              <span className="font-mono text-mono-md font-semibold text-light-on-secondary tabular-nums">
                100 Qs
              </span>
            </div>
            <h3 className="font-title text-title-md font-semibold text-light-on-secondary">
              HSTR, FDA &amp; SDA ಪೂರ್ಣ ಪಠ್ಯಕ್ರಮ
            </h3>
            <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
              <span className="font-body text-body-md text-light-on-secondary tabular-nums">
                ಬೆಳಿಗ್ಗೆ 10:00 · 90 ನಿಮಿಷ
              </span>
              <button
                type="button"
                onClick={registerWeeklyTest}
                className="inline-flex items-center justify-center rounded-full bg-light-surface-container-lowest text-light-secondary px-gutter-lg py-gutter-xs font-label text-label-md font-semibold whitespace-nowrap"
              >
                {weeklyRegistered ? 'ನೋಂದಾಯಿತ ✓' : 'ನೋಂದಾಯಿಸಿ'}
              </button>
            </div>
          </article>

          {/* Recent Daily Sets */}
          <div className="flex flex-col gap-gutter-sm">
            {scheduleSets.map((set) => (
              <article
                key={set.id}
                className="rounded-xl bg-light-surface-container-lowest p-gutter-lg flex items-center justify-between gap-gutter-md border border-light-outline-variant/25"
              >
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-md font-semibold text-light-primary">
                    {set.label}
                  </span>
                  <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                    {set.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                    {set.meta}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => loadQuizSet(set.id, 'daily', true)}
                  className="inline-flex items-center justify-center rounded-full bg-light-surface-container text-light-primary px-gutter-md py-gutter-sm font-label text-label-md font-semibold shrink-0 hover:bg-light-surface-container-high transition-colors whitespace-nowrap"
                >
                  ಬರೆಯಿರಿ
                </button>
              </article>
            ))}
          </div>

          {/* Recent Student Test History */}
          {testAttempts.length > 0 && (
            <div className="rounded-xl bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                ನಿಮ್ಮ ಇತ್ತೀಚಿನ ಅಭ್ಯಾಸ ಅಂಕಗಳು
              </h3>
              <div className="flex flex-col gap-gutter-xs">
                {testAttempts.slice(0, 4).map((att) => (
                  <div
                    key={att.id}
                    className="flex items-center justify-between gap-2 text-body-md py-1 border-b border-light-outline-variant/25 last:border-0"
                  >
                    <span className="text-light-on-surface truncate">{att.testTitle}</span>
                    <span className="font-mono text-mono-md font-semibold text-light-primary tabular-nums shrink-0">
                      {att.score}/{att.total} ({att.accuracy}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
