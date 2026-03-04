# COPILOT: TRIP TALLY — COMPLETE INDUSTRY-GRADE REFACTOR

## GROUND RULES
- Keep ALL existing features: add, delete, categorise, total, clear, summary
- Fix existing bugs
- Add every new feature listed below
- Refactor the monolithic App.js into modular files
- Do NOT add a backend, server, or database — localStorage only

---

# PHASE 1 — MIGRATE FROM CRA TO VITE

Run these commands in the terminal:

```bash
# 1. Remove CRA
npm uninstall react-scripts

# 2. Install Vite + plugin
npm install --save-dev vite @vitejs/plugin-react

# 3. Remove unused packages
npm uninstall axios @fortawesome/fontawesome-svg-core @fortawesome/free-solid-svg-icons @fortawesome/react-fontawesome

# 4. Install new dependencies
npm install recharts
```

Create `vite.config.js` in the project root:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
})
```

Rename `src/index.js` → `src/main.jsx` and replace its contents with:

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

Replace `public/index.html` content with:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="dark light" />
    <title>Trip Tally</title>
    <script>
      try {
        const t = localStorage.getItem('tt_theme') || 'dark';
        document.documentElement.setAttribute('data-theme', t);
      } catch(e) {}
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

Update `package.json` scripts section to:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
}
```

---

# PHASE 2 — DESIGN TOKENS

Create `src/index.css` — replace the entire file:

```css
/* ── GOOGLE FONTS ── */
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Epilogue:ital,wght@0,300;0,400;0,500;1,300&display=swap');

/* ── DARK TOKENS ── */
[data-theme="dark"], :root {
  --bg-page:     #0e0f14;
  --bg-surface:  #161820;
  --bg-raised:   #1e2029;
  --bg-hover:    #272a36;
  --text-1:      #eef0f7;
  --text-2:      #8b90a8;
  --text-3:      #52566a;
  --border:      rgba(238,240,247,0.07);
  --border-2:    rgba(238,240,247,0.13);
  --accent:      #2dd4bf;
  --accent-bg:   rgba(45,212,191,0.09);
  --accent-dim:  rgba(45,212,191,0.18);
  --warning:     #f59e0b;
  --warning-bg:  rgba(245,158,11,0.09);
  --danger:      #f87171;
  --danger-bg:   rgba(248,113,113,0.09);
  --success:     #4ade80;
  --success-bg:  rgba(74,222,128,0.09);
  --shadow:      0 4px 24px rgba(0,0,0,0.4);
  --nav-bg:      rgba(14,15,20,0.88);
}

/* ── LIGHT TOKENS ── */
[data-theme="light"] {
  --bg-page:     #f5f5f0;
  --bg-surface:  #ffffff;
  --bg-raised:   #f0ede6;
  --bg-hover:    #e8e4db;
  --text-1:      #0e0f14;
  --text-2:      #4a4d5e;
  --text-3:      #8b90a8;
  --border:      rgba(14,15,20,0.09);
  --border-2:    rgba(14,15,20,0.16);
  --accent:      #0d9488;
  --accent-bg:   rgba(13,148,136,0.09);
  --accent-dim:  rgba(13,148,136,0.18);
  --warning:     #c47800;
  --warning-bg:  rgba(196,120,0,0.09);
  --danger:      #dc2626;
  --danger-bg:   rgba(220,38,38,0.09);
  --success:     #16a34a;
  --success-bg:  rgba(22,163,74,0.09);
  --shadow:      0 4px 16px rgba(0,0,0,0.10);
  --nav-bg:      rgba(245,245,240,0.90);
}

/* ── STATIC TOKENS ── */
:root {
  --font-head: 'Syne', sans-serif;
  --font-body: 'Epilogue', sans-serif;
  --s1:4px; --s2:8px; --s3:12px; --s4:16px;
  --s5:24px; --s6:32px; --s7:48px; --s8:64px;
  --r1:4px; --r2:8px; --r3:12px; --rpill:100px;
  --ease: cubic-bezier(0.16,1,0.3,1);
}

/* ── RESET ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background: var(--bg-page);
  color: var(--text-1);
  font-family: var(--font-body);
  font-size: 13px;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
  transition: background-color 0.3s ease, color 0.3s ease;
}
::selection { background: var(--accent); color: var(--bg-page); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: var(--r1); }
a { color: inherit; text-decoration: none; }
button { cursor: pointer; font-family: var(--font-body); }
input, select, textarea { font-family: var(--font-body); }
ul, ol { list-style: none; }
```

---

# PHASE 3 — UTILITY FILES

### Create `src/constants/categories.js`:

```js
export const CATEGORIES = [
  { id: 'accommodation', label: 'Accommodation', emoji: '🏨', color: '#6366f1' },
  { id: 'food',          label: 'Food & Drink',  emoji: '🍜', color: '#f59e0b' },
  { id: 'transport',     label: 'Transport',      emoji: '🚇', color: '#2dd4bf' },
  { id: 'activities',    label: 'Activities',     emoji: '🎟️', color: '#a78bfa' },
  { id: 'shopping',      label: 'Shopping',       emoji: '🛍️', color: '#f472b6' },
  { id: 'health',        label: 'Health',         emoji: '💊', color: '#4ade80' },
  { id: 'other',         label: 'Other',          emoji: '📦', color: '#94a3b8' },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
```

### Create `src/constants/currencies.js`:

```js
export const CURRENCIES = [
  { code: 'USD', symbol: '$',  name: 'US Dollar' },
  { code: 'EUR', symbol: '€',  name: 'Euro' },
  { code: 'GBP', symbol: '£',  name: 'British Pound' },
  { code: 'JPY', symbol: '¥',  name: 'Japanese Yen' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'CHF', symbol: 'Fr', name: 'Swiss Franc' },
  { code: 'INR', symbol: '₹',  name: 'Indian Rupee' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
  { code: 'MXN', symbol: '$',  name: 'Mexican Peso' },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real' },
  { code: 'KRW', symbol: '₩',  name: 'South Korean Won' },
  { code: 'THB', symbol: '฿',  name: 'Thai Baht' },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' },
];
```

### Create `src/utils/validators.js`:

```js
export function validateExpense({ description, amount, category, date }) {
  const errors = {};

  if (!description || description.trim().length < 2)
    errors.description = 'Description must be at least 2 characters.';
  if (description && description.trim().length > 80)
    errors.description = 'Description must be 80 characters or fewer.';

  const amt = parseFloat(amount);
  if (amount === '' || amount === null || amount === undefined)
    errors.amount = 'Amount is required.';
  else if (isNaN(amt) || amt <= 0)
    errors.amount = 'Amount must be a positive number.';
  else if (amt > 1_000_000)
    errors.amount = 'Amount seems too large. Check the value.';

  if (!category)
    errors.category = 'Please select a category.';

  if (!date)
    errors.date = 'Please select a date.';

  return { isValid: Object.keys(errors).length === 0, errors };
}
```

### Create `src/utils/calculations.js`:

```js
import { CATEGORY_MAP } from '../constants/categories';

export function getTotals(expenses) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  return total;
}

export function getByCategory(expenses) {
  return expenses.reduce((acc, e) => {
    const cat = CATEGORY_MAP[e.category] || CATEGORY_MAP['other'];
    const existing = acc.find(x => x.id === e.category);
    if (existing) {
      existing.total += e.amount;
      existing.count += 1;
    } else {
      acc.push({ id: e.category, label: cat.label, emoji: cat.emoji, color: cat.color, total: e.amount, count: 1 });
    }
    return acc;
  }, []).sort((a, b) => b.total - a.total);
}

export function getByDay(expenses) {
  return expenses.reduce((acc, e) => {
    const existing = acc.find(x => x.date === e.date);
    if (existing) {
      existing.total += e.amount;
    } else {
      acc.push({ date: e.date, total: e.amount });
    }
    return acc;
  }, []).sort((a, b) => a.date.localeCompare(b.date));
}

export function getBudgetStatus(total, budget) {
  if (!budget || budget <= 0) return { pct: 0, status: 'none' };
  const pct = (total / budget) * 100;
  const status = pct >= 100 ? 'over' : pct >= 80 ? 'warning' : 'ok';
  return { pct: Math.min(pct, 100), status, remaining: budget - total };
}
```

### Create `src/utils/formatters.js`:

```js
export function formatCurrency(amount, currencyCode = 'USD') {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currencyCode} ${amount.toFixed(2)}`;
  }
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date(dateStr + 'T00:00:00'));
  } catch {
    return dateStr;
  }
}

export function generateId() {
  return `exp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

export function generateTripId() {
  return `trip_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

export function exportToCSV(expenses, tripName, currencyCode) {
  const header = ['Date', 'Description', 'Category', 'Amount', 'Currency', 'Note'];
  const rows = expenses.map(e => [
    e.date, `"${e.description}"`, e.category, e.amount.toFixed(2), currencyCode, `"${e.note || ''}"`
  ]);
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  rows.push(['', 'TOTAL', '', total.toFixed(2), currencyCode, '']);

  const csv = [header, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${tripName.replace(/\s+/g, '_')}_expenses.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
```

---

# PHASE 4 — CUSTOM HOOKS

### Create `src/hooks/useLocalStorage.js`:

```js
import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch { /* storage full or unavailable */ }
  }, [key, value]);

  return [value, setValue];
}
```

### Create `src/hooks/useExpenses.js`:

```js
import { useLocalStorage } from './useLocalStorage';
import { generateId } from '../utils/formatters';
import { getTotals, getByCategory, getByDay } from '../utils/calculations';

export function useExpenses(tripId) {
  const [expenses, setExpenses] = useLocalStorage(`tt_expenses_${tripId}`, []);

  function addExpense({ description, amount, category, date, note = '' }) {
    const newExpense = {
      id: generateId(),
      description: description.trim(),
      amount: parseFloat(amount),
      category,
      date,
      note,
      createdAt: new Date().toISOString(),
    };
    setExpenses(prev => [newExpense, ...prev]);
    return newExpense;
  }

  function removeExpense(id) {
    setExpenses(prev => prev.filter(e => e.id !== id));
  }

  function updateExpense(id, changes) {
    setExpenses(prev => prev.map(e =>
      e.id === id
        ? { ...e, ...changes, amount: parseFloat(changes.amount ?? e.amount) }
        : e
    ));
  }

  function clearAll() {
    setExpenses([]);
  }

  const total = getTotals(expenses);
  const byCategory = getByCategory(expenses);
  const byDay = getByDay(expenses);

  return {
    expenses,
    addExpense,
    removeExpense,
    updateExpense,
    clearAll,
    total,
    byCategory,
    byDay,
  };
}
```

### Create `src/hooks/useTrips.js`:

```js
import { useLocalStorage } from './useLocalStorage';
import { generateTripId } from '../utils/formatters';

const DEFAULT_TRIP = {
  id: 'trip_default',
  name: 'My First Trip',
  budget: 0,
  currency: 'USD',
  startDate: '',
  endDate: '',
  createdAt: new Date().toISOString(),
};

export function useTrips() {
  const [trips, setTrips] = useLocalStorage('tt_trips', [DEFAULT_TRIP]);
  const [activeTripId, setActiveTripId] = useLocalStorage('tt_active_trip', 'trip_default');

  const activeTrip = trips.find(t => t.id === activeTripId) || trips[0];

  function createTrip(name, { budget = 0, currency = 'USD', startDate = '', endDate = '' } = {}) {
    const newTrip = {
      id: generateTripId(),
      name,
      budget: parseFloat(budget) || 0,
      currency,
      startDate,
      endDate,
      createdAt: new Date().toISOString(),
    };
    setTrips(prev => [...prev, newTrip]);
    setActiveTripId(newTrip.id);
    return newTrip;
  }

  function updateTrip(id, changes) {
    setTrips(prev => prev.map(t => t.id === id ? { ...t, ...changes } : t));
  }

  function deleteTrip(id) {
    if (trips.length <= 1) return;
    setTrips(prev => {
      const remaining = prev.filter(t => t.id !== id);
      if (activeTripId === id) setActiveTripId(remaining[0].id);
      return remaining;
    });
    try { localStorage.removeItem(`tt_expenses_${id}`); } catch {}
  }

  return { trips, activeTrip, activeTripId, setActiveTripId, createTrip, updateTrip, deleteTrip };
}
```

---

# PHASE 5 — COMPONENTS

### Create `src/components/Navbar.jsx`:

```jsx
import { useState, useEffect } from 'react';
import { CURRENCIES } from '../constants/currencies';

export default function Navbar({ activeTrip, trips, onTripChange, onCreateTrip, onThemeToggle, theme }) {
  const [scrolled, setScrolled] = useState(false);
  const [showTripMenu, setShowTripMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'sticky', top: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 24px', gap: '12px',
        background: scrolled ? 'var(--nav-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}
    >
      {/* Logo */}
      <div style={{ fontFamily: 'var(--font-head)', fontSize: '18px', fontWeight: 700, color: 'var(--text-1)', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>✈</span>
        Trip<span style={{ color: 'var(--accent)' }}>Tally</span>
      </div>

      {/* Trip selector */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setShowTripMenu(v => !v)}
          aria-label="Switch trip"
          style={{
            background: 'var(--bg-raised)', border: '1px solid var(--border-2)',
            borderRadius: 'var(--r1)', padding: '6px 14px',
            color: 'var(--text-1)', fontSize: '12px', fontWeight: 500,
            display: 'flex', alignItems: 'center', gap: '6px',
          }}
        >
          {activeTrip?.name || 'Select Trip'} <span style={{ color: 'var(--text-3)', fontSize: '10px' }}>▾</span>
        </button>

        {showTripMenu && (
          <div style={{
            position: 'absolute', top: 'calc(100% + 6px)', left: 0, minWidth: '180px',
            background: 'var(--bg-raised)', border: '1px solid var(--border-2)',
            borderRadius: 'var(--r2)', boxShadow: 'var(--shadow)', zIndex: 200, padding: '6px',
          }}>
            {trips.map(t => (
              <button
                key={t.id}
                onClick={() => { onTripChange(t.id); setShowTripMenu(false); }}
                style={{
                  width: '100%', textAlign: 'left', padding: '7px 10px',
                  background: t.id === activeTrip?.id ? 'var(--accent-bg)' : 'transparent',
                  color: t.id === activeTrip?.id ? 'var(--accent)' : 'var(--text-1)',
                  border: 'none', borderRadius: 'var(--r1)', fontSize: '12px',
                }}
              >
                {t.name}
              </button>
            ))}
            <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '4px 0' }} />
            <button
              onClick={() => { onCreateTrip(); setShowTripMenu(false); }}
              style={{
                width: '100%', textAlign: 'left', padding: '7px 10px',
                background: 'transparent', color: 'var(--accent)', border: 'none',
                borderRadius: 'var(--r1)', fontSize: '12px',
              }}
            >
              + New Trip
            </button>
          </div>
        )}
      </div>

      {/* Right controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          onClick={onThemeToggle}
          aria-label="Toggle theme"
          style={{
            background: 'var(--bg-raised)', border: '1px solid var(--border)',
            borderRadius: 'var(--rpill)', padding: '6px 12px',
            color: 'var(--text-2)', fontSize: '14px',
          }}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
}
```

### Create `src/components/ExpenseForm.jsx`:

```jsx
import { useState } from 'react';
import { CATEGORIES } from '../constants/categories';
import { validateExpense } from '../utils/validators';
import { formatCurrency } from '../utils/formatters';

export default function ExpenseForm({ onAdd, currency }) {
  const today = new Date().toISOString().split('T')[0];
  const empty = { description: '', amount: '', category: 'food', date: today, note: '' };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function set(field, value) {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: null }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const { isValid, errors: errs } = validateExpense(form);
    if (!isValid) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      onAdd(form);
      setForm(empty);
      setErrors({});
      setLoading(false);
    }, 120);
  }

  const inputStyle = (field) => ({
    background: 'var(--bg-raised)', border: `1px solid ${errors[field] ? 'var(--danger)' : 'var(--border-2)'}`,
    borderRadius: 'var(--r1)', padding: '9px 12px', color: 'var(--text-1)',
    fontSize: '13px', width: '100%', outline: 'none',
    transition: 'border-color 0.2s ease',
  });

  return (
    <form onSubmit={handleSubmit} noValidate style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--r2)', padding: '20px', marginBottom: '16px' }}>
      <div style={{ fontFamily: 'var(--font-head)', fontSize: '13px', fontWeight: 600, color: 'var(--text-1)', marginBottom: '16px', letterSpacing: '-0.01em' }}>
        Add Expense
      </div>

      {/* Description */}
      <div style={{ marginBottom: '12px' }}>
        <label htmlFor="description" style={{ display: 'block', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: '5px' }}>
          Description
        </label>
        <input
          id="description" type="text" value={form.description}
          onChange={e => set('description', e.target.value)}
          placeholder="e.g. Hotel night 1"
          style={inputStyle('description')}
        />
        {errors.description && <div style={{ color: 'var(--danger)', fontSize: '10px', marginTop: '4px' }}>{errors.description}</div>}
      </div>

      {/* Amount + Category row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '12px' }}>
        <div>
          <label htmlFor="amount" style={{ display: 'block', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: '5px' }}>
            Amount ({currency})
          </label>
          <input
            id="amount" type="number" min="0.01" step="0.01" value={form.amount}
            onChange={e => set('amount', e.target.value)}
            placeholder="0.00"
            style={inputStyle('amount')}
          />
          {errors.amount && <div style={{ color: 'var(--danger)', fontSize: '10px', marginTop: '4px' }}>{errors.amount}</div>}
        </div>

        <div>
          <label htmlFor="category" style={{ display: 'block', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: '5px' }}>
            Category
          </label>
          <select
            id="category" value={form.category}
            onChange={e => set('category', e.target.value)}
            style={{ ...inputStyle('category'), appearance: 'none' }}
          >
            {CATEGORIES.map(c => (
              <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Date */}
      <div style={{ marginBottom: '16px' }}>
        <label htmlFor="date" style={{ display: 'block', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: '5px' }}>
          Date
        </label>
        <input
          id="date" type="date" value={form.date}
          onChange={e => set('date', e.target.value)}
          style={inputStyle('date')}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        style={{
          width: '100%', padding: '10px', background: 'var(--accent)', color: 'var(--bg-page)',
          border: 'none', borderRadius: 'var(--r1)', fontFamily: 'var(--font-head)',
          fontSize: '13px', fontWeight: 700, letterSpacing: '0.04em',
          opacity: loading ? 0.7 : 1, transition: 'opacity 0.2s ease, transform 0.15s ease',
          transform: loading ? 'scale(0.98)' : 'scale(1)',
        }}
      >
        {loading ? 'Adding...' : '+ Add Expense'}
      </button>
    </form>
  );
}
```

### Create `src/components/ExpenseItem.jsx`:

```jsx
import { useState } from 'react';
import { CATEGORIES, CATEGORY_MAP } from '../constants/categories';
import { formatCurrency, formatDate } from '../utils/formatters';
import { validateExpense } from '../utils/validators';

export default function ExpenseItem({ expense, onRemove, onUpdate, currency }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...expense, amount: String(expense.amount) });
  const [errors, setErrors] = useState({});
  const cat = CATEGORY_MAP[expense.category] || CATEGORY_MAP['other'];

  function saveEdit() {
    const { isValid, errors: errs } = validateExpense(form);
    if (!isValid) { setErrors(errs); return; }
    onUpdate(expense.id, form);
    setEditing(false);
    setErrors({});
  }

  function cancelEdit() {
    setForm({ ...expense, amount: String(expense.amount) });
    setEditing(false);
    setErrors({});
  }

  if (editing) {
    return (
      <li style={{ background: 'var(--bg-surface)', border: '1px solid var(--accent-dim)', borderRadius: 'var(--r2)', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
          style={{ background: 'var(--bg-raised)', border: `1px solid ${errors.description ? 'var(--danger)' : 'var(--border-2)'}`, borderRadius: 'var(--r1)', padding: '7px 10px', color: 'var(--text-1)', fontSize: '12px' }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <input type="number" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
            style={{ background: 'var(--bg-raised)', border: `1px solid ${errors.amount ? 'var(--danger)' : 'var(--border-2)'}`, borderRadius: 'var(--r1)', padding: '7px 10px', color: 'var(--text-1)', fontSize: '12px' }} />
          <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
            style={{ background: 'var(--bg-raised)', border: '1px solid var(--border-2)', borderRadius: 'var(--r1)', padding: '7px 10px', color: 'var(--text-1)', fontSize: '12px' }}>
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>)}
          </select>
        </div>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
          <button onClick={cancelEdit} style={{ padding: '5px 12px', background: 'var(--bg-hover)', border: '1px solid var(--border-2)', borderRadius: 'var(--r1)', color: 'var(--text-2)', fontSize: '11px' }}>Cancel</button>
          <button onClick={saveEdit} style={{ padding: '5px 12px', background: 'var(--accent)', border: 'none', borderRadius: 'var(--r1)', color: 'var(--bg-page)', fontSize: '11px', fontWeight: 600 }}>Save</button>
        </div>
      </li>
    );
  }

  return (
    <li
      onClick={() => setEditing(true)}
      style={{
        background: 'var(--bg-surface)', border: '1px solid var(--border)',
        borderRadius: 'var(--r2)', padding: '11px 14px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px',
        cursor: 'pointer', transition: 'border-color 0.2s ease, background 0.2s ease',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-2)'; e.currentTarget.style.background = 'var(--bg-raised)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--bg-surface)'; }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: 0 }}>
        <span style={{ fontSize: '18px', flexShrink: 0 }}>{cat.emoji}</span>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: '13px', color: 'var(--text-1)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{expense.description}</div>
          <div style={{ fontSize: '9px', color: 'var(--text-3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '2px' }}>{cat.label} · {formatDate(expense.date)}</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
        <div style={{ fontFamily: 'var(--font-head)', fontSize: '14px', fontWeight: 700, color: 'var(--accent)' }}>
          {formatCurrency(expense.amount, currency)}
        </div>
        <button
          onClick={e => { e.stopPropagation(); onRemove(expense.id); }}
          aria-label={`Remove ${expense.description}`}
          style={{ background: 'none', border: 'none', color: 'var(--text-3)', fontSize: '14px', padding: '2px 4px', borderRadius: 'var(--r1)', transition: 'color 0.15s ease' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--danger)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}
        >
          ✕
        </button>
      </div>
    </li>
  );
}
```

### Create `src/components/ExpenseList.jsx`:

```jsx
import { useState, useMemo } from 'react';
import ExpenseItem from './ExpenseItem';
import { CATEGORIES } from '../constants/categories';

export default function ExpenseList({ expenses, onRemove, onUpdate, currency, onClearAll }) {
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

  const filtered = useMemo(() => {
    let list = [...expenses];
    if (search.trim()) list = list.filter(e => e.description.toLowerCase().includes(search.toLowerCase()));
    if (filterCat !== 'all') list = list.filter(e => e.category === filterCat);
    switch (sortBy) {
      case 'amount-desc': list.sort((a, b) => b.amount - a.amount); break;
      case 'amount-asc':  list.sort((a, b) => a.amount - b.amount); break;
      case 'date-asc':    list.sort((a, b) => a.date.localeCompare(b.date)); break;
      default:            list.sort((a, b) => b.date.localeCompare(a.date));
    }
    return list;
  }, [expenses, search, filterCat, sortBy]);

  if (expenses.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '48px 24px', border: '1px dashed var(--border-2)', borderRadius: 'var(--r2)', background: 'var(--bg-surface)' }}>
        <div style={{ fontSize: '36px', marginBottom: '12px' }}>✈️</div>
        <div style={{ fontFamily: 'var(--font-head)', fontSize: '16px', fontWeight: 600, color: 'var(--text-1)', marginBottom: '6px' }}>No expenses yet</div>
        <div style={{ fontSize: '12px', color: 'var(--text-2)' }}>Add your first expense above to get started.</div>
      </div>
    );
  }

  return (
    <div>
      {/* Controls */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '8px', marginBottom: '12px' }}>
        <input
          type="search" placeholder="Search expenses..." value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ background: 'var(--bg-raised)', border: '1px solid var(--border-2)', borderRadius: 'var(--r1)', padding: '7px 12px', color: 'var(--text-1)', fontSize: '12px' }}
        />
        <select value={filterCat} onChange={e => setFilterCat(e.target.value)}
          style={{ background: 'var(--bg-raised)', border: '1px solid var(--border-2)', borderRadius: 'var(--r1)', padding: '7px 10px', color: 'var(--text-1)', fontSize: '11px' }}>
          <option value="all">All categories</option>
          {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>)}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}
          style={{ background: 'var(--bg-raised)', border: '1px solid var(--border-2)', borderRadius: 'var(--r1)', padding: '7px 10px', color: 'var(--text-1)', fontSize: '11px' }}>
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Highest amount</option>
          <option value="amount-asc">Lowest amount</option>
        </select>
      </div>

      {/* Count + clear */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <div style={{ fontSize: '10px', color: 'var(--text-3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          {filtered.length} of {expenses.length} expenses
        </div>
        <button onClick={onClearAll}
          style={{ background: 'none', border: 'none', color: 'var(--text-3)', fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--danger)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}
        >
          Clear all
        </button>
      </div>

      <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {filtered.map(e => (
          <ExpenseItem key={e.id} expense={e} onRemove={onRemove} onUpdate={onUpdate} currency={currency} />
        ))}
      </ul>
    </div>
  );
}
```

### Create `src/components/SummaryPanel.jsx`:

```jsx
import { formatCurrency } from '../utils/formatters';
import { getBudgetStatus } from '../utils/calculations';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { useState } from 'react';

export default function SummaryPanel({ total, byCategory, byDay, budget, currency, onExport }) {
  const { pct, status, remaining } = getBudgetStatus(total, budget);
  const [chartType, setChartType] = useState('donut');

  const budgetColor = status === 'over' ? 'var(--danger)' : status === 'warning' ? 'var(--warning)' : 'var(--accent)';

  return (
    <aside style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

      {/* Total card */}
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--r2)', padding: '20px' }}>
        <div style={{ fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: '4px' }}>Total Spent</div>
        <div style={{ fontFamily: 'var(--font-head)', fontSize: '32px', fontWeight: 800, color: 'var(--text-1)', letterSpacing: '-0.03em' }}>
          {formatCurrency(total, currency)}
        </div>
        {budget > 0 && (
          <div style={{ fontSize: '11px', color: 'var(--text-2)', marginTop: '4px' }}>
            {remaining >= 0
              ? <span style={{ color: 'var(--success)' }}>{formatCurrency(remaining, currency)} remaining</span>
              : <span style={{ color: 'var(--danger)' }}>{formatCurrency(Math.abs(remaining), currency)} over budget</span>
            }
          </div>
        )}
      </div>

      {/* Budget meter */}
      {budget > 0 && (
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--r2)', padding: '16px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <div style={{ fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-3)' }}>Budget — {formatCurrency(budget, currency)}</div>
            <div style={{ fontSize: '10px', color: budgetColor, fontWeight: 600 }}>{pct.toFixed(0)}% used</div>
          </div>
          <div style={{ height: '6px', background: 'var(--bg-hover)', borderRadius: 'var(--rpill)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${pct}%`, background: `linear-gradient(90deg, var(--accent), ${budgetColor})`, borderRadius: 'var(--rpill)', transition: 'width 0.6s var(--ease)' }} />
          </div>
        </div>
      )}

      {/* Chart */}
      {byCategory.length > 0 && (
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--r2)', padding: '16px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-3)' }}>Breakdown</div>
            <div style={{ display: 'flex', gap: '4px' }}>
              {['donut', 'bar'].map(t => (
                <button key={t} onClick={() => setChartType(t)}
                  style={{ padding: '3px 8px', background: chartType === t ? 'var(--accent-bg)' : 'transparent', border: `1px solid ${chartType === t ? 'var(--accent-dim)' : 'var(--border)'}`, borderRadius: 'var(--r1)', color: chartType === t ? 'var(--accent)' : 'var(--text-3)', fontSize: '9px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <ResponsiveContainer width="100%" height={180}>
            {chartType === 'donut' ? (
              <PieChart>
                <Pie data={byCategory} dataKey="total" nameKey="label" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {byCategory.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(v, currency)} contentStyle={{ background: 'var(--bg-raised)', border: '1px solid var(--border-2)', borderRadius: '6px', fontSize: '11px' }} />
              </PieChart>
            ) : (
              <BarChart data={byCategory} layout="vertical">
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="label" width={90} tick={{ fontSize: 10, fill: 'var(--text-2)' }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v) => formatCurrency(v, currency)} contentStyle={{ background: 'var(--bg-raised)', border: '1px solid var(--border-2)', borderRadius: '6px', fontSize: '11px' }} />
                <Bar dataKey="total" radius={[0,4,4,0]}>
                  {byCategory.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Bar>
              </BarChart>
            )}
          </ResponsiveContainer>

          {/* Legend */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '8px' }}>
            {byCategory.map(c => (
              <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: c.color, flexShrink: 0 }} />
                  <span style={{ fontSize: '11px', color: 'var(--text-2)' }}>{c.emoji} {c.label}</span>
                </div>
                <span style={{ fontFamily: 'var(--font-head)', fontSize: '12px', fontWeight: 600, color: 'var(--text-1)' }}>{formatCurrency(c.total, currency)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Export */}
      <button
        onClick={onExport}
        style={{
          width: '100%', padding: '10px', background: 'var(--bg-surface)', border: '1px solid var(--border-2)',
          borderRadius: 'var(--r2)', color: 'var(--text-1)', fontSize: '12px', fontFamily: 'var(--font-head)',
          fontWeight: 600, letterSpacing: '0.04em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          transition: 'border-color 0.2s ease',
        }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-2)'}
      >
        📤 Export to CSV
      </button>

    </aside>
  );
}
```

---

# PHASE 6 — MAIN App.jsx

Replace `src/App.js` entirely with `src/App.jsx`:

```jsx
import { useState } from 'react';
import Navbar from './components/Navbar';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import SummaryPanel from './components/SummaryPanel';
import { useExpenses } from './hooks/useExpenses';
import { useTrips } from './hooks/useTrips';
import { useLocalStorage } from './hooks/useLocalStorage';
import { exportToCSV } from './utils/formatters';

export default function App() {
  const [theme, setTheme] = useLocalStorage('tt_theme', 'dark');
  const { trips, activeTrip, activeTripId, setActiveTripId, createTrip } = useTrips();
  const { expenses, addExpense, removeExpense, updateExpense, clearAll, total, byCategory, byDay } = useExpenses(activeTripId);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  }

  function handleCreateTrip() {
    const name = prompt('Trip name:');
    if (name && name.trim()) createTrip(name.trim());
  }

  function handleExport() {
    exportToCSV(expenses, activeTrip?.name || 'trip', activeTrip?.currency || 'USD');
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-page)' }}>
      <a href="#main" style={{ position: 'absolute', top: '-100%', left: '16px', padding: '8px 16px', background: 'var(--accent)', color: 'var(--bg-page)', borderRadius: '0 0 4px 4px', zIndex: 10001, transition: 'top 0.15s ease', fontSize: '12px', fontWeight: 600 }}
        onFocus={e => e.currentTarget.style.top = '0'}
        onBlur={e => e.currentTarget.style.top = '-100%'}
      >
        Skip to main content
      </a>

      <Navbar
        activeTrip={activeTrip}
        trips={trips}
        onTripChange={setActiveTripId}
        onCreateTrip={handleCreateTrip}
        onThemeToggle={toggleTheme}
        theme={theme}
      />

      <main id="main" style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' }}>
        {/* Trip header */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{ fontSize: '9px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-3)', marginBottom: '4px' }}>Current Trip</div>
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(24px, 4vw, 40px)', fontWeight: 800, color: 'var(--text-1)', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
            {activeTrip?.name || 'My Trip'}
          </h1>
          {expenses.length > 0 && (
            <div style={{ fontSize: '11px', color: 'var(--text-2)', marginTop: '4px' }}>
              {expenses.length} expense{expenses.length !== 1 ? 's' : ''} recorded
            </div>
          )}
        </div>

        {/* Layout: 2 columns on desktop */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 320px', gap: '24px', alignItems: 'start' }}>
          {/* Left column */}
          <div>
            <ExpenseForm
              onAdd={addExpense}
              currency={activeTrip?.currency || 'USD'}
            />
            <ExpenseList
              expenses={expenses}
              onRemove={removeExpense}
              onUpdate={updateExpense}
              onClearAll={clearAll}
              currency={activeTrip?.currency || 'USD'}
            />
          </div>

          {/* Right column */}
          <SummaryPanel
            total={total}
            byCategory={byCategory}
            byDay={byDay}
            budget={activeTrip?.budget || 0}
            currency={activeTrip?.currency || 'USD'}
            onExport={handleExport}
          />
        </div>
      </main>

      <footer style={{ borderTop: '1px solid var(--border)', padding: '20px 24px', textAlign: 'center', marginTop: '48px' }}>
        <div style={{ fontSize: '10px', color: 'var(--text-3)', letterSpacing: '0.1em' }}>
          TRIP TALLY · Built with React · All data stored locally
        </div>
      </footer>
    </div>
  );
}
```

---

# PHASE 7 — RESPONSIVE STYLES

Add to `src/index.css`:

```css
/* ── RESPONSIVE ── */
@media (max-width: 768px) {
  main > div[style*="grid-template-columns"] {
    grid-template-columns: 1fr !important;
  }
}
```

---

# VERIFY

After all changes:
- [ ] `npm run dev` starts without errors on Vite
- [ ] Adding an expense persists after page refresh
- [ ] Dark/light toggle works on all components
- [ ] Multiple trips can be created and switched
- [ ] Donut and bar charts render correctly
- [ ] CSV export downloads a valid file
- [ ] Search, filter, and sort all function
- [ ] Inline edit (click any expense) works
- [ ] Budget meter shows when trip has a budget set
- [ ] key={expense.id} used everywhere (not item.name)
```
