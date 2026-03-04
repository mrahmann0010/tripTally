export function formatCurrency(amount, currencyCode = "USD") {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currencyCode} ${amount.toFixed(2)}`;
  }
}

export function formatDate(dateStr) {
  if (!dateStr) return "";
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
    }).format(new Date(dateStr + "T00:00:00"));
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
  const header = [
    "Date",
    "Description",
    "Category",
    "Amount",
    "Currency",
    "Note",
  ];
  const rows = expenses.map((e) => [
    e.date,
    `"${e.description}"`,
    e.category,
    e.amount.toFixed(2),
    currencyCode,
    `"${e.note || ""}"`,
  ]);
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  rows.push(["", "TOTAL", "", total.toFixed(2), currencyCode, ""]);

  const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${tripName.replace(/\s+/g, "_")}_expenses.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
