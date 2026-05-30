import { useState, useEffect, useRef } from 'react';
import { SORT_OPTIONS } from '../data/pizzas';

export default function Sort({ active, onChange }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  const currentLabel = SORT_OPTIONS.find(o => o.id === active)?.label ?? '';

  useEffect(() => {
    function handleClick(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="sort" ref={wrapperRef}>
      <button
        className="sort__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(v => !v)}
      >
        <svg className="sort__icon" width="10" height="6" viewBox="0 0 10 6" fill="none">
          <path d="M10 5L5 0L0 5" stroke="#2C2C2C" strokeWidth="1.5" />
        </svg>
        Сортировка по:&nbsp;
        <span className="sort__current">{currentLabel}</span>
      </button>

      {open && (
        <ul className="sort__dropdown sort__dropdown--open" role="listbox" aria-label="Сортировка">
          {SORT_OPTIONS.map(opt => (
            <li
              key={opt.id}
              role="option"
              tabIndex={0}
              className={`sort__option${active === opt.id ? ' sort__option--active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onChange(opt.id);
                setOpen(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onChange(opt.id);
                  setOpen(false);
                }
              }}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
