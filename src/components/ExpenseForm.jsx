import { useState } from "react";
import { CATEGORIES } from "../constants/categories";
import { validateExpense } from "../utils/validators";

export default function ExpenseForm({ onAdd, currency }) {
  const today = new Date().toISOString().split("T")[0];
  const empty = {
    description: "",
    amount: "",
    category: "food",
    date: today,
    note: "",
  };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: null }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const { isValid, errors: errs } = validateExpense(form);
    if (!isValid) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      onAdd(form);
      setForm(empty);
      setErrors({});
      setLoading(false);
    }, 120);
  }

  const inputStyle = (field) => ({
    background: "var(--bg-raised)",
    border: `1px solid ${errors[field] ? "var(--danger)" : "var(--border-2)"}`,
    borderRadius: "var(--r1)",
    padding: "9px 12px",
    color: "var(--text-1)",
    fontSize: "13px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s ease",
  });

  const labelStyle = {
    display: "block",
    fontSize: "9px",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "var(--text-3)",
    marginBottom: "5px",
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--r2)",
        padding: "20px",
        marginBottom: "16px",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-head)",
          fontSize: "13px",
          fontWeight: 600,
          color: "var(--text-1)",
          marginBottom: "16px",
          letterSpacing: "-0.01em",
        }}
      >
        Add Expense
      </div>

      {/* Description */}
      <div style={{ marginBottom: "12px" }}>
        <label htmlFor="description" style={labelStyle}>
          Description
        </label>
        <input
          id="description"
          type="text"
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="e.g. Ramen at Ichiran"
          style={inputStyle("description")}
        />
        {errors.description && (
          <div
            style={{
              color: "var(--danger)",
              fontSize: "10px",
              marginTop: "4px",
            }}
          >
            {errors.description}
          </div>
        )}
      </div>

      {/* Amount + Category row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          marginBottom: "12px",
        }}
      >
        <div>
          <label htmlFor="amount" style={labelStyle}>
            Amount ({currency})
          </label>
          <input
            id="amount"
            type="number"
            min="0"
            step="0.01"
            value={form.amount}
            onChange={(e) => set("amount", e.target.value)}
            placeholder="0.00"
            style={inputStyle("amount")}
          />
          {errors.amount && (
            <div
              style={{
                color: "var(--danger)",
                fontSize: "10px",
                marginTop: "4px",
              }}
            >
              {errors.amount}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="category" style={labelStyle}>
            Category
          </label>
          <select
            id="category"
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
            style={{ ...inputStyle("category"), cursor: "pointer" }}
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.emoji} {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Date */}
      <div style={{ marginBottom: "16px" }}>
        <label htmlFor="date" style={labelStyle}>
          Date
        </label>
        <input
          id="date"
          type="date"
          value={form.date}
          onChange={(e) => set("date", e.target.value)}
          style={inputStyle("date")}
        />
        {errors.date && (
          <div
            style={{
              color: "var(--danger)",
              fontSize: "10px",
              marginTop: "4px",
            }}
          >
            {errors.date}
          </div>
        )}
      </div>

      {/* Note (optional) */}
      <div style={{ marginBottom: "16px" }}>
        <label htmlFor="note" style={labelStyle}>
          Note (optional)
        </label>
        <input
          id="note"
          type="text"
          value={form.note}
          onChange={(e) => set("note", e.target.value)}
          placeholder="Any extra details..."
          style={inputStyle("note")}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        style={{
          width: "100%",
          padding: "10px",
          background: "var(--accent)",
          color: "var(--bg-page)",
          border: "none",
          borderRadius: "var(--r1)",
          fontSize: "13px",
          fontWeight: 600,
          fontFamily: "var(--font-head)",
          letterSpacing: "-0.01em",
          transition: "opacity 0.2s ease, transform 0.1s ease",
          opacity: loading ? 0.7 : 1,
          transform: loading ? "scale(0.98)" : "scale(1)",
        }}
      >
        {loading ? "Adding..." : "+ Add Expense"}
      </button>
    </form>
  );
}
