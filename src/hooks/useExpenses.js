import { useLocalStorage } from "./useLocalStorage";
import { generateId } from "../utils/formatters";
import { getTotals, getByCategory, getByDay } from "../utils/calculations";

export function useExpenses(tripId) {
  const [expenses, setExpenses] = useLocalStorage(`tt_expenses_${tripId}`, []);

  function addExpense({ description, amount, category, date, note = "" }) {
    const newExpense = {
      id: generateId(),
      description: description.trim(),
      amount: parseFloat(amount),
      category,
      date,
      note,
      createdAt: new Date().toISOString(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
    return newExpense;
  }

  function removeExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  function updateExpense(id, changes) {
    setExpenses((prev) =>
      prev.map((e) =>
        e.id === id
          ? { ...e, ...changes, amount: parseFloat(changes.amount ?? e.amount) }
          : e,
      ),
    );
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
