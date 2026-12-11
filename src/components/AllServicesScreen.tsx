import React, { useMemo, useState } from 'react';
import { CENTER_SERVICES, MENTOR_INFO } from '../data/seedData';
import { CenterService, ServiceCategory } from '../types';
import { useAppData } from '../context/AppDataContext';

const STATUS_LABELS: Record<'pending' | 'in_progress' | 'completed', string> = {
  pending: 'ವಿನಂತಿ ಸ್ವೀಕೃತ',
  in_progress: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
  completed: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
};

export function AllServicesScreen() {
  const { user, serviceRequests, submitServiceRequest } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | ServiceCategory>('all');

  const [checklistModal, setChecklistModal] = useState<CenterService | null>(null);
  const [applyModal, setApplyModal] = useState<CenterService | null>(null);
  const [applicantName, setApplicantName] = useState(user?.displayName || '');
  const [requestNotes, setRequestNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CENTER_SERVICES.filter((srv) => {
      const matchesCat = activeCategory === 'all' || srv.category === activeCategory;
      const matchesSearch =
        !q ||
        srv.title.toLowerCase().includes(q) ||
        srv.fullDesc.toLowerCase().includes(q) ||
        srv.searchTokens.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const openApplyModal = (srv: CenterService) => {
    setChecklistModal(null);
    setApplicantName(user?.displayName || '');
    setRequestNotes('');
    setApplyModal(srv);
  };

  const handleConfirmRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyModal) return;
    setSubmitting(true);
    const ok = await submitServiceRequest({
      serviceId: applyModal.id,
      serviceTitle: applyModal.title,
      applicantName,
      notes: requestNotes,
    });
    setSubmitting(false);
    if (ok) {
      setApplyModal(null);
    }
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      {/* Searchbar */}
      <section aria-label="ಸೇವೆಗಳ ಹುಡುಕಾಟ">
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="w-full flex items-center gap-gutter-sm rounded-full bg-light-surface-container-lowest px-gutter-lg py-gutter-sm border border-light-outline-variant/30"
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="ಸೇವೆಗಳನ್ನು ಹುಡುಕಿ"
            placeholder="ಪ್ಯಾನ್, ಆಧಾರ್, ಪ್ರಮಾಣಪತ್ರ ಹುಡುಕಿ..."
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

      {/* Featured Center Info Card */}
      <section aria-label="ತ್ವರಿತ ಸೇವಾ ಕೇಂದ್ರ">
        <article className="w-full rounded-xl bg-light-primary text-light-on-primary p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
          <header className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md font-semibold text-light-on-primary">
                {MENTOR_INFO.role}
              </span>
              <h2 className="font-title text-title-lg lg:text-headline-md font-bold text-light-on-primary text-balance">
                {MENTOR_INFO.name}
              </h2>
            </div>
            <span className="material-symbols-outlined text-[28px] text-light-on-primary shrink-0" aria-hidden="true">
              storefront
            </span>
          </header>
          <p className="font-body text-body-md text-light-on-primary tabular-nums">
            ಸೆಲ್: {MENTOR_INFO.phone} · {MENTOR_INFO.email} · {MENTOR_INFO.hours}
          </p>
          <footer className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-xs">
            <a
              href={`mailto:${MENTOR_INFO.email}`}
              className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container px-gutter-lg py-gutter-sm font-label text-label-md font-semibold whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                mail
              </span>
              <span>ಇಮೇಲ್</span>
            </a>
            <a
              href={`tel:${MENTOR_INFO.phone}`}
              className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary px-gutter-xl py-gutter-sm font-label text-label-lg font-semibold whitespace-nowrap tabular-nums"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                call
              </span>
              <span>{MENTOR_INFO.phone}</span>
            </a>
          </footer>
        </article>
      </section>

      {/* Category Chips + Services Grid */}
      <section aria-label="ಎಲ್ಲಾ ಸೇವೆಗಳ ಪಟ್ಟಿ" className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
            ಲಭ್ಯವಿರುವ ಸೇವೆಗಳು
          </h2>
          <span className="font-label text-label-md font-semibold text-light-on-surface-variant tabular-nums">
            {filteredServices.length} ಸೇವೆಗಳು
          </span>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="ಸೇವಾ ವರ್ಗ">
          {(
            [
              { id: 'all', label: 'ಎಲ್ಲಾ' },
              { id: 'certificate', label: 'ಪ್ರಮಾಣಪತ್ರ' },
              { id: 'exam', label: 'ಪರೀಕ್ಷಾ ಅರ್ಜಿ' },
              { id: 'id', label: 'ಗುರುತಿನ ಚೀಟಿ' },
              { id: 'print', label: 'ಪ್ರಿಂಟ್ & ಸ್ಕ್ಯಾನ್' },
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

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {filteredServices.map((srv) => (
            <article
              key={srv.id}
              className="rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md border border-light-outline-variant/25"
            >
              <header className="flex items-start gap-gutter-md">
                <div
                  className={`w-10 h-10 rounded-md ${srv.iconBgClass} ${srv.iconTextClass} flex items-center justify-center shrink-0`}
                >
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    {srv.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <h3 className="font-title text-title-md font-semibold text-light-on-surface">
                    {srv.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {srv.fullDesc}
                  </p>
                </div>
              </header>
              <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => setChecklistModal(srv)}
                  className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container text-light-on-surface px-gutter-lg py-gutter-sm font-label text-label-md font-semibold hover:bg-light-surface-container-high transition-colors whitespace-nowrap"
                >
                  {srv.secondaryActionLabel}
                </button>
                <button
                  type="button"
                  onClick={() => openApplyModal(srv)}
                  className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-md font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap"
                >
                  {srv.primaryActionLabel}
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* Submitted Service Requests History */}
      {serviceRequests.length > 0 && (
        <section aria-label="ನಿಮ್ಮ ಸೇವಾ ವಿನಂತಿಗಳು" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-lg font-semibold text-light-on-surface">
              ನಿಮ್ಮ ಇತ್ತೀಚಿನ ಸೇವಾ ವಿನಂತಿಗಳು
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              {serviceRequests.length} ವಿನಂತಿ
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            {serviceRequests.slice(0, 6).map((req) => (
              <div
                key={req.id}
                className="rounded-xl bg-light-surface-container-low p-gutter-lg flex items-center justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-title text-body-md font-semibold text-light-on-surface truncate">
                    {req.serviceTitle}
                  </span>
                  <span className="font-body text-label-md text-light-on-surface-variant truncate">
                    {req.applicantName} · {req.createdAtLabel}
                  </span>
                </div>
                <span className="font-label text-label-md font-semibold text-light-primary shrink-0">
                  {STATUS_LABELS[req.status]}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Service Document Checklist Modal */}
      {checklistModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-checklist-title"
          className="fixed inset-0 z-50 bg-light-scrim/50 flex items-end sm:items-center justify-center p-gutter-md"
          onClick={() => setChecklistModal(null)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <h3 id="service-checklist-title" className="font-title text-title-lg font-semibold text-light-on-surface">
                {checklistModal.modalTitle}
              </h3>
              <button
                type="button"
                aria-label="ಮುಚ್ಚಿ"
                onClick={() => setChecklistModal(null)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container text-light-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </header>
            <div className="rounded-lg bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-xs">
              <p className="font-label text-label-md font-semibold text-light-primary">
                ಅಗತ್ಯ ದಾಖಲೆಗಳು / ವಿವರಗಳು:
              </p>
              <ul className="flex flex-col gap-1.5 font-body text-body-md text-light-on-surface">
                {checklistModal.checklist.map((line, idx) => (
                  <li key={idx}>• {line}</li>
                ))}
              </ul>
            </div>
            <footer className="flex items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => openApplyModal(checklistModal)}
                className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-sm font-label text-label-lg font-semibold hover:bg-light-primary-container"
              >
                ರಿಕ್ವೆಸ್ಟ್ ಕಳುಹಿಸಿ
              </button>
            </footer>
          </div>
        </div>
      )}

      {/* Service Request Submission Modal */}
      {applyModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-apply-title"
          className="fixed inset-0 z-50 bg-light-scrim/50 flex items-end sm:items-center justify-center p-gutter-md"
          onClick={() => setApplyModal(null)}
        >
          <form
            onSubmit={handleConfirmRequest}
            className="w-full max-w-md rounded-xl bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between gap-gutter-sm">
              <h3 id="service-apply-title" className="font-title text-title-lg font-semibold text-light-on-surface">
                ಸೇವಾ ವಿನಂತಿ ಸಲ್ಲಿಸಿ
              </h3>
              <button
                type="button"
                aria-label="ಮುಚ್ಚಿ"
                onClick={() => setApplyModal(null)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container text-light-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </header>

            <p className="font-label text-label-md font-semibold text-light-primary">
              {applyModal.title}
            </p>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="req-name" className="font-label text-label-md font-semibold text-light-on-surface">
                ಅರ್ಜಿದಾರರ ಹೆಸರು
              </label>
              <input
                id="req-name"
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="ಉದಾ: ಮಂಜುನಾಥ್ ಕೆ."
                className="w-full rounded-lg bg-light-surface-container-low border-0 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-2 focus:ring-light-primary"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="req-notes" className="font-label text-label-md font-semibold text-light-on-surface">
                ಹೆಚ್ಚುವರಿ ಮಾಹಿತಿ / ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (ಐಚ್ಛಿಕ)
              </label>
              <textarea
                id="req-notes"
                rows={3}
                maxLength={300}
                value={requestNotes}
                onChange={(e) => setRequestNotes(e.target.value)}
                placeholder="ಉದಾ: ನಾಳೆ ಬೆಳಿಗ್ಗೆ 11 ಗಂಟೆಗೆ ಕೇಂದ್ರಕ್ಕೆ ಬರುತ್ತೇನೆ"
                className="w-full rounded-lg bg-light-surface-container-low border-0 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-2 focus:ring-light-primary resize-none"
              />
            </div>

            <footer className="flex items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => setApplyModal(null)}
                className="inline-flex items-center justify-center rounded-full bg-light-surface-container text-light-on-surface px-gutter-lg py-gutter-sm font-label text-label-md font-semibold"
              >
                ರದ್ದು
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-xl py-gutter-sm font-label text-label-lg font-semibold hover:bg-light-primary-container disabled:opacity-60"
              >
                {submitting ? 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...' : 'ರಿಕ್ವೆಸ್ಟ್ ಕಳುಹಿಸಿ'}
              </button>
            </footer>
          </form>
        </div>
      )}
    </div>
  );
}
