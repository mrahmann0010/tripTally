import { useState, useMemo } from "react";
import ExpenseItem from "./ExpenseItem";
import { CATEGORIES } from "../constants/categories";

export default function ExpenseList({
  expenses,
  onRemove,
  onUpdate,
  currency,
  onClearAll,
}) {
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("all");
  const [sortBy, setSortBy] = useState("date-desc");

  const filtered = useMemo(() => {
    let list = [...expenses];
    if (search.trim())
      list = list.filter((e) =>
        e.description.toLowerCase().includes(search.toLowerCase()),
      );
    if (filterCat !== "all")
      list = list.filter((e) => e.category === filterCat);
    switch (sortBy) {
      case "amount-desc":
        list.sort((a, b) => b.amount - a.amount);
        break;
      case "amount-asc":
        list.sort((a, b) => a.amount - b.amount);
        break;
      case "date-asc":
        list.sort((a, b) => a.date.localeCompare(b.date));
        break;
      default:
        list.sort((a, b) => b.date.localeCompare(a.date));
    }
    return list;
  }, [expenses, search, filterCat, sortBy]);

  const controlStyle = {
    background: "var(--bg-raised)",
    border: "1px solid var(--border-2)",
    borderRadius: "var(--r1)",
    padding: "8px 10px",
    color: "var(--text-1)",
    fontSize: "12px",
    outline: "none",
    width: "100%",
  };

  if (expenses.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "48px 24px",
          border: "1px dashed var(--border-2)",
          borderRadius: "var(--r2)",
          background: "var(--bg-surface)",
        }}
      >
        <div style={{ fontSize: "36px", marginBottom: "12px" }}>✈️</div>
        <div
          style={{
            fontFamily: "var(--font-head)",
            fontSize: "14px",
            fontWeight: 600,
            color: "var(--text-1)",
            marginBottom: "6px",
          }}
        >
          No expenses yet
        </div>
        <div style={{ fontSize: "12px", color: "var(--text-2)" }}>
          Add your first expense above to get started.
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Controls */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto auto",
          gap: "8px",
          marginBottom: "12px",
        }}
      >
        <input
          type="text"
          placeholder="Search expenses…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={controlStyle}
        />
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          style={controlStyle}
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.emoji} {c.label}
            </option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={controlStyle}
        >
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Highest amount</option>
          <option value="amount-asc">Lowest amount</option>
        </select>
      </div>

      {/* Count + clear */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "8px",
        }}
      >
        <div
          style={{
            fontSize: "10px",
            color: "var(--text-3)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          {filtered.length} {filtered.length === 1 ? "expense" : "expenses"}
          {filtered.length !== expenses.length &&
            ` (filtered from ${expenses.length})`}
        </div>
        <button
          onClick={onClearAll}
          style={{
            background: "transparent",
            border: "1px solid var(--border-2)",
            borderRadius: "var(--r1)",
            color: "var(--danger)",
            fontSize: "10px",
            padding: "4px 10px",
            letterSpacing: "0.05em",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--danger-bg)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
        >
          Clear all
        </button>
      </div>

      <ul style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {filtered.map((e) => (
          <ExpenseItem
            key={e.id}
            expense={e}
            onRemove={onRemove}
            onUpdate={onUpdate}
            currency={currency}
          />
        ))}
      </ul>
    </div>
  );
}
