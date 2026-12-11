import React, { useMemo, useRef, useState } from 'react';
import { useAppData } from '../context/AppDataContext';
import { MENTOR_INFO } from '../data/seedData';

export function ResultsRankScreen() {
  const { rankBoard, results, showToast } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'HSTR' | 'FDA' | 'Navodaya'>('all');
  const rankListRef = useRef<HTMLDivElement | null>(null);

  const featuredResult = results[0];

  const filteredRanks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rankBoard.filter((item) => {
      const matchesCat =
        activeCategory === 'all' ||
        item.examTokens.toLowerCase().includes(activeCategory.toLowerCase());
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.examLabel.toLowerCase().includes(q) ||
        item.scoreLabel.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [rankBoard, activeCategory, searchQuery]);

  const getRankBadgeClass = (rank: number) => {
    if (rank === 1) return 'bg-light-primary text-light-on-primary';
    if (rank === 2) return 'bg-light-secondary-container text-light-on-secondary-container';
    if (rank === 3) return 'bg-light-surface-variant text-light-primary';
    return 'bg-light-surface-container text-light-on-surface';
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Searchbar */}
      <section aria-label="ಫಲಿತಾಂಶ ಹುಡುಕಾಟ">
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="w-full flex items-center gap-gutter-sm rounded-full bg-light-surface-container-lowest px-gutter-lg py-gutter-sm border border-light-outline-variant/30"
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="ವಿದ್ಯಾರ್ಥಿ ಹೆಸರು ಅಥವಾ ಪರೀಕ್ಷೆ ಹುಡುಕಿ"
            placeholder="ವಿದ್ಯಾರ್ಥಿ ಹೆಸರು ಅಥವಾ ಪರೀಕ್ಷೆ ಹುಡುಕಿ..."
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

      {/* Main Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Featured Highlight + Mentor Attribution */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
          {/* Featured Latest Result Highlight */}
          <section aria-label="ಇತ್ತೀಚಿನ ಪ್ರಮುಖ ಫಲಿತಾಂಶ">
            <article className="w-full rounded-xl bg-light-primary text-light-on-primary p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
              <header className="flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md font-semibold text-light-on-primary-container">
                    {featuredResult?.examType || 'ವಾರದ ಮಹಾ ಪರೀಕ್ಷೆ'} · ಫಲಿತಾಂಶ ಪ್ರಕಟ
                  </span>
                  <h2 className="font-title text-title-lg font-semibold text-light-on-primary text-balance">
                    {featuredResult?.title || 'HSTR & FDA/SDA ಭಾನುವಾರ ಫಲಿತಾಂಶ'}
                  </h2>
                </div>
                <span className="font-mono text-mono-md font-semibold tabular-nums text-light-on-primary-container shrink-0">
                  {featuredResult?.topScore || '96/100'}
                </span>
              </header>
              <p className="font-body text-body-md text-light-on-primary-container tabular-nums">
                ಪ್ರಥಮ ಸ್ಥಾನ: {featuredResult?.topperName || 'ಕಾವ್ಯಾ ಎಸ್. (ಧಾರವಾಡ)'} · ಒಟ್ಟು{' '}
                {featuredResult?.totalStudents || 420} ವಿದ್ಯಾರ್ಥಿಗಳು ಪರೀಕ್ಷೆ ಬರೆದಿದ್ದಾರೆ.
              </p>
              <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => {
                    rankListRef.current?.scrollIntoView({ behavior: 'smooth' });
                    showToast('ನಿಮ್ಮ ಹೆಸರು ಹುಡುಕಲು ಮೇಲಿನ ಹುಡುಕಾಟ ಪಟ್ಟಿಯನ್ನು ಬಳಸಿ.');
                  }}
                  className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary px-gutter-xl py-gutter-sm font-label text-label-lg font-semibold whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    emoji_events
                  </span>
                  <span>ಟಾಪರ್ಸ್ ನೋಡಿ</span>
                </button>
              </footer>
            </article>
          </section>

          {/* Editor & Mentor Attribution */}
          <section aria-label="ಸಂಪಾದಕರು ಮತ್ತು ಮಾರ್ಗದರ್ಶಕರು">
            <div className="rounded-xl bg-light-surface-container-low p-gutter-lg flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-label text-label-md font-semibold text-light-primary">
                  {MENTOR_INFO.role}
                </span>
                <p className="font-title text-title-md font-semibold text-light-on-surface">
                  {MENTOR_INFO.name}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  {MENTOR_INFO.phone} · {MENTOR_INFO.email}
                </p>
              </div>
              <a
                href={`tel:${MENTOR_INFO.phone}`}
                aria-label={`ಕರೆ ಮಾಡಿ ${MENTOR_INFO.phone}`}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary text-light-on-primary shrink-0 hover:bg-light-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  call
                </span>
              </a>
            </div>
          </section>
        </div>

        {/* Right: Category Filter Chips + State-level Leaderboard */}
        <section
          ref={rankListRef}
          aria-label="ರಾಜ್ಯ ಮಟ್ಟದ ರ್ಯಾಂಕ್ ಪಟ್ಟಿ"
          className="lg:col-span-7 flex flex-col gap-gutter-md"
        >
          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="ಪರೀಕ್ಷಾ ವರ್ಗ">
            {(
              [
                { id: 'all', label: 'ಎಲ್ಲಾ' },
                { id: 'HSTR', label: 'HSTR' },
                { id: 'FDA', label: 'FDA / SDA' },
                { id: 'Navodaya', label: 'ನವೋದಯ' },
              ] as const
            ).map((chip) => {
              const active = activeCategory === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(chip.id)}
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

          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
              ರಾಜ್ಯ ಮಟ್ಟದ ರ್ಯಾಂಕ್ ಪಟ್ಟಿ
            </h2>
            <span className="font-label text-label-md font-semibold text-light-on-surface-variant tabular-nums">
              {filteredRanks.length} ವಿದ್ಯಾರ್ಥಿಗಳು
            </span>
          </div>

          {filteredRanks.length === 0 ? (
            <div className="rounded-xl bg-light-surface-container-lowest p-gutter-xl text-center text-body-md text-light-on-surface-variant border border-light-outline-variant/25">
              ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ರ್ಯಾಂಕ್ ವಿವರ ಕಂಡುಬಂದಿಲ್ಲ.
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-sm">
              {filteredRanks.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl bg-light-surface-container-lowest p-gutter-lg flex items-center justify-between gap-gutter-md border border-light-outline-variant/25"
                >
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <span
                      className={`w-9 h-9 rounded-full font-mono text-mono-md font-semibold flex items-center justify-center shrink-0 tabular-nums ${getRankBadgeClass(
                        item.rank
                      )}`}
                    >
                      {item.rank}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                        {item.name}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {item.examLabel}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`font-mono text-mono-md font-semibold tabular-nums shrink-0 ${
                      item.rank <= 3 ? 'text-light-primary' : 'text-light-on-surface'
                    }`}
                  >
                    {item.scoreLabel}
                  </span>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
