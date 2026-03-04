import { CATEGORY_MAP } from "../constants/categories";

export function getTotals(expenses) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  return total;
}

export function getByCategory(expenses) {
  return expenses
    .reduce((acc, e) => {
      const cat = CATEGORY_MAP[e.category] || CATEGORY_MAP["other"];
      const existing = acc.find((x) => x.id === e.category);
      if (existing) {
        existing.total += e.amount;
        existing.count += 1;
      } else {
        acc.push({
          id: e.category,
          label: cat.label,
          emoji: cat.emoji,
          color: cat.color,
          total: e.amount,
          count: 1,
        });
      }
      return acc;
    }, [])
    .sort((a, b) => b.total - a.total);
}

export function getByDay(expenses) {
  return expenses
    .reduce((acc, e) => {
      const existing = acc.find((x) => x.date === e.date);
      if (existing) {
        existing.total += e.amount;
      } else {
        acc.push({ date: e.date, total: e.amount });
      }
      return acc;
    }, [])
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getBudgetStatus(total, budget) {
  if (!budget || budget <= 0) return { pct: 0, status: "none" };
  const pct = (total / budget) * 100;
  const status = pct >= 100 ? "over" : pct >= 80 ? "warning" : "ok";
  return { pct: Math.min(pct, 100), status, remaining: budget - total };
}
