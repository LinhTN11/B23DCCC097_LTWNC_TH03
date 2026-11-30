'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarBlank, CaretLeft, CaretRight } from '@phosphor-icons/react';
import { formatDate } from '@/lib/format';

const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'] as const;

function toIsoDate(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function parseIsoParts(iso: string): { year: number; month: number } | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const probe = new Date(y, m - 1, d);
  if (
    probe.getFullYear() !== y ||
    probe.getMonth() !== m - 1 ||
    probe.getDate() !== d
  ) {
    return null;
  }
  return { year: y, month: m - 1 };
}

function getTodayIso(): string {
  const now = new Date();
  return toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
}

export function CustomDatePicker({
  id,
  name,
  defaultValue = '',
  placeholder = 'Chọn ngày (dd/mm/yyyy)',
  ariaInvalid,
  ariaDescribedBy,
}: {
  id: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
  ariaInvalid?: boolean;
  ariaDescribedBy?: string;
}) {
  const initialDate = useMemo(() => {
    const parsed = parseIsoParts(defaultValue);
    if (parsed) return parsed;
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  }, [defaultValue]);

  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(initialDate.year);
  const [viewMonth, setViewMonth] = useState(initialDate.month);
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

  const todayIso = getTodayIso();

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const mondayOffset = (firstDay.getDay() + 6) % 7; // Mon = 0 .. Sun = 6
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

    const cells: Array<{
      iso: string;
      day: number;
      outside: boolean;
    }> = [];

    for (let i = mondayOffset - 1; i >= 0; i--) {
      const prevYear = viewMonth === 0 ? viewYear - 1 : viewYear;
      const prevMonth = viewMonth === 0 ? 11 : viewMonth - 1;
      const day = prevMonthDays - i;
      cells.push({
        iso: toIsoDate(prevYear, prevMonth, day),
        day,
        outside: true,
      });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      cells.push({
        iso: toIsoDate(viewYear, viewMonth, day),
        day,
        outside: false,
      });
    }

    const remaining = 42 - cells.length;
    for (let day = 1; day <= remaining; day++) {
      const nextYear = viewMonth === 11 ? viewYear + 1 : viewYear;
      const nextMonth = viewMonth === 11 ? 0 : viewMonth + 1;
      cells.push({
        iso: toIsoDate(nextYear, nextMonth, day),
        day,
        outside: true,
      });
    }

    return cells;
  }, [viewYear, viewMonth]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const displayText = parseIsoParts(value) ? formatDate(value) : placeholder;
  const isPlaceholder = !parseIsoParts(value);

  return (
    <div ref={rootRef} className="ptit-custom-control">
      <input
        id={id}
        name={name}
        type="date"
        value={value}
        onChange={(e) => {
          const next = e.target.value;
          setValue(next);
          const parsed = parseIsoParts(next);
          if (parsed) {
            setViewYear(parsed.year);
            setViewMonth(parsed.month);
          }
        }}
        className="ptit-sr-only"
        tabIndex={-1}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
      />

      <button
        type="button"
        className={`ptit-select-trigger${ariaInvalid ? ' ptit-control-invalid' : ''}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setOpen((prev) => {
            const next = !prev;
            if (next) {
              const parsed = parseIsoParts(value);
              if (parsed) {
                setViewYear(parsed.year);
                setViewMonth(parsed.month);
              }
            }
            return next;
          });
        }}
      >
        <span
          className={`ptit-trigger-text${isPlaceholder ? ' ptit-control-placeholder' : ''}`}
        >
          {displayText}
        </span>
        <span className="ptit-trigger-icon" aria-hidden="true">
          <CalendarBlank size={16} weight="regular" />
        </span>
      </button>

      {open ? (
        <div
          className="ptit-popover ptit-calendar-popover"
          role="dialog"
          aria-label="Chọn ngày"
        >
          <div className="ptit-calendar-header">
            <button
              type="button"
              className="ptit-calendar-nav"
              aria-label="Tháng trước"
              onClick={goPrevMonth}
            >
              <CaretLeft size={15} weight="bold" aria-hidden="true" />
            </button>
            <span className="ptit-calendar-title">
              Tháng {viewMonth + 1}, {viewYear}
            </span>
            <button
              type="button"
              className="ptit-calendar-nav"
              aria-label="Tháng sau"
              onClick={goNextMonth}
            >
              <CaretRight size={15} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div className="ptit-calendar-weekdays">
            {WEEKDAYS.map((wd) => (
              <span key={wd} className="ptit-calendar-weekday">
                {wd}
              </span>
            ))}
          </div>

          <div className="ptit-calendar-grid">
            {calendarCells.map((cell) => {
              const isSelected = cell.iso === value;
              const isToday = cell.iso === todayIso;
              return (
                <button
                  key={cell.iso}
                  type="button"
                  aria-label={formatDate(cell.iso)}
                  aria-pressed={isSelected}
                  className={`ptit-calendar-day${cell.outside ? ' ptit-calendar-day-outside' : ''}${isToday ? ' ptit-calendar-day-today' : ''}${isSelected ? ' ptit-calendar-day-selected' : ''}`}
                  onClick={() => {
                    setValue(cell.iso);
                    setOpen(false);
                  }}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>

          <div className="ptit-calendar-footer">
            <button
              type="button"
              className="ptit-calendar-action"
              onClick={() => {
                setValue('');
                setOpen(false);
              }}
            >
              Xóa
            </button>
            <button
              type="button"
              className="ptit-calendar-action ptit-calendar-action-primary"
              onClick={() => {
                const now = new Date();
                setValue(todayIso);
                setViewYear(now.getFullYear());
                setViewMonth(now.getMonth());
                setOpen(false);
              }}
            >
              Hôm nay
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
