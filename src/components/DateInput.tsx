import React, { useRef } from 'react';

interface DateInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
}

function formatIsoToDisplay(iso: string): string {
  if (!iso) return '';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

export function DateInput({ id, label, value, onChange, min }: DateInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleContainerClick = () => {
    const el = inputRef.current;
    if (!el) return;
    el.focus();
    if (typeof el.showPicker === 'function') {
      try {
        el.showPicker();
      } catch {
        // Ignore if browser blocks programmatic showPicker
      }
    }
  };

  return (
    <div className="flex flex-col">
      <label
        htmlFor={id}
        className="text-[13px] font-medium text-[#3b384f] mb-1.5"
      >
        {label}
      </label>
      <div
        onClick={handleContainerClick}
        className="relative h-11 w-full rounded-[10px] border border-[#dad6e4] bg-white px-4 flex items-center justify-center cursor-pointer transition-colors hover:border-[#b9b2cc] focus-within:border-[#222038] focus-within:ring-2 focus-within:ring-[#ddd7ef]"
      >
        <span
          className={`text-[14px] tabular-nums select-none pointer-events-none ${
            value ? 'text-[#222038]' : 'text-[#5b566d]'
          }`}
        >
          {value ? formatIsoToDisplay(value) : 'dd/mm/yyyy'}
        </span>
        <input
          ref={inputRef}
          id={id}
          type="date"
          value={value}
          min={min}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
    </div>
  );
}
