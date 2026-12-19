"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface CustomSelectProps {
  id?: string;
  value: string;
  options: string[];
  onChange: (nextValue: string) => void;
}

export function CustomSelect({
  id,
  value,
  options,
  onChange,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative mt-1.5">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium text-carbon-1000 transition-colors focus:outline-none ${
          open
            ? "border-primary-1000 bg-white ring-2 ring-primary-100"
            : "border-carbon-200 bg-carbon-50/40 hover:border-carbon-300"
        }`}
      >
        <span className="truncate">{value}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-carbon-500 transition-transform duration-150 ${
            open ? "rotate-180 text-primary-1000" : ""
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="airsend-popover-enter absolute right-0 left-0 z-30 mt-1.5 max-h-60 overflow-y-auto rounded-2xl border border-carbon-100 bg-white p-1.5 shadow-[0_20px_48px_-12px_rgba(16,16,16,0.16)]"
        >
          {options.map((option) => {
            const selected = option === value;
            return (
              <li key={option} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13px] font-semibold transition-colors ${
                    selected
                      ? "bg-primary-50 text-primary-1000"
                      : "text-carbon-800 hover:bg-carbon-50 hover:text-carbon-1000"
                  }`}
                >
                  <span className="truncate">{option}</span>
                  {selected && (
                    <Check className="h-3.5 w-3.5 shrink-0 text-primary-1000" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
