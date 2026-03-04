import { useState } from "react";
import { CATEGORIES, CATEGORY_MAP } from "../constants/categories";
import { formatCurrency, formatDate } from "../utils/formatters";
import { validateExpense } from "../utils/validators";

export default function ExpenseItem({ expense, onRemove, onUpdate, currency }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    ...expense,
    amount: String(expense.amount),
  });
  const [errors, setErrors] = useState({});
  const cat = CATEGORY_MAP[expense.category] || CATEGORY_MAP["other"];

  function saveEdit() {
    const { isValid, errors: errs } = validateExpense(form);
    if (!isValid) {
      setErrors(errs);
      return;
    }
    onUpdate(expense.id, form);
    setEditing(false);
    setErrors({});
  }

  function cancelEdit() {
    setForm({ ...expense, amount: String(expense.amount) });
    setEditing(false);
    setErrors({});
  }

  const fieldStyle = {
    background: "var(--bg-raised)",
    border: "1px solid var(--border-2)",
    borderRadius: "var(--r1)",
    padding: "7px 10px",
    color: "var(--text-1)",
    fontSize: "12px",
    width: "100%",
    outline: "none",
  };

  if (editing) {
    return (
      <li
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--accent-dim)",
          borderRadius: "var(--r2)",
          padding: "12px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        <input
          value={form.description}
          onChange={(e) =>
            setForm((f) => ({ ...f, description: e.target.value }))
          }
          style={{
            ...fieldStyle,
            borderColor: errors.description
              ? "var(--danger)"
              : "var(--border-2)",
          }}
          placeholder="Description"
        />
        {errors.description && (
          <div style={{ color: "var(--danger)", fontSize: "10px" }}>
            {errors.description}
          </div>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px",
          }}
        >
          <div>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.amount}
              onChange={(e) =>
                setForm((f) => ({ ...f, amount: e.target.value }))
              }
              style={{
                ...fieldStyle,
                borderColor: errors.amount
                  ? "var(--danger)"
                  : "var(--border-2)",
              }}
              placeholder="Amount"
            />
            {errors.amount && (
              <div style={{ color: "var(--danger)", fontSize: "10px" }}>
                {errors.amount}
              </div>
            )}
          </div>
          <select
            value={form.category}
            onChange={(e) =>
              setForm((f) => ({ ...f, category: e.target.value }))
            }
            style={fieldStyle}
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.emoji} {c.label}
              </option>
            ))}
          </select>
        </div>

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
          style={{
            ...fieldStyle,
            borderColor: errors.date ? "var(--danger)" : "var(--border-2)",
          }}
        />
        {errors.date && (
          <div style={{ color: "var(--danger)", fontSize: "10px" }}>
            {errors.date}
          </div>
        )}

        <input
          type="text"
          value={form.note || ""}
          onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
          placeholder="Note (optional)"
          style={fieldStyle}
        />

        <div
          style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}
        >
          <button
            onClick={cancelEdit}
            style={{
              padding: "6px 14px",
              background: "transparent",
              border: "1px solid var(--border-2)",
              borderRadius: "var(--r1)",
              color: "var(--text-2)",
              fontSize: "12px",
            }}
          >
            Cancel
          </button>
          <button
            onClick={saveEdit}
            style={{
              padding: "6px 14px",
              background: "var(--accent)",
              border: "none",
              borderRadius: "var(--r1)",
              color: "var(--bg-page)",
              fontSize: "12px",
              fontWeight: 600,
            }}
          >
            Save
          </button>
        </div>
      </li>
    );
  }

  return (
    <li
      onClick={() => setEditing(true)}
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--r2)",
        padding: "12px 14px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        cursor: "pointer",
        transition: "border-color 0.2s ease, background 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--border-2)";
        e.currentTarget.style.background = "var(--bg-raised)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.background = "var(--bg-surface)";
      }}
    >
      <span style={{ fontSize: "18px", flexShrink: 0 }}>{cat.emoji}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: "13px",
            color: "var(--text-1)",
            fontWeight: 500,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {expense.description}
        </div>
        <div
          style={{ fontSize: "10px", color: "var(--text-3)", marginTop: "2px" }}
        >
          {cat.label} · {formatDate(expense.date)}
          {expense.note && ` · ${expense.note}`}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-head)",
            fontSize: "14px",
            fontWeight: 700,
            color: "var(--accent)",
          }}
        >
          {formatCurrency(expense.amount, currency)}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(expense.id);
          }}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--text-3)",
            fontSize: "14px",
            padding: "2px 6px",
            borderRadius: "var(--r1)",
            lineHeight: 1,
            transition: "color 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--danger)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-3)")}
          title="Delete"
        >
          ×
        </button>
      </div>
    </li>
  );
}
