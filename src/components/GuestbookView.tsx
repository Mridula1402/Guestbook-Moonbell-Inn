import React from 'react';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { GuestbookEntry, RATING_CATEGORIES } from '../types';
import { CrescentOutlineIcon } from './Icons';

interface GuestbookViewProps {
  entries: GuestbookEntry[];
  onBackToForm: () => void;
  onDeleteEntry: (id: string) => void;
}

function formatDate(iso: string): string {
  if (!iso) return '—';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

function formatSubmitted(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export function GuestbookView({
  entries,
  onBackToForm,
  onDeleteEntry,
}: GuestbookViewProps) {
  const avgScore =
    entries.length > 0
      ? (
          entries.reduce((acc, entry) => {
            const sum =
              entry.ratings.sleepComfort +
              entry.ratings.roomCleanliness +
              entry.ratings.peaceAndQuiet +
              entry.ratings.staffCare;
            return acc + sum / 4;
          }, 0) / entries.length
        ).toFixed(1)
      : null;

  return (
    <div className="animate-gentle-in">
      {/* Matching lavender header banner */}
      <section className="hero-pinstripe rounded-[24px] px-8 py-9 md:px-14 md:py-11 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <h1 className="font-serif-soft text-[44px] md:text-[54px] leading-[1.02] tracking-[-0.025em] text-[#222038] font-normal">
            Signed <span className="italic">notes</span>
          </h1>
          <p className="mt-3 text-[14.5px] leading-[1.55] text-[#5c5771] max-w-[340px]">
            A quiet shelf of memories left by guests after turning in their room key.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {avgScore && (
            <div className="text-left md:text-right">
              <div className="font-serif-soft text-[34px] leading-none text-[#222038] tabular-nums">
                {avgScore}
              </div>
              <div className="mt-1 text-[12px] text-[#5c5771]">
                Average rating · {entries.length} {entries.length === 1 ? 'note' : 'notes'}
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={onBackToForm}
            className="inline-flex items-center gap-2 rounded-full bg-[#222038] px-6 py-2.5 text-[13.5px] font-medium text-white hover:bg-[#322f52] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Leave a note
          </button>
        </div>
      </section>

      {/* Entries card */}
      <section className="mt-6 rounded-[24px] bg-[#fdfcfa] border border-[#e6e2ee] px-7 py-9 md:px-14 md:py-11 shadow-[0_2px_16px_rgba(34,32,56,0.03)]">
        {entries.length === 0 ? (
          <div className="py-14 text-center">
            <div className="mx-auto mb-4 w-11 h-11 rounded-full bg-[#f1eef7] flex items-center justify-center text-[#6d6880]">
              <CrescentOutlineIcon className="w-5 h-5" />
            </div>
            <h2 className="font-serif-soft text-[24px] text-[#222038] font-normal">
              The guestbook is waiting
            </h2>
            <p className="mt-2 text-[14px] text-[#6d6880] max-w-[340px] mx-auto">
              No stays have been logged here yet. Share a quick note about your room to add the first page.
            </p>
            <button
              type="button"
              onClick={onBackToForm}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#222038] px-6 py-2.5 text-[13.5px] font-medium text-white hover:bg-[#322f52] transition-colors cursor-pointer"
            >
              Sign guestbook →
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#ece8f2]">
            {entries.map((entry) => (
              <article key={entry.id} className="py-7 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif-soft text-[24px] leading-snug text-[#222038] font-normal">
                      {entry.guestName}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#6d6880]">
                      <span>{entry.roomType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {formatDate(entry.checkInDate)} – {formatDate(entry.checkOutDate)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Stay again: {entry.wouldStayAgain}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[12px] text-[#9691a6] tabular-nums">
                      {formatSubmitted(entry.submittedAt)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(entry.id)}
                      aria-label={`Remove guestbook entry from ${entry.guestName}`}
                      className="p-1.5 rounded-lg text-[#9691a6] hover:text-[#222038] hover:bg-[#f2eef8] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {entry.guestNote && (
                  <p className="mt-4 text-[15px] leading-[1.6] text-[#3b384f] max-w-[65ch]">
                    “{entry.guestNote}”
                  </p>
                )}

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-[13px]">
                  {RATING_CATEGORIES.map(({ key, label }) => (
                    <div
                      key={key}
                      className="flex items-center justify-between border-b border-[#ece8f2] pb-2 pr-1"
                    >
                      <span className="text-[#6d6880]">{label}</span>
                      <span className="font-medium text-[#222038] tabular-nums">
                        {entry.ratings[key]}/5
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
