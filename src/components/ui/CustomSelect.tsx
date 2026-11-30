'use client';

import { useEffect, useRef, useState } from 'react';
import { CaretDown, Check } from '@phosphor-icons/react';

export interface SelectOption {
  value: string;
  label: string;
}

export function CustomSelect({
  id,
  name,
  options,
  defaultValue = '',
  placeholder,
  ariaInvalid,
  ariaDescribedBy,
}: {
  id: string;
  name: string;
  options: ReadonlyArray<SelectOption>;
  defaultValue?: string;
  placeholder?: string;
  ariaInvalid?: boolean;
  ariaDescribedBy?: string;
}) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === defaultValue)
    )
  );
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        rootRef.current &&
        event.target instanceof Node &&
        !rootRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const selectedOption = options.find((o) => o.value === value);
  const displayLabel = selectedOption?.label ?? placeholder ?? '';
  const isPlaceholder = !selectedOption && Boolean(placeholder);
  const needsHiddenEmptyOption =
    Boolean(placeholder) && !options.some((o) => o.value === '');

  const selectOption = (nextValue: string, index: number) => {
    setValue(nextValue);
    setActiveIndex(index);
    setOpen(false);
  };

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (options.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        const currentIdx = options.findIndex((o) => o.value === value);
        setActiveIndex(currentIdx >= 0 ? currentIdx : 0);
      } else {
        setActiveIndex((prev) => (prev + 1) % options.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        const currentIdx = options.findIndex((o) => o.value === value);
        setActiveIndex(currentIdx >= 0 ? currentIdx : 0);
      } else {
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
      }
    } else if (event.key === 'Enter' && open) {
      event.preventDefault();
      const chosen = options[activeIndex];
      if (chosen) {
        selectOption(chosen.value, activeIndex);
      }
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="ptit-custom-control">
      <select
        id={id}
        name={name}
        value={value}
        onChange={(e) => {
          const next = e.target.value;
          setValue(next);
          const idx = options.findIndex((o) => o.value === next);
          if (idx >= 0) setActiveIndex(idx);
        }}
        className="ptit-sr-only"
        tabIndex={-1}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
      >
        {needsHiddenEmptyOption ? (
          <option value="">{placeholder}</option>
        ) : null}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <button
        type="button"
        className={`ptit-select-trigger${ariaInvalid ? ' ptit-control-invalid' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          setOpen((prev) => {
            const next = !prev;
            if (next) {
              const idx = options.findIndex((o) => o.value === value);
              setActiveIndex(idx >= 0 ? idx : 0);
            }
            return next;
          });
        }}
        onKeyDown={handleTriggerKeyDown}
      >
        <span
          className={`ptit-trigger-text${isPlaceholder ? ' ptit-control-placeholder' : ''}`}
        >
          {displayLabel}
        </span>
        <span className="ptit-trigger-icon ptit-trigger-chevron" aria-hidden="true">
          <CaretDown size={15} weight="bold" />
        </span>
      </button>

      {open ? (
        <div className="ptit-popover ptit-dropdown-list" role="listbox">
          {options.map((opt, index) => {
            const isSelected = opt.value === value;
            const isActive = index === activeIndex;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`ptit-dropdown-option${isSelected ? ' ptit-dropdown-option-selected' : ''}${isActive ? ' ptit-dropdown-option-active' : ''}`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => selectOption(opt.value, index)}
              >
                <span>{opt.label}</span>
                {isSelected ? (
                  <Check size={15} weight="bold" aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
