import React, { useState } from 'react';
import { useAppData } from '../context/AppDataContext';
import { ADMIN_EMAIL } from '../firebase';
import { ExamCategory, NoteType, ResultExamType } from '../types';

export function AdminPublishScreen() {
  const {
    user,
    isAdmin,
    signInWithGoogle,
    signOut,
    adminPublishedNotes,
    results,
    serviceRequests,
    publishNote,
    deleteNote,
    publishResult,
    deleteResult,
    updateServiceRequestStatus,
  } = useAppData();

  const [activeTab, setActiveTab] = useState<'notes' | 'results'>('notes');

  // Note Form State
  const [noteExam, setNoteExam] = useState<ExamCategory>('HSTR');
  const [noteTitle, setNoteTitle] = useState('');
  const [notePages, setNotePages] = useState('32');
  const [noteType, setNoteType] = useState<NoteType>('ಸಂಪೂರ್ಣ ನೋಟ್ಸ್');
  const [selectedPdfName, setSelectedPdfName] = useState('');
  const [publishingNote, setPublishingNote] = useState(false);

  // Result Form State
  const [resultExam, setResultExam] = useState<ResultExamType>('ದೈನಂದಿನ ಪರೀಕ್ಷೆ');
  const [resultTitle, setResultTitle] = useState('');
  const [resultTopScore, setResultTopScore] = useState('96 / 100');
  const [resultStudents, setResultStudents] = useState('420');
  const [resultTopper, setResultTopper] = useState('');
  const [publishingResult, setPublishingResult] = useState(false);

  const handlePublishNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim()) return;
    setPublishingNote(true);
    const ok = await publishNote({
      exam: noteExam,
      title: noteTitle,
      pages: Number(notePages) || 24,
      noteType,
      fileName: selectedPdfName || undefined,
    });
    setPublishingNote(false);
    if (ok) {
      setNoteTitle('');
      setSelectedPdfName('');
    }
  };

  const handlePublishResult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resultTitle.trim()) return;
    setPublishingResult(true);
    const ok = await publishResult({
      examType: resultExam,
      title: resultTitle,
      topScore: resultTopScore,
      totalStudents: Number(resultStudents) || 300,
      topperName: resultTopper || 'ಪ್ರಥಮ ರ್ಯಾಂಕ್',
    });
    setPublishingResult(false);
    if (ok) {
      setResultTitle('');
      setResultTopper('');
    }
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Admin Auth Gate Banner */}
      <section aria-label="ಅಡ್ಮಿನ್ ಲಾಗಿನ್ ಸ್ಥಿತಿ">
        <div className="rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border border-light-outline-variant/30">
          <div className="flex items-center gap-gutter-md min-w-0">
            <div
              className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                isAdmin
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-variant text-light-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                {isAdmin ? 'verified_user' : 'admin_panel_settings'}
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-md font-semibold text-light-primary">
                {isAdmin ? 'ಅಡ್ಮಿನ್ ದೃಢೀಕರಿಸಲಾಗಿದೆ' : 'ಅಡ್ಮಿನ್ ದೃಢೀಕರಣ'}
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {isAdmin
                  ? `${user?.email} — ನೀವು ಪ್ರಕಟಿಸುವ ನೋಟ್ಸ್ & ಫಲಿತಾಂಶಗಳು ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಲೈವ್ ಆಗುತ್ತವೆ.`
                  : `ನೋಟ್ಸ್ ಮತ್ತು ಫಲಿತಾಂಶಗಳನ್ನು ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಪ್ರಕಟಿಸಲು ${ADMIN_EMAIL} ಖಾತೆಯಿಂದ ಲಾಗಿನ್ ಆಗಿ.`}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            {user ? (
              <button
                type="button"
                onClick={signOut}
                className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container text-light-on-surface px-gutter-lg py-gutter-sm font-label text-label-md font-semibold hover:bg-light-surface-container-high whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  logout
                </span>
                <span>ಲಾಗ್ ಔಟ್</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={signInWithGoogle}
                className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-sm font-label text-label-lg font-semibold hover:bg-light-primary-container whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  login
                </span>
                <span>Google ಅಡ್ಮಿನ್ ಲಾಗಿನ್</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Mode Switcher: Add Notes vs Publish Result */}
      <section aria-label="ಅಡ್ಮಿನ್ ವಿಭಾಗ ಆಯ್ಕೆ">
        <div
          className="grid grid-cols-2 max-w-md rounded-full bg-light-surface-container p-gutter-xs gap-gutter-xs"
          role="tablist"
          aria-label="ನೋಟ್ಸ್ ಅಥವಾ ಫಲಿತಾಂಶ"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'notes'}
            onClick={() => setActiveTab('notes')}
            className={`rounded-full py-gutter-sm px-gutter-md font-label text-label-lg font-semibold transition-colors duration-150 whitespace-nowrap ${
              activeTab === 'notes'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            ನೋಟ್ಸ್ ಸೇರಿಸಿ
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'results'}
            onClick={() => setActiveTab('results')}
            className={`rounded-full py-gutter-sm px-gutter-md font-label text-label-lg font-semibold transition-colors duration-150 whitespace-nowrap ${
              activeTab === 'results'
                ? 'bg-light-secondary text-light-on-secondary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            ಫಲಿತಾಂಶ ಪ್ರಕಟಿಸಿ
          </button>
        </div>
      </section>

      {/* PANEL 1: ADD NOTES FORM & PUBLISHED NOTES LIST */}
      {activeTab === 'notes' && (
        <section aria-label="ಹೊಸ ನೋಟ್ಸ್ ಸೇರಿಸಿ" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <form
            onSubmit={handlePublishNote}
            className="lg:col-span-6 rounded-xl bg-light-surface-container-lowest p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md border border-light-outline-variant/25"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
                ಹೊಸ ನೋಟ್ಸ್ ಅಪ್‌ಲೋಡ್
              </h2>
              <span className="font-label text-label-md font-semibold text-light-primary">
                ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ
              </span>
            </div>

            {/* Exam Category */}
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="note-exam-select" className="font-label text-label-md font-semibold text-light-on-surface">
                ಪರೀಕ್ಷಾ ವರ್ಗ ಆಯ್ಕೆ ಮಾಡಿ
              </label>
              <select
                id="note-exam-select"
                value={noteExam}
                onChange={(e) => setNoteExam(e.target.value as ExamCategory)}
                className="w-full rounded-lg bg-light-surface-container-low border-0 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:ring-2 focus:ring-light-primary"
              >
                <option value="HSTR">HSTR ಪರೀಕ್ಷೆ</option>
                <option value="FDA / SDA">FDA / SDA ಪರೀಕ್ಷೆ</option>
                <option value="ನವೋದಯ">ನವೋದಯ ಶಾಲಾ ಪರೀಕ್ಷೆ</option>
                <option value="ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ">ಮೊರಾರ್ಜಿ ದೇಸಾಯಿ ಪರೀಕ್ಷೆ</option>
              </select>
            </div>

            {/* Note Title */}
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="note-title-input" className="font-label text-label-md font-semibold text-light-on-surface">
                ವಿಷಯದ ಶೀರ್ಷಿಕೆ
              </label>
              <input
                id="note-title-input"
                type="text"
                required
                minLength={2}
                maxLength={140}
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                placeholder="ಉದಾ: ನವೋದಯ ಗಣಿತ ಮಾದರಿ ಪ್ರಶ್ನೆಗಳು"
                className="w-full rounded-lg bg-light-surface-container-low border-0 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-2 focus:ring-light-primary"
              />
            </div>

            {/* Pages & Note Type */}
            <div className="grid grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="note-pages-input" className="font-label text-label-md font-semibold text-light-on-surface">
                  ಪುಟಗಳ ಸಂಖ್ಯೆ
                </label>
                <input
                  id="note-pages-input"
                  type="number"
                  min={1}
                  max={2000}
                  value={notePages}
                  onChange={(e) => setNotePages(e.target.value)}
                  className="w-full rounded-lg bg-light-surface-container-low border-0 px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface tabular-nums focus:ring-2 focus:ring-light-primary"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="note-type-select" className="font-label text-label-md font-semibold text-light-on-surface">
                  ನೋಟ್ಸ್ ಪ್ರಕಾರ
                </label>
                <select
                  id="note-type-select"
                  value={noteType}
                  onChange={(e) => setNoteType(e.target.value as NoteType)}
                  className="w-full rounded-lg bg-light-surface-container-low border-0 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:ring-2 focus:ring-light-primary"
                >
                  <option value="ಸಂಪೂರ್ಣ ನೋಟ್ಸ್">ಸಂಪೂರ್ಣ ನೋಟ್ಸ್</option>
                  <option value="ಪ್ರಶ್ನೆಪತ್ರಿಕೆ">ಹಳೆಯ ಪ್ರಶ್ನೆಪತ್ರಿಕೆ</option>
                </select>
              </div>
            </div>

            {/* PDF File Picker */}
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md font-semibold text-light-on-surface">
                PDF ಫೈಲ್ ಆಯ್ಕೆ
              </span>
              <label
                htmlFor="note-file-input"
                className="w-full rounded-lg bg-light-surface-container-low p-gutter-md flex items-center justify-between gap-gutter-md cursor-pointer hover:bg-light-surface-container transition-colors duration-150"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="material-symbols-outlined text-[22px] text-light-primary shrink-0" aria-hidden="true">
                    upload_file
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant truncate">
                    {selectedPdfName || 'PDF ಫೈಲ್ ಆಯ್ಕೆ ಮಾಡಿ...'}
                  </span>
                </div>
                <span className="font-label text-label-md font-semibold text-light-primary shrink-0">
                  ಆಯ್ಕೆ
                </span>
                <input
                  id="note-file-input"
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setSelectedPdfName(file.name);
                  }}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={publishingNote}
              className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-md font-label text-label-lg font-semibold transition-colors duration-150 hover:bg-light-primary-container disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                publish
              </span>
              <span>{publishingNote ? 'ಪ್ರಕಟಿಸಲಾಗುತ್ತಿದೆ...' : 'ನೋಟ್ಸ್ ಪ್ರಕಟಿಸಿ'}</span>
            </button>
          </form>

          {/* Recently Published Notes List */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
                ಪ್ರಕಟಿಸಿದ ನೋಟ್ಸ್
              </h2>
              <span className="font-label text-label-md font-semibold text-light-on-surface-variant tabular-nums">
                {adminPublishedNotes.length} ನೋಟ್ಸ್
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {adminPublishedNotes.map((note) => (
                <article
                  key={note.id}
                  className="rounded-xl bg-light-surface-container-lowest p-gutter-lg flex items-center justify-between gap-gutter-md border border-light-outline-variant/25"
                >
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <div className="flex items-center gap-gutter-sm text-label-md text-light-on-surface-variant tabular-nums">
                      <span className="font-semibold text-light-primary">{note.exam}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-mono-md">{note.pages} ಪುಟ</span>
                    </div>
                    <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                      {note.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    aria-label="ನೋಟ್ಸ್ ತೆಗೆದುಹಾಕಿ"
                    onClick={() => deleteNote(note.id, note.isFromFirestore)}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container text-light-error shrink-0 hover:bg-light-error-container transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      delete
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PANEL 2: PUBLISH RESULT FORM & PUBLISHED RESULTS LIST */}
      {activeTab === 'results' && (
        <section aria-label="ಫಲಿತಾಂಶ ಪ್ರಕಟಿಸಿ" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <form
            onSubmit={handlePublishResult}
            className="lg:col-span-6 rounded-xl bg-light-surface-container-lowest p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md border border-light-outline-variant/25"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
                ಪರೀಕ್ಷಾ ಫಲಿತಾಂಶ ಪ್ರಕಟಣೆ
              </h2>
              <span className="font-label text-label-md font-semibold text-light-secondary">
                ರ್ಯಾಂಕ್ ಪಟ್ಟಿ
              </span>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="result-exam-select" className="font-label text-label-md font-semibold text-light-on-surface">
                ಪರೀಕ್ಷೆ ಆಯ್ಕೆ
              </label>
              <select
                id="result-exam-select"
                value={resultExam}
                onChange={(e) => setResultExam(e.target.value as ResultExamType)}
                className="w-full rounded-lg bg-light-surface-container-low border-0 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:ring-2 focus:ring-light-primary"
              >
                <option value="ದೈನಂದಿನ ಪರೀಕ್ಷೆ">ದೈನಂದಿನ ಪರೀಕ್ಷೆ</option>
                <option value="ವಾರದ ಮಹಾ ಪರೀಕ್ಷೆ">ವಾರದ ಮಹಾ ಪರೀಕ್ಷೆ</option>
                <option value="ನವೋದಯ / ಮೊರಾರ್ಜಿ">ನವೋದಯ / ಮೊರಾರ್ಜಿ ಮಾದರಿ ಪರೀಕ್ಷೆ</option>
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="result-title-input" className="font-label text-label-md font-semibold text-light-on-surface">
                ಫಲಿತಾಂಶ ಶೀರ್ಷಿಕೆ
              </label>
              <input
                id="result-title-input"
                type="text"
                required
                minLength={2}
                maxLength={140}
                value={resultTitle}
                onChange={(e) => setResultTitle(e.target.value)}
                placeholder="ಉದಾ: ವಾರದ ಪರೀಕ್ಷೆ — ಸೆಟ್ 14 ಫಲಿತಾಂಶ"
                className="w-full rounded-lg bg-light-surface-container-low border-0 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-2 focus:ring-light-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="result-topscore-input" className="font-label text-label-md font-semibold text-light-on-surface">
                  ಗರಿಷ್ಠ ಅಂಕಗಳು
                </label>
                <input
                  id="result-topscore-input"
                  type="text"
                  maxLength={24}
                  value={resultTopScore}
                  onChange={(e) => setResultTopScore(e.target.value)}
                  className="w-full rounded-lg bg-light-surface-container-low border-0 px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface tabular-nums focus:ring-2 focus:ring-light-primary"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="result-students-input" className="font-label text-label-md font-semibold text-light-on-surface">
                  ಬರೆದ ವಿದ್ಯಾರ್ಥಿಗಳು
                </label>
                <input
                  id="result-students-input"
                  type="number"
                  min={1}
                  max={100000}
                  value={resultStudents}
                  onChange={(e) => setResultStudents(e.target.value)}
                  className="w-full rounded-lg bg-light-surface-container-low border-0 px-gutter-md py-gutter-sm font-mono text-mono-md text-light-on-surface tabular-nums focus:ring-2 focus:ring-light-primary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="result-topper-input" className="font-label text-label-md font-semibold text-light-on-surface">
                ಪ್ರಥಮ ಸ್ಥಾನ (ವಿದ್ಯಾರ್ಥಿ ಹೆಸರು)
              </label>
              <input
                id="result-topper-input"
                type="text"
                maxLength={100}
                value={resultTopper}
                onChange={(e) => setResultTopper(e.target.value)}
                placeholder="ಉದಾ: ರಮೇಶ್ ಕುಮಾರ್ (ಧಾರವಾಡ)"
                className="w-full rounded-lg bg-light-surface-container-low border-0 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-2 focus:ring-light-primary"
              />
            </div>

            <button
              type="submit"
              disabled={publishingResult}
              className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-secondary text-light-on-secondary px-gutter-xl py-gutter-md font-label text-label-lg font-semibold transition-opacity duration-150 hover:opacity-90 disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                leaderboard
              </span>
              <span>{publishingResult ? 'ಪ್ರಕಟಿಸಲಾಗುತ್ತಿದೆ...' : 'ಫಲಿತಾಂಶ ಪ್ರಕಟಿಸಿ'}</span>
            </button>
          </form>

          {/* Published Results List */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
                ಪ್ರಕಟಿಸಿದ ಫಲಿತಾಂಶಗಳು
              </h2>
              <span className="font-label text-label-md font-semibold text-light-on-surface-variant tabular-nums">
                {results.length} ಫಲಿತಾಂಶ
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {results.map((res) => (
                <article
                  key={res.id}
                  className="rounded-xl bg-light-surface-container-lowest p-gutter-lg flex items-center justify-between gap-gutter-md border border-light-outline-variant/25"
                >
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <div className="flex items-center gap-gutter-sm text-label-md tabular-nums">
                      <span className="font-semibold text-light-secondary">{res.examType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-mono-md font-semibold text-light-primary">
                        {res.topScore}
                      </span>
                    </div>
                    <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                      {res.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                      {res.totalStudents} ವಿದ್ಯಾರ್ಥಿಗಳು · ಪ್ರಥಮ: {res.topperName}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="ಫಲಿತಾಂಶ ತೆಗೆದುಹಾಕಿ"
                    onClick={() => deleteResult(res.id, res.isFromFirestore)}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container text-light-error shrink-0 hover:bg-light-error-container transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      delete
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Admin Service Requests Queue */}
      {isAdmin && serviceRequests.length > 0 && (
        <section aria-label="ವಿದ್ಯಾರ್ಥಿ ಸೇವಾ ವಿನಂತಿಗಳು" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
              ಬಂದಿರುವ ಸೇವಾ ವಿನಂತಿಗಳು
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              {serviceRequests.length} ವಿನಂತಿ
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {serviceRequests.map((req) => (
              <div
                key={req.id}
                className="rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-sm border border-light-outline-variant/25"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                      {req.serviceTitle}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {req.applicantName} · {req.createdAtLabel}
                    </p>
                  </div>
                  <select
                    aria-label="ವಿನಂತಿ ಸ್ಥಿತಿ"
                    value={req.status}
                    onChange={(e) =>
                      updateServiceRequestStatus(
                        req.id,
                        e.target.value as 'pending' | 'in_progress' | 'completed'
                      )
                    }
                    className="rounded-full bg-light-surface-container border-0 px-3 py-1 font-label text-label-md font-semibold text-light-primary focus:ring-2 focus:ring-light-primary"
                  >
                    <option value="pending">ಬಾಕಿ ಇದೆ</option>
                    <option value="in_progress">ಪ್ರಗತಿಯಲ್ಲಿದೆ</option>
                    <option value="completed">ಪೂರ್ಣಗೊಂಡಿದೆ</option>
                  </select>
                </div>
                {req.notes && (
                  <p className="font-body text-body-md text-light-on-surface-variant bg-light-surface-container-low rounded-lg p-gutter-sm">
                    {req.notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
