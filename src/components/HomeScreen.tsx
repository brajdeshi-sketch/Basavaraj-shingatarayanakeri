import React, { useMemo, useState } from 'react';
import { ScreenId, StudyNote } from '../types';
import { useAppData } from '../context/AppDataContext';
import { CENTER_SERVICES, MENTOR_INFO, downloadStudySheet } from '../data/seedData';

interface HomeScreenProps {
  onNavigate: (screen: ScreenId, options?: { testMode?: 'daily' | 'weekly' }) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const {
    notes,
    savedNoteIds,
    toggleBookmark,
    weeklyRegistered,
    registerWeeklyTest,
    showToast,
  } = useAppData();

  const [searchQuery, setSearchQuery] = useState('');
  const [testTab, setTestTab] = useState<'daily' | 'weekly'>('daily');
  const [noteFilter, setNoteFilter] = useState<'all' | 'HSTR' | 'FDA' | 'SDA'>('all');
  const [previewNote, setPreviewNote] = useState<StudyNote | null>(null);

  const featuredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes
      .filter((note) => {
        const matchesExam =
          noteFilter === 'all' ||
          note.examTokens.toLowerCase().includes(noteFilter.toLowerCase()) ||
          note.exam.toLowerCase().includes(noteFilter.toLowerCase());
        const matchesSearch =
          !q ||
          note.title.toLowerCase().includes(q) ||
          note.exam.toLowerCase().includes(q) ||
          note.description.toLowerCase().includes(q);
        return matchesExam && matchesSearch;
      })
      .slice(0, 6);
  }, [notes, noteFilter, searchQuery]);

  const homeServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CENTER_SERVICES.filter((s) => s.featuredOnHome);
    if (!q) return list;
    return CENTER_SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q) ||
        s.searchTokens.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [searchQuery]);

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Searchbar */}
      <section aria-label="ಹುಡುಕಾಟ">
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="w-full flex items-center gap-gutter-sm rounded-full bg-light-surface-container-lowest px-gutter-lg py-gutter-sm border border-light-outline-variant/30"
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="ನೋಟ್ಸ್, ಪರೀಕ್ಷೆ ಅಥವಾ ಸೇವೆ ಹುಡುಕಿ"
            placeholder="ನೋಟ್ಸ್, ಪರೀಕ್ಷೆ ಅಥವಾ ಸೇವೆ ಹುಡುಕಿ..."
            className="w-full bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ"
              onClick={() => setSearchQuery('')}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-light-surface-container shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                close
              </span>
            </button>
          )}
          <button
            type="submit"
            aria-label="ಹುಡುಕಿ"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-on-primary shrink-0 transition-colors duration-150 hover:bg-light-primary-container"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              search
            </span>
          </button>
        </form>
      </section>

      {/* Main Responsive Grid: Single column on mobile, 12-col split on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left / Primary Column */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
          {/* Quick 2x2 Pillar Grid */}
          <section aria-label="ಮುಖ್ಯ ವಿಭಾಗಗಳು" className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
                ಮುಖ್ಯ ಸೌಲಭ್ಯಗಳು
              </h2>
              <span className="font-label text-label-md font-semibold text-light-primary">
                ಎಲ್ಲರಿಗೂ ಉಚಿತ
              </span>
            </div>

            <div className="grid grid-cols-2 items-stretch gap-gutter-md">
              {/* Pillar 1: Whole Notes */}
              <button
                type="button"
                onClick={() => onNavigate('notes')}
                className="h-full text-left rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md transition-all duration-150 hover:bg-light-surface-container-low active:scale-[0.98] border border-light-outline-variant/25"
              >
                <div className="w-10 h-10 rounded-md bg-light-surface-variant text-light-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    menu_book
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                    ಸಂಪೂರ್ಣ ನೋಟ್ಸ್
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    HSTR, FDA &amp; SDA PDF
                  </p>
                </div>
              </button>

              {/* Pillar 2: Daily Test */}
              <button
                type="button"
                onClick={() => onNavigate('tests', { testMode: 'daily' })}
                className="h-full text-left rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md transition-all duration-150 hover:bg-light-surface-container-low active:scale-[0.98] border border-light-outline-variant/25"
              >
                <div className="w-10 h-10 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    quiz
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                    ದೈನಂದಿನ ಪರೀಕ್ಷೆ
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    ಪ್ರತಿದಿನ 25 ಪ್ರಶ್ನೆಗಳು
                  </p>
                </div>
              </button>

              {/* Pillar 3: Weekly Test */}
              <button
                type="button"
                onClick={() => onNavigate('tests', { testMode: 'weekly' })}
                className="h-full text-left rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md transition-all duration-150 hover:bg-light-surface-container-low active:scale-[0.98] border border-light-outline-variant/25"
              >
                <div className="w-10 h-10 rounded-md bg-light-surface-container-high text-light-tertiary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    event_available
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                    ವಾರದ ಪರೀಕ್ಷೆ
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    ಭಾನುವಾರ 100 ಅಂಕಗಳು
                  </p>
                </div>
              </button>

              {/* Pillar 4: Net Center Services */}
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="h-full text-left rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md transition-all duration-150 hover:bg-light-surface-container-low active:scale-[0.98] border border-light-outline-variant/25"
              >
                <div className="w-10 h-10 rounded-md bg-light-surface-variant text-light-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    computer
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                    ನೆಟ್ ಸೆಂಟರ್ ಸೇವೆ
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    ಆನ್‌ಲೈನ್ ಅರ್ಜಿ &amp; ಪ್ರಿಂಟ್
                  </p>
                </div>
              </button>
            </div>
          </section>

          {/* Featured HSTR & FDA-SDA Notes */}
          <section id="notes-section" aria-label="HSTR ಮತ್ತು FDA/SDA ನೋಟ್ಸ್" className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
                HSTR &amp; FDA/SDA ನೋಟ್ಸ್
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('notes')}
                className="font-label text-label-md font-semibold text-light-primary hover:underline tabular-nums"
              >
                ಎಲ್ಲಾ {notes.length} ನೋಟ್ಸ್ ನೋಡಿ
              </button>
            </div>

            {/* Filter Chips */}
            <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="ಪರೀಕ್ಷಾ ವರ್ಗ">
              {(
                [
                  { id: 'all', label: 'ಎಲ್ಲಾ' },
                  { id: 'HSTR', label: 'HSTR' },
                  { id: 'FDA', label: 'FDA' },
                  { id: 'SDA', label: 'SDA' },
                ] as const
              ).map((chip) => {
                const active = noteFilter === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setNoteFilter(chip.id)}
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

            {/* Subject Notes List */}
            <div className="flex flex-col gap-gutter-md">
              {featuredNotes.length === 0 ? (
                <div className="rounded-xl bg-light-surface-container-lowest p-gutter-xl text-center text-body-md text-light-on-surface-variant border border-light-outline-variant/25">
                  ಹುಡುಕಾಟಕ್ಕೆ ಸರಿಹೊಂದುವ ನೋಟ್ಸ್ ಕಂಡುಬಂದಿಲ್ಲ.
                </div>
              ) : (
                featuredNotes.map((note) => {
                  const isSaved = savedNoteIds.includes(note.id);
                  return (
                    <article
                      key={note.id}
                      className="rounded-xl bg-light-surface-container-lowest p-gutter-lg flex items-center justify-between gap-gutter-md border border-light-outline-variant/25"
                    >
                      <div className="flex flex-col gap-gutter-xs min-w-0">
                        <div className="flex items-center gap-gutter-sm text-label-md text-light-on-surface-variant tabular-nums">
                          <span className="font-semibold text-light-primary">{note.exam}</span>
                          <span aria-hidden="true">·</span>
                          <span>{note.pages} ಪುಟಗಳು</span>
                        </div>
                        <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                          {note.title}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {note.noteType} · {note.sizeLabel}
                        </p>
                      </div>
                      <div className="flex items-center gap-gutter-xs shrink-0">
                        <button
                          type="button"
                          aria-label={isSaved ? 'ಉಳಿಸಿದ ಪಟ್ಟಿಯಿಂದ ತೆಗೆಯಿರಿ' : 'ನೋಟ್ಸ್ ಉಳಿಸಿ'}
                          onClick={() => toggleBookmark(note.id)}
                          className={`inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container transition-colors duration-150 hover:bg-light-surface-container-high ${
                            isSaved ? 'text-light-primary' : 'text-light-on-surface'
                          }`}
                        >
                          <span
                            className={`material-symbols-outlined text-[20px] ${isSaved ? 'icon-filled' : ''}`}
                            aria-hidden="true"
                          >
                            {isSaved ? 'bookmark' : 'bookmark_border'}
                          </span>
                        </button>
                        <button
                          type="button"
                          aria-label="ನೋಟ್ಸ್ ಓದಿ"
                          onClick={() => setPreviewNote(note)}
                          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary text-light-on-primary transition-colors duration-150 hover:bg-light-primary-container"
                        >
                          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                            arrow_forward
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </section>
        </div>

        {/* Right / Secondary Column */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
          {/* Switchable Daily & Weekly Test Card */}
          <section id="test-section" aria-label="ದೈನಂದಿನ ಮತ್ತು ವಾರದ ಪರೀಕ್ಷೆ" className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
                ಇಂದಿನ ಅಭ್ಯಾಸ ಪರೀಕ್ಷೆ
              </h2>
              <div
                className="inline-flex items-center rounded-full bg-light-surface-container p-gutter-xs gap-gutter-xs"
                role="tablist"
                aria-label="ಪರೀಕ್ಷೆ ಪ್ರಕಾರ"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={testTab === 'daily'}
                  onClick={() => setTestTab('daily')}
                  className={`rounded-full px-gutter-md py-gutter-xs font-label text-label-md font-semibold transition-colors duration-150 whitespace-nowrap ${
                    testTab === 'daily'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  ದೈನಂದಿನ
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={testTab === 'weekly'}
                  onClick={() => setTestTab('weekly')}
                  className={`rounded-full px-gutter-md py-gutter-xs font-label text-label-md font-semibold transition-colors duration-150 whitespace-nowrap ${
                    testTab === 'weekly'
                      ? 'bg-light-secondary text-light-on-secondary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  ವಾರದ
                </button>
              </div>
            </div>

            {testTab === 'daily' ? (
              <article className="w-full rounded-xl bg-light-primary text-light-on-primary p-gutter-lg flex flex-col gap-gutter-md">
                <header className="flex items-start justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md font-semibold text-light-on-primary-container">
                      ದೈನಂದಿನ ಪರೀಕ್ಷೆ · ಸೆಟ್ 14
                    </span>
                    <h3 className="font-title text-title-lg font-semibold text-light-on-primary text-balance">
                      FDA &amp; SDA ಸಾಮಾನ್ಯ ಜ್ಞಾನ ಮತ್ತು ಕನ್ನಡ
                    </h3>
                  </div>
                  <span className="font-mono text-mono-md font-semibold tabular-nums text-light-on-primary-container shrink-0">
                    25 Qs
                  </span>
                </header>
                <p className="font-body text-body-md text-light-on-primary-container">
                  ಸಮಯ: 20 ನಿಮಿಷ · ಪರೀಕ್ಷೆ ಮುಗಿದ ತಕ್ಷಣ ಸರಿ ಉತ್ತರಗಳು ಮತ್ತು ಅಂಕಗಳು ಲಭ್ಯ.
                </p>
                <footer className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
                  <span className="font-label text-label-md text-light-on-primary-container tabular-nums">
                    1,240 ವಿದ್ಯಾರ್ಥಿಗಳು ಬರೆದಿದ್ದಾರೆ
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('tests', { testMode: 'daily' })}
                    className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary px-gutter-lg py-gutter-sm font-label text-label-lg font-semibold transition-transform duration-150 active:scale-95 shrink-0 whitespace-nowrap"
                  >
                    ಪರೀಕ್ಷೆ ಆರಂಭಿಸಿ
                  </button>
                </footer>
              </article>
            ) : (
              <article className="w-full rounded-xl bg-light-secondary text-light-on-secondary p-gutter-lg flex flex-col gap-gutter-md">
                <header className="flex items-start justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md font-semibold text-light-secondary-container">
                      ವಾರದ ಮಹಾ ಪರೀಕ್ಷೆ · ಭಾನುವಾರ
                    </span>
                    <h3 className="font-title text-title-lg font-semibold text-light-on-secondary text-balance">
                      HSTR &amp; FDA/SDA ಪೂರ್ಣ ಪಠ್ಯಕ್ರಮ ಪರೀಕ್ಷೆ
                    </h3>
                  </div>
                  <span className="font-mono text-mono-md font-semibold tabular-nums text-light-secondary-container shrink-0">
                    100 Qs
                  </span>
                </header>
                <p className="font-body text-body-md text-light-secondary-container">
                  ಸಮಯ: 90 ನಿಮಿಷ · ರಾಜ್ಯ ಮಟ್ಟದ ರ್ಯಾಂಕ್ ಪಟ್ಟಿ ಮತ್ತು ಸಂಪೂರ್ಣ ವಿವರಣೆ.
                </p>
                <footer className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
                  <span className="font-label text-label-md text-light-secondary-container tabular-nums">
                    ಭಾನುವಾರ ಬೆಳಿಗ್ಗೆ 10:00 ಕ್ಕೆ
                  </span>
                  <button
                    type="button"
                    onClick={registerWeeklyTest}
                    className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container-lowest text-light-secondary px-gutter-lg py-gutter-sm font-label text-label-lg font-semibold transition-transform duration-150 active:scale-95 shrink-0 whitespace-nowrap"
                  >
                    {weeklyRegistered ? 'ನೋಂದಾಯಿತ ✓' : 'ನೋಂದಾಯಿಸಿ'}
                  </button>
                </footer>
              </article>
            )}
          </section>

          {/* Raj Net Center Services */}
          <section id="services-section" aria-label="ರಾಜ್ ನೆಟ್ ಸೆಂಟರ್ ಸೇವೆಗಳು" className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
                ರಾಜ್ ನೆಟ್ ಸೆಂಟರ್ ಸೇವೆಗಳು
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="font-label text-label-md font-semibold text-light-secondary hover:underline"
              >
                ಎಲ್ಲಾ ಸೇವೆಗಳು
              </button>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {homeServices.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="w-full text-left rounded-xl bg-light-surface-container-low p-gutter-lg flex items-center justify-between gap-gutter-md transition-colors duration-150 hover:bg-light-surface-container"
                >
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <div className="w-10 h-10 rounded-md bg-light-surface-container-lowest text-light-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        {srv.icon}
                      </span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                        {srv.title}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {srv.shortDesc}
                      </p>
                    </div>
                  </div>
                  <span
                    className="material-symbols-outlined text-light-on-surface-variant text-[20px] shrink-0"
                    aria-hidden="true"
                  >
                    chevron_right
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Editor & Mentor Contact Card */}
          <section aria-label="ಸಂಪಾದಕರು ಮತ್ತು ಮಾರ್ಗದರ್ಶಕರು">
            <article className="rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md border border-light-outline-variant/25">
              <header className="flex items-center gap-gutter-md">
                <div className="w-11 h-11 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    person
                  </span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-md font-semibold text-light-primary">
                    {MENTOR_INFO.role}
                  </span>
                  <h2 className="font-title text-title-md font-semibold text-light-on-surface">
                    {MENTOR_INFO.name}
                  </h2>
                </div>
              </header>
              <div className="flex flex-col gap-gutter-xs rounded-lg bg-light-surface-container-low p-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-[18px] text-light-primary shrink-0" aria-hidden="true">
                    call
                  </span>
                  <span className="font-mono text-mono-md font-semibold text-light-on-surface tabular-nums">
                    {MENTOR_INFO.phone}
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-[18px] text-light-secondary shrink-0" aria-hidden="true">
                    mail
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">
                    {MENTOR_INFO.email}
                  </span>
                </div>
              </div>
              <footer className="flex items-center justify-end gap-gutter-sm">
                <a
                  href={`mailto:${MENTOR_INFO.email}`}
                  className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container text-light-on-surface px-gutter-lg py-gutter-sm font-label text-label-md font-semibold hover:bg-light-surface-container-high transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    mail
                  </span>
                  <span>ಇಮೇಲ್</span>
                </a>
                <a
                  href={`tel:${MENTOR_INFO.phone}`}
                  className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-md font-semibold hover:bg-light-primary-container transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    call
                  </span>
                  <span>ಕರೆ ಮಾಡಿ</span>
                </a>
              </footer>
            </article>
          </section>
        </div>
      </div>

      {/* Note Preview Modal */}
      {previewNote && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="home-preview-title"
          className="fixed inset-0 z-50 bg-light-scrim/50 flex items-end sm:items-center justify-center p-gutter-md"
          onClick={() => setPreviewNote(null)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <h3 id="home-preview-title" className="font-title text-title-lg font-semibold text-light-on-surface">
                {previewNote.title}
              </h3>
              <button
                type="button"
                aria-label="ಮುಚ್ಚಿ"
                onClick={() => setPreviewNote(null)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container text-light-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </header>
            <p className="font-label text-label-md text-light-primary tabular-nums">
              {previewNote.exam} · {previewNote.pages} ಪುಟಗಳು · {previewNote.sizeLabel}
            </p>
            <div className="rounded-lg bg-light-surface-container-low p-gutter-md">
              <p className="font-body text-body-md text-light-on-surface whitespace-pre-line">
                {previewNote.previewContent}
              </p>
            </div>
            <footer className="flex items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  downloadStudySheet(
                    previewNote.title,
                    previewNote.exam,
                    previewNote.pages,
                    previewNote.previewContent
                  );
                  showToast(`${previewNote.title} (${previewNote.sizeLabel}) ಡೌನ್‌ಲೋಡ್ ಪ್ರಾರಂಭವಾಗಿದೆ...`);
                  setPreviewNote(null);
                }}
                className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-sm font-label text-label-lg font-semibold hover:bg-light-primary-container"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  download
                </span>
                <span>PDF ಡೌನ್‌ಲೋಡ್</span>
              </button>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
