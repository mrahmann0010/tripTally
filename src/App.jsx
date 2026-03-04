import { useState } from "react";
import Navbar from "./components/Navbar";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryPanel from "./components/SummaryPanel";
import { useExpenses } from "./hooks/useExpenses";
import { useTrips } from "./hooks/useTrips";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { exportToCSV } from "./utils/formatters";
import { formatCurrency } from "./utils/formatters";
import { CURRENCIES } from "./constants/currencies";

export default function App() {
  const [theme, setTheme] = useLocalStorage("tt_theme", "dark");
  const {
    trips,
    activeTrip,
    activeTripId,
    setActiveTripId,
    createTrip,
    updateTrip,
  } = useTrips();
  const {
    expenses,
    addExpense,
    removeExpense,
    updateExpense,
    clearAll,
    total,
    byCategory,
    byDay,
  } = useExpenses(activeTripId);
  const [editingTripName, setEditingTripName] = useState(false);
  const [tripNameDraft, setTripNameDraft] = useState("");

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  }

  function handleCreateTrip() {
    const name = prompt("Trip name:");
    if (name && name.trim()) createTrip(name.trim());
  }

  function handleExport() {
    exportToCSV(
      expenses,
      activeTrip?.name || "trip",
      activeTrip?.currency || "USD",
    );
  }

  function startEditTripName() {
    setTripNameDraft(activeTrip?.name || "");
    setEditingTripName(true);
  }

  function saveTripName() {
    if (tripNameDraft.trim())
      updateTrip(activeTripId, { name: tripNameDraft.trim() });
    setEditingTripName(false);
  }

  const currency = activeTrip?.currency || "USD";
  const budget = activeTrip?.budget || 0;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-page)" }}>
      {/* Skip link for accessibility */}
      <a
        href="#main"
        style={{
          position: "absolute",
          top: "-100%",
          left: "16px",
          padding: "8px 16px",
          background: "var(--accent)",
          color: "var(--bg-page)",
          borderRadius: "0 0 4px 4px",
          zIndex: 10001,
          transition: "top 0.15s ease",
          fontSize: "12px",
          fontWeight: 600,
        }}
        onFocus={(e) => (e.currentTarget.style.top = "0")}
        onBlur={(e) => (e.currentTarget.style.top = "-100%")}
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

      <main
        id="main"
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 24px" }}
      >
        {/* Trip header */}
        <div
          style={{
            marginBottom: "28px",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            {editingTripName ? (
              <div
                style={{ display: "flex", gap: "8px", alignItems: "center" }}
              >
                <input
                  value={tripNameDraft}
                  onChange={(e) => setTripNameDraft(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && saveTripName()}
                  autoFocus
                  style={{
                    background: "var(--bg-raised)",
                    border: "1px solid var(--accent)",
                    borderRadius: "var(--r1)",
                    padding: "6px 10px",
                    color: "var(--text-1)",
                    fontFamily: "var(--font-head)",
                    fontSize: "20px",
                    fontWeight: 700,
                  }}
                />
                <button
                  onClick={saveTripName}
                  style={{
                    padding: "6px 12px",
                    background: "var(--accent)",
                    border: "none",
                    borderRadius: "var(--r1)",
                    color: "var(--bg-page)",
                    fontSize: "12px",
                  }}
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingTripName(false)}
                  style={{
                    padding: "6px 12px",
                    background: "transparent",
                    border: "1px solid var(--border-2)",
                    borderRadius: "var(--r1)",
                    color: "var(--text-2)",
                    fontSize: "12px",
                  }}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <h1
                onClick={startEditTripName}
                style={{
                  fontFamily: "var(--font-head)",
                  fontSize: "24px",
                  fontWeight: 800,
                  color: "var(--text-1)",
                  cursor: "pointer",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.2,
                }}
                title="Click to rename"
              >
                {activeTrip?.name || "My Trip"}{" "}
                <span
                  style={{
                    fontSize: "14px",
                    color: "var(--text-3)",
                    fontWeight: 400,
                  }}
                >
                  ✏️
                </span>
              </h1>
            )}
            <div
              style={{
                fontSize: "12px",
                color: "var(--text-3)",
                marginTop: "4px",
              }}
            >
              {expenses.length} expenses · {formatCurrency(total, currency)}{" "}
              total
            </div>
          </div>

          {/* Currency + Budget inline settings */}
          <div
            style={{
              display: "flex",
              gap: "8px",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <select
              value={currency}
              onChange={(e) =>
                updateTrip(activeTripId, { currency: e.target.value })
              }
              style={{
                background: "var(--bg-raised)",
                border: "1px solid var(--border-2)",
                borderRadius: "var(--r1)",
                padding: "6px 10px",
                color: "var(--text-1)",
                fontSize: "12px",
                outline: "none",
              }}
              title="Trip currency"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.symbol} {c.code}
                </option>
              ))}
            </select>

            <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <label
                style={{
                  fontSize: "10px",
                  color: "var(--text-3)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                Budget
              </label>
              <input
                type="number"
                min="0"
                step="1"
                value={budget || ""}
                onChange={(e) =>
                  updateTrip(activeTripId, {
                    budget: parseFloat(e.target.value) || 0,
                  })
                }
                placeholder="0"
                style={{
                  background: "var(--bg-raised)",
                  border: "1px solid var(--border-2)",
                  borderRadius: "var(--r1)",
                  padding: "6px 10px",
                  color: "var(--text-1)",
                  fontSize: "12px",
                  width: "100px",
                  outline: "none",
                }}
              />
            </div>
          </div>
        </div>

        {/* Main two-column layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 340px",
            gap: "24px",
            alignItems: "start",
          }}
        >
          {/* Left column */}
          <div>
            <ExpenseForm onAdd={addExpense} currency={currency} />
            <ExpenseList
              expenses={expenses}
              onRemove={removeExpense}
              onUpdate={updateExpense}
              currency={currency}
              onClearAll={clearAll}
            />
          </div>

          {/* Right column */}
          <SummaryPanel
            total={total}
            byCategory={byCategory}
            byDay={byDay}
            budget={budget}
            currency={currency}
            onExport={handleExport}
          />
        </div>
      </main>

      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "20px 24px",
          textAlign: "center",
          marginTop: "48px",
        }}
      >
        <div
          style={{
            fontSize: "10px",
            color: "var(--text-3)",
            letterSpacing: "0.1em",
          }}
        >
          TRIP TALLY · Track every expense, every trip.
        </div>
      </footer>
    </div>
  );
}
