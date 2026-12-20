import React, { useEffect, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import {
  GuestbookEntry,
  INITIAL_FORM_DATA,
  RATING_CATEGORIES,
  ROOM_TYPES,
  RatingCategoryKey,
  STAY_AGAIN_OPTIONS,
  StayFormData,
} from './types';
import {
  CrescentOutlineIcon,
  DuskInnIllustration,
  MoonbellLogoMark,
  RoomKeyTagIllustration,
} from './components/Icons';
import { DateInput } from './components/DateInput';
import { GuestbookView } from './components/GuestbookView';

const STORAGE_KEY = 'moonbell_inn_guestbook_v1';

function loadEntries(): GuestbookEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [view, setView] = useState<'form' | 'guestbook'>('form');
  const [form, setForm] = useState<StayFormData>(INITIAL_FORM_DATA);
  const [entries, setEntries] = useState<GuestbookEntry[]>(() => loadEntries());
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [submittedEntry, setSubmittedEntry] = useState<GuestbookEntry | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors
    }
  }, [entries]);

  const handleRatingSelect = (key: RatingCategoryKey, value: number) => {
    setForm((prev) => ({
      ...prev,
      ratings: { ...prev.ratings, [key]: value },
    }));
    if (errorMessage) setErrorMessage('');
  };

  const handleStartOver = () => {
    setForm(INITIAL_FORM_DATA);
    setErrorMessage('');
    setSubmittedEntry(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = form.guestName.trim();
    if (!trimmedName) {
      setErrorMessage('Please enter your name before signing the guestbook.');
      return;
    }
    if (!form.roomType) {
      setErrorMessage('Please choose the room you stayed in.');
      return;
    }
    if (!form.checkInDate || !form.checkOutDate) {
      setErrorMessage('Please add both your check-in and check-out dates.');
      return;
    }
    if (form.checkOutDate < form.checkInDate) {
      setErrorMessage('Your check-out date should be on or after check-in.');
      return;
    }

    const { sleepComfort, roomCleanliness, peaceAndQuiet, staffCare } = form.ratings;
    if (
      sleepComfort === null ||
      roomCleanliness === null ||
      peaceAndQuiet === null ||
      staffCare === null
    ) {
      setErrorMessage('Please rate all four room details from 1 to 5.');
      return;
    }
    if (!form.wouldStayAgain) {
      setErrorMessage('Please let us know if you would stay again.');
      return;
    }

    const newEntry: GuestbookEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      submittedAt: new Date().toISOString(),
      guestName: trimmedName,
      roomType: form.roomType,
      checkInDate: form.checkInDate,
      checkOutDate: form.checkOutDate,
      ratings: {
        sleepComfort,
        roomCleanliness,
        peaceAndQuiet,
        staffCare,
      },
      wouldStayAgain: form.wouldStayAgain,
      guestNote: form.guestNote.trim(),
    };

    setEntries((prev) => [newEntry, ...prev]);
    setSubmittedEntry(newEntry);
    setErrorMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f2f8] text-[#222038]">
      {/* Top Bar */}
      <header className="w-full bg-[#fdfcfa] border-b border-[#ebe7f1]">
        <div className="max-w-[980px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => {
              setView('form');
              setSubmittedEntry(null);
            }}
            className="inline-flex items-center gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ddd7ef] rounded-lg pr-1"
          >
            <MoonbellLogoMark />
            <span className="font-serif-soft text-[19px] font-medium tracking-[-0.015em] text-[#222038]">
              Moonbell Inn
            </span>
          </button>

          <button
            type="button"
            onClick={() => setView((prev) => (prev === 'form' ? 'guestbook' : 'form'))}
            className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#7c768c] hover:text-[#222038] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ddd7ef] rounded px-1.5 py-1"
          >
            {view === 'form'
              ? entries.length > 0
                ? `Guestbook (${entries.length})`
                : 'Guestbook'
              : 'Feedback form'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[980px] mx-auto px-5 sm:px-8 pt-6 pb-8">
        {view === 'guestbook' ? (
          <GuestbookView
            entries={entries}
            onBackToForm={() => {
              setView('form');
              setSubmittedEntry(null);
            }}
            onDeleteEntry={handleDeleteEntry}
          />
        ) : (
          <div className="animate-gentle-in">
            {/* Hero Banner */}
            <section className="hero-pinstripe relative overflow-visible rounded-[24px] px-7 py-9 sm:px-11 sm:py-11 md:px-14 md:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-6">
              <div className="max-w-[360px] relative z-10">
                <h1 className="font-serif-soft text-[48px] sm:text-[58px] md:text-[64px] leading-[0.98] tracking-[-0.025em] text-[#222038] font-normal">
                  How was
                  <br />
                  <span className="italic">your stay?</span>
                </h1>
                <p className="mt-5 text-[14.5px] leading-[1.55] text-[#5c5771] max-w-[290px]">
                  From the first turn of the key to your last sleepy morning, we&rsquo;d love to hear about your room.
                </p>
              </div>

              {/* Tilted Polaroid Card with Masking Tape */}
              <div className="relative md:mr-2 self-center md:self-auto w-full max-w-[390px] sm:w-[390px] md:w-[400px] lg:w-[420px] shrink-0">
                <div className="relative rotate-[-1.8deg] bg-[#fdfcfa] p-2.5 pb-3.5 shadow-[0_14px_30px_-10px_rgba(34,32,56,0.16),0_2px_6px_rgba(34,32,56,0.06)] rounded-[2px] border border-[#f0ecf5]">
                  {/* Masking tape strip */}
                  <div
                    aria-hidden="true"
                    className="tape-strip absolute -top-3.5 left-1/2 -translate-x-1/2 rotate-[2.2deg] w-[96px] h-[22px] z-20"
                  />

                  <div className="aspect-[420/210] w-full overflow-hidden bg-[#2b2649]">
                    <DuskInnIllustration />
                  </div>

                  <div className="mt-2.5 px-1 font-mono text-[10.5px] tracking-[0.04em] text-[#837d94] flex items-center gap-2">
                    <span>Moonbell Inn</span>
                    <span aria-hidden="true">·</span>
                    <span>after hours</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Feedback Form Card or Confirmation State */}
            {submittedEntry ? (
              <section className="mt-6 rounded-[24px] bg-[#fdfcfa] border border-[#e6e2ee] px-7 py-12 sm:px-12 md:px-14 md:py-16 text-center shadow-[0_2px_16px_rgba(34,32,56,0.03)] animate-gentle-in">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#c0e2d6] text-[#222038] flex items-center justify-center mb-5">
                  <Check className="w-6 h-6" strokeWidth={2.2} />
                </div>
                <h2 className="font-serif-soft text-[34px] leading-tight text-[#222038] font-normal">
                  Thank you, <span className="italic">{submittedEntry.guestName}</span>
                </h2>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#5c5771] max-w-[420px] mx-auto">
                  Your note for the {submittedEntry.roomType} has been tucked safely into the Moonbell Inn guestbook. We hope to leave the porch light on for you again soon.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setView('guestbook')}
                    className="rounded-full bg-[#222038] px-7 py-3 text-[13.5px] font-medium text-white hover:bg-[#322f52] transition-colors cursor-pointer"
                  >
                    View guestbook →
                  </button>
                  <button
                    type="button"
                    onClick={handleStartOver}
                    className="text-[13.5px] text-[#6d6880] underline underline-offset-4 decoration-[#bfb9cf] hover:text-[#222038] transition-colors px-3 py-2 cursor-pointer"
                  >
                    Leave another note
                  </button>
                </div>
              </section>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative mt-6 rounded-[24px] bg-[#fdfcfa] border border-[#e6e2ee] px-7 py-9 sm:px-11 sm:py-11 md:px-14 md:py-12 shadow-[0_2px_16px_rgba(34,32,56,0.03)]"
              >
                {/* Floating mint room key tag */}
                <RoomKeyTagIllustration className="hidden sm:block absolute top-6 right-9 md:top-7 md:right-12 w-[54px] h-[78px] pointer-events-none select-none" />

                {/* Section 1: Your stay */}
                <section>
                  <h2 className="font-serif-soft text-[30px] leading-[1.15] tracking-[-0.015em] text-[#222038] font-normal">
                    Your stay
                  </h2>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <div className="flex flex-col">
                      <label
                        htmlFor="guest-name"
                        className="text-[13px] font-medium text-[#3b384f] mb-1.5"
                      >
                        Guest name
                      </label>
                      <input
                        id="guest-name"
                        type="text"
                        value={form.guestName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, guestName: e.target.value }));
                          if (errorMessage) setErrorMessage('');
                        }}
                        placeholder="Your name"
                        autoComplete="name"
                        className="h-11 w-full rounded-[10px] border border-[#dad6e4] bg-white px-4 text-[14px] text-[#222038] placeholder:text-[#9c97ac] transition-colors hover:border-[#b9b2cc] focus:outline-none focus:border-[#222038] focus:ring-2 focus:ring-[#ddd7ef]"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label
                        htmlFor="room-type"
                        className="text-[13px] font-medium text-[#3b384f] mb-1.5"
                      >
                        Room type
                      </label>
                      <div className="relative">
                        <select
                          id="room-type"
                          value={form.roomType}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, roomType: e.target.value }));
                            if (errorMessage) setErrorMessage('');
                          }}
                          className={`h-11 w-full appearance-none rounded-[10px] border border-[#dad6e4] bg-white pl-4 pr-10 text-[14px] transition-colors hover:border-[#b9b2cc] focus:outline-none focus:border-[#222038] focus:ring-2 focus:ring-[#ddd7ef] cursor-pointer ${
                            form.roomType ? 'text-[#222038]' : 'text-[#5b566d]'
                          }`}
                        >
                          <option value="">Choose your room</option>
                          {ROOM_TYPES.map((room) => (
                            <option key={room} value={room}>
                              {room}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="w-4 h-4 text-[#7d788f] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <DateInput
                      id="check-in-date"
                      label="Check-in date"
                      value={form.checkInDate}
                      onChange={(value) => {
                        setForm((prev) => ({
                          ...prev,
                          checkInDate: value,
                          checkOutDate:
                            prev.checkOutDate && value && prev.checkOutDate < value
                              ? ''
                              : prev.checkOutDate,
                        }));
                        if (errorMessage) setErrorMessage('');
                      }}
                    />

                    <DateInput
                      id="check-out-date"
                      label="Check-out date"
                      value={form.checkOutDate}
                      min={form.checkInDate || undefined}
                      onChange={(value) => {
                        setForm((prev) => ({ ...prev, checkOutDate: value }));
                        if (errorMessage) setErrorMessage('');
                      }}
                    />
                  </div>
                </section>

                {/* Section 2: Room check */}
                <section className="mt-11">
                  <h2 className="font-serif-soft text-[30px] leading-[1.15] tracking-[-0.015em] text-[#222038] font-normal">
                    Room check
                  </h2>
                  <p className="mt-1.5 text-[13.5px] text-[#6d6880]">
                    Rate each detail from 1 (poor) to 5 (excellent).
                  </p>

                  <div className="mt-4 divide-y divide-[#ece8f2]">
                    {RATING_CATEGORIES.map(({ key, label }) => {
                      const selectedValue = form.ratings[key];
                      return (
                        <div
                          key={key}
                          className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                        >
                          <span className="text-[14px] text-[#3b384f]">{label}</span>
                          <div
                            role="group"
                            aria-label={`${label} rating from 1 to 5`}
                            className="flex items-center gap-2.5"
                          >
                            {[1, 2, 3, 4, 5].map((num) => {
                              const isSelected = selectedValue === num;
                              return (
                                <button
                                  key={num}
                                  type="button"
                                  aria-pressed={isSelected}
                                  aria-label={`${label}: ${num} out of 5`}
                                  onClick={() => handleRatingSelect(key, num)}
                                  className={`w-[38px] h-[38px] sm:w-9 sm:h-9 rounded-full border text-[13px] tabular-nums flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ddd7ef] focus-visible:ring-offset-1 ${
                                    isSelected
                                      ? 'bg-[#222038] border-[#222038] text-white font-medium scale-[1.03]'
                                      : 'bg-white border-[#d8d3e3] text-[#4c475f] hover:border-[#b3aad0] hover:bg-[#f5f2fa]'
                                  }`}
                                >
                                  {num}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Section 3: A note from your room */}
                <section className="mt-10">
                  <h2 className="font-serif-soft text-[30px] leading-[1.15] tracking-[-0.015em] text-[#222038] font-normal">
                    A note from your room
                  </h2>

                  <div className="mt-5">
                    <span className="block text-[13px] font-medium text-[#3b384f] mb-2.5">
                      Would you stay again?
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Would you stay again?"
                      className="flex flex-wrap items-center gap-2.5"
                    >
                      {STAY_AGAIN_OPTIONS.map((option) => {
                        const isSelected = form.wouldStayAgain === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => {
                              setForm((prev) => ({ ...prev, wouldStayAgain: option }));
                              if (errorMessage) setErrorMessage('');
                            }}
                            className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-[13px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ddd7ef] ${
                              isSelected
                                ? 'border-[#222038] bg-[#f3f0f9] text-[#222038] font-medium'
                                : 'border-[#dad6e4] bg-white text-[#3b384f] hover:border-[#b9b2cc]'
                            }`}
                          >
                            <span
                              className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                                isSelected ? 'border-[#222038]' : 'border-[#c8c2d6]'
                              }`}
                              aria-hidden="true"
                            >
                              {isSelected && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#222038]" />
                              )}
                            </span>
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col">
                    <label
                      htmlFor="guest-note"
                      className="text-[13px] font-medium text-[#3b384f] mb-1.5"
                    >
                      Your guest note{' '}
                      <span className="font-normal text-[#8e899e]">(optional)</span>
                    </label>
                    <textarea
                      id="guest-note"
                      rows={4}
                      value={form.guestNote}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, guestNote: e.target.value }))
                      }
                      placeholder="The softest pillow? A little noise next door? Tell us here."
                      className="w-full min-h-[116px] rounded-[10px] border border-[#dad6e4] bg-white px-4 py-3 text-[14px] leading-[1.55] text-[#222038] placeholder:text-[#9c97ac] resize-y transition-colors hover:border-[#b9b2cc] focus:outline-none focus:border-[#222038] focus:ring-2 focus:ring-[#ddd7ef]"
                    />
                  </div>
                </section>

                {/* Inline Validation Error */}
                {errorMessage && (
                  <p
                    role="alert"
                    className="mt-6 text-[13px] text-[#8d2f45] bg-[#fcf2f4] border border-[#edd0d6] rounded-[10px] px-4 py-2.5"
                  >
                    {errorMessage}
                  </p>
                )}

                {/* Bottom Action Row */}
                <div className="mt-9 pt-6 border-t border-[#ece8f2] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleStartOver}
                    className="text-[13.5px] text-[#6d6880] underline underline-offset-4 decoration-[#bfb9cf] hover:text-[#222038] hover:decoration-[#222038] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ddd7ef] rounded px-1 py-1"
                  >
                    Start over
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#222038] px-7 py-3 text-[13.5px] font-medium text-white hover:bg-[#312e4f] active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a79dd1] focus-visible:ring-offset-2"
                  >
                    <span>Sign guestbook</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center">
        <span className="inline-flex items-center justify-center gap-1.5 font-serif-soft italic text-[13.5px] text-[#857f96]">
          <CrescentOutlineIcon className="w-3.5 h-3.5 text-[#8c869d]" />
          <span>Moonbell Inn</span>
        </span>
      </footer>
    </div>
  );
}
