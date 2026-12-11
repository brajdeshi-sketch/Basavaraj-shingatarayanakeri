import React, { useMemo, useState } from 'react';
import { StudyNote } from '../types';
import { useAppData } from '../context/AppDataContext';
import { downloadStudySheet } from '../data/seedData';

const BUNDLE_PREVIEW = {
  title: 'HSTR & FDA/SDA ಸಂಪೂರ್ಣ ನೋಟ್ಸ್ ಪ್ಯಾಕ್',
  exam: 'HSTR & FDA/SDA',
  pages: 292,
  body:
    '1. ಕನ್ನಡ ಸಾಹಿತ್ಯ ಮತ್ತು ವ್ಯಾಕರಣ (48 ಪುಟಗಳು)\n2. ಬೋಧನಾ ವಿಧಾನ ಮತ್ತು ಮನೋವಿಜ್ಞಾನ (36 ಪುಟಗಳು)\n3. ಕರ್ನಾಟಕ ಇತಿಹಾಸ ಮತ್ತು ಭೂಗೋಳ (62 ಪುಟಗಳು)\n4. ಭಾರತೀಯ ಸಂವಿಧಾನ ಮತ್ತು ಅರ್ಥಶಾಸ್ತ್ರ (54 ಪುಟಗಳು)\n5. ಹಳೆಯ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು ಮತ್ತು ಕೀ ಉತ್ತರಗಳು',
};

export function NotesLibraryScreen() {
  const { notes, savedNoteIds, toggleBookmark, showToast } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'HSTR' | 'FDA' | 'SDA' | 'Navodaya' | 'saved'>('all');
  const [previewModal, setPreviewModal] = useState<{
    title: string;
    exam: string;
    pages: number;
    body: string;
  } | null>(null);

  const totalPages = useMemo(
    () => notes.reduce((acc, item) => acc + item.pages, 0),
    [notes]
  );

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes.filter((note) => {
      const isSaved = savedNoteIds.includes(note.id);
      const matchesCat =
        activeFilter === 'all' ||
        (activeFilter === 'saved' && isSaved) ||
        (activeFilter === 'Navodaya' &&
          (note.exam === 'ನವೋದಯ' || note.exam === 'ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ')) ||
        (activeFilter !== 'saved' &&
          activeFilter !== 'Navodaya' &&
          note.examTokens.toLowerCase().includes(activeFilter.toLowerCase()));
      const matchesSearch =
        !q ||
        note.title.toLowerCase().includes(q) ||
        note.description.toLowerCase().includes(q) ||
        note.exam.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [notes, savedNoteIds, activeFilter, searchQuery]);

  const handleDownloadNote = (note: StudyNote) => {
    downloadStudySheet(note.title, note.exam, note.pages, note.previewContent);
    showToast(`${note.title} (${note.sizeLabel}) PDF ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ...`);
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Searchbar */}
      <section aria-label="ನೋಟ್ಸ್ ಹುಡುಕಾಟ">
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="w-full flex items-center gap-gutter-sm rounded-full bg-light-surface-container-lowest px-gutter-lg py-gutter-sm border border-light-outline-variant/30"
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="ವಿಷಯ ಅಥವಾ PDF ನೋಟ್ಸ್ ಹುಡುಕಿ"
            placeholder="ವಿಷಯ ಅಥವಾ PDF ನೋಟ್ಸ್ ಹುಡುಕಿ..."
            className="w-full bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
          />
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

      {/* Whole Notes Featured Bundle Card */}
      <section aria-label="ಸಂಪೂರ್ಣ ನೋಟ್ಸ್ ಪ್ಯಾಕ್">
        <article className="w-full rounded-xl bg-light-primary text-light-on-primary p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
          <header className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md font-semibold text-light-on-primary-container">
                ಸಂಪೂರ್ಣ ಅಧ್ಯಯನ ಪ್ಯಾಕ್ · ಉಚಿತ
              </span>
              <h2 className="font-title text-title-lg lg:text-headline-md font-bold text-light-on-primary text-balance">
                HSTR &amp; FDA/SDA ಸಂಪೂರ್ಣ ನೋಟ್ಸ್
              </h2>
            </div>
            <span className="font-mono text-mono-md font-semibold tabular-nums text-light-on-primary-container shrink-0">
              {totalPages} ಪುಟ
            </span>
          </header>
          <p className="font-body text-body-md text-light-on-primary-container max-w-2xl">
            ಎಲ್ಲಾ ವಿಷಯಗಳ ಘಟಕವಾರು ನೋಟ್ಸ್, ಹಳೆಯ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು ಮತ್ತು ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನಗಳ PDF ಸಂಗ್ರಹ.
          </p>
          <footer className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={() => setPreviewModal(BUNDLE_PREVIEW)}
              className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container px-gutter-lg py-gutter-sm font-label text-label-md font-semibold hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                visibility
              </span>
              <span>ವಿಷಯ ನೋಡಿ</span>
            </button>
            <button
              type="button"
              onClick={() => {
                downloadStudySheet(
                  BUNDLE_PREVIEW.title,
                  BUNDLE_PREVIEW.exam,
                  totalPages,
                  BUNDLE_PREVIEW.body
                );
                showToast('ಸಂಪೂರ್ಣ ನೋಟ್ಸ್ PDF (25.6 MB) ಡೌನ್‌ಲೋಡ್ ಪ್ರಾರಂಭವಾಗಿದೆ...');
              }}
              className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary px-gutter-lg py-gutter-sm font-label text-label-lg font-semibold transition-transform duration-150 active:scale-95 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                download
              </span>
              <span>PDF ಪಡೆಯಿರಿ</span>
            </button>
          </footer>
        </article>
      </section>

      {/* Filter Chips + Subject Notes List */}
      <section aria-label="ವಿಷಯವಾರು ನೋಟ್ಸ್ ಪಟ್ಟಿ" className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
            ವಿಷಯವಾರು ನೋಟ್ಸ್
          </h2>
          <span className="font-label text-label-md font-semibold text-light-on-surface-variant tabular-nums">
            {filteredNotes.length} PDF ನೋಟ್ಸ್
          </span>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="ಪರೀಕ್ಷಾ ವರ್ಗ ಫಿಲ್ಟರ್">
          {(
            [
              { id: 'all', label: 'ಎಲ್ಲಾ' },
              { id: 'HSTR', label: 'HSTR' },
              { id: 'FDA', label: 'FDA' },
              { id: 'SDA', label: 'SDA' },
              { id: 'Navodaya', label: 'ನವೋದಯ' },
              { id: 'saved', label: `ಉಳಿಸಿದವು (${savedNoteIds.length})`, icon: 'bookmark' },
            ] as const
          ).map((chip) => {
            const active = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(chip.id)}
                className={`inline-flex items-center justify-center gap-gutter-xs rounded-full px-gutter-lg py-gutter-sm font-label text-label-md font-semibold transition-colors duration-150 whitespace-nowrap ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
                }`}
              >
                {'icon' in chip && chip.icon && (
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {chip.icon}
                  </span>
                )}
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>

        {/* Notes Cards Grid */}
        {filteredNotes.length === 0 ? (
          <div className="rounded-xl bg-light-surface-container-lowest p-gutter-xl text-center flex flex-col items-center gap-gutter-sm border border-light-outline-variant/25">
            <span className="material-symbols-outlined text-[32px] text-light-on-surface-variant" aria-hidden="true">
              menu_book
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {activeFilter === 'saved'
                ? 'ಇನ್ನೂ ಯಾವುದೇ ನೋಟ್ಸ್ ಉಳಿಸಲಾಗಿಲ್ಲ. ಬುಕ್‌ಮಾರ್ಕ್ ಐಕಾನ್ ಒತ್ತಿ ಉಳಿಸಿ.'
                : 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ನೋಟ್ಸ್ ಕಂಡುಬಂದಿಲ್ಲ.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {filteredNotes.map((note) => {
              const isSaved = savedNoteIds.includes(note.id);
              return (
                <article
                  key={note.id}
                  className="rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md border border-light-outline-variant/25"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <header className="flex items-start justify-between gap-gutter-sm">
                      <div className="flex flex-col gap-gutter-xs min-w-0">
                        <div className="flex items-center gap-gutter-sm text-label-md text-light-on-surface-variant tabular-nums">
                          <span className="font-semibold text-light-primary">{note.exam}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-mono-md">
                            {note.pages} ಪುಟ · {note.sizeLabel}
                          </span>
                        </div>
                        <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                          {note.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        aria-label={isSaved ? 'ಉಳಿಸಿದ ಪಟ್ಟಿಯಿಂದ ತೆಗೆಯಿರಿ' : 'ನೋಟ್ಸ್ ಉಳಿಸಿ'}
                        onClick={() => toggleBookmark(note.id)}
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container shrink-0 transition-colors hover:bg-light-surface-container-high ${
                          isSaved ? 'text-light-primary' : 'text-light-on-surface'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-[18px] ${isSaved ? 'icon-filled' : ''}`}
                          aria-hidden="true"
                        >
                          {isSaved ? 'bookmark' : 'bookmark_border'}
                        </span>
                      </button>
                    </header>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {note.description}
                    </p>
                  </div>

                  <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewModal({
                          title: note.title,
                          exam: note.exam,
                          pages: note.pages,
                          body: note.previewContent,
                        })
                      }
                      className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container text-light-on-surface px-gutter-lg py-gutter-sm font-label text-label-md font-semibold hover:bg-light-surface-container-high transition-colors whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        menu_book
                      </span>
                      <span>ಓದಿ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadNote(note)}
                      className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-md font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        download
                      </span>
                      <span>PDF</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* In-Screen Note Preview Modal */}
      {previewModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="notes-preview-title"
          className="fixed inset-0 z-50 bg-light-scrim/50 flex items-end sm:items-center justify-center p-gutter-md"
          onClick={() => setPreviewModal(null)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <h3 id="notes-preview-title" className="font-title text-title-lg font-semibold text-light-on-surface">
                {previewModal.title}
              </h3>
              <button
                type="button"
                aria-label="ಮುಚ್ಚಿ"
                onClick={() => setPreviewModal(null)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </header>
            <div className="rounded-lg bg-light-surface-container-low p-gutter-md">
              <p className="font-body text-body-md text-light-on-surface whitespace-pre-line">
                {previewModal.body}
              </p>
            </div>
            <footer className="flex items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  downloadStudySheet(
                    previewModal.title,
                    previewModal.exam,
                    previewModal.pages,
                    previewModal.body
                  );
                  showToast('PDF ಡೌನ್‌ಲೋಡ್ ಪ್ರಾರಂಭವಾಗಿದೆ...');
                  setPreviewModal(null);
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
