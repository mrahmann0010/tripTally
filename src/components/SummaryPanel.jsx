import { useState } from "react";
import { formatCurrency } from "../utils/formatters";
import { getBudgetStatus } from "../utils/calculations";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";

export default function SummaryPanel({
  total,
  byCategory,
  byDay,
  budget,
  currency,
  onExport,
}) {
  const { pct, status, remaining } = getBudgetStatus(total, budget);
  const [chartType, setChartType] = useState("donut");

  const budgetColor =
    status === "over"
      ? "var(--danger)"
      : status === "warning"
        ? "var(--warning)"
        : "var(--accent)";

  const cardStyle = {
    background: "var(--bg-surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--r2)",
    padding: "16px 20px",
  };

  const labelStyle = {
    fontSize: "9px",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "var(--text-3)",
    marginBottom: "4px",
  };

  return (
    <aside style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {/* Total card */}
      <div style={cardStyle}>
        <div style={labelStyle}>Total Spent</div>
        <div
          style={{
            fontFamily: "var(--font-head)",
            fontSize: "28px",
            fontWeight: 800,
            color: "var(--text-1)",
            lineHeight: 1.1,
          }}
        >
          {formatCurrency(total, currency)}
        </div>
        {byCategory.length > 0 && (
          <div
            style={{
              marginTop: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            {byCategory.map((cat) => (
              <div
                key={cat.id}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span style={{ fontSize: "13px" }}>{cat.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "2px",
                    }}
                  >
                    <span style={{ fontSize: "11px", color: "var(--text-2)" }}>
                      {cat.label}
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        color: "var(--text-1)",
                        fontWeight: 600,
                      }}
                    >
                      {formatCurrency(cat.total, currency)}
                    </span>
                  </div>
                  <div
                    style={{
                      height: "3px",
                      background: "var(--bg-raised)",
                      borderRadius: "2px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${total > 0 ? (cat.total / total) * 100 : 0}%`,
                        background: cat.color,
                        borderRadius: "2px",
                        transition: "width 0.4s var(--ease)",
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Budget meter */}
      {budget > 0 && (
        <div style={cardStyle}>
          <div style={labelStyle}>Budget</div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >
            <span
              style={{ fontSize: "12px", color: budgetColor, fontWeight: 600 }}
            >
              {status === "over"
                ? "Over budget!"
                : status === "warning"
                  ? "Almost there"
                  : "On track"}
            </span>
            <span style={{ fontSize: "12px", color: "var(--text-2)" }}>
              {formatCurrency(
                remaining >= 0 ? remaining : Math.abs(remaining),
                currency,
              )}
              {remaining >= 0 ? " left" : " over"}
            </span>
          </div>
          <div
            style={{
              height: "6px",
              background: "var(--bg-raised)",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${pct}%`,
                background: budgetColor,
                borderRadius: "4px",
                transition: "width 0.4s var(--ease)",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "4px",
            }}
          >
            <span style={{ fontSize: "10px", color: "var(--text-3)" }}>0</span>
            <span style={{ fontSize: "10px", color: "var(--text-3)" }}>
              {formatCurrency(budget, currency)}
            </span>
          </div>
        </div>
      )}

      {/* Chart */}
      {byCategory.length > 0 && (
        <div style={cardStyle}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <div style={labelStyle}>Breakdown</div>
            <div style={{ display: "flex", gap: "4px" }}>
              {["donut", "bar"].map((t) => (
                <button
                  key={t}
                  onClick={() => setChartType(t)}
                  style={{
                    padding: "3px 10px",
                    fontSize: "10px",
                    borderRadius: "var(--rpill)",
                    border: `1px solid ${chartType === t ? "var(--accent)" : "var(--border-2)"}`,
                    background:
                      chartType === t ? "var(--accent-bg)" : "transparent",
                    color: chartType === t ? "var(--accent)" : "var(--text-3)",
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {chartType === "donut" ? (
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={byCategory}
                  dataKey="total"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                >
                  {byCategory.map((cat) => (
                    <Cell key={cat.id} fill={cat.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v) => formatCurrency(v, currency)}
                  contentStyle={{
                    background: "var(--bg-raised)",
                    border: "1px solid var(--border-2)",
                    borderRadius: "6px",
                    fontSize: "11px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height={180}>
              <BarChart
                data={byCategory}
                margin={{ top: 0, right: 0, left: -24, bottom: 0 }}
              >
                <XAxis
                  dataKey="emoji"
                  tick={{ fontSize: 14 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 9, fill: "var(--text-3)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(v) => formatCurrency(v, currency)}
                  contentStyle={{
                    background: "var(--bg-raised)",
                    border: "1px solid var(--border-2)",
                    borderRadius: "6px",
                    fontSize: "11px",
                  }}
                />
                <Bar dataKey="total" radius={[3, 3, 0, 0]}>
                  {byCategory.map((cat) => (
                    <Cell key={cat.id} fill={cat.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      )}

      {/* Export */}
      <button
        onClick={onExport}
        style={{
          padding: "10px",
          background: "transparent",
          border: "1px solid var(--border-2)",
          borderRadius: "var(--r2)",
          color: "var(--text-2)",
          fontSize: "12px",
          fontWeight: 500,
          transition: "border-color 0.2s ease, color 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "var(--accent)";
          e.currentTarget.style.color = "var(--accent)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "var(--border-2)";
          e.currentTarget.style.color = "var(--text-2)";
        }}
      >
        📤 Export to CSV
      </button>
    </aside>
  );
}
