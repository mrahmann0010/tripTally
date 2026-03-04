export function validateExpense({ description, amount, category, date }) {
  const errors = {};

  if (!description || description.trim().length < 2)
    errors.description = "Description must be at least 2 characters.";
  if (description && description.trim().length > 80)
    errors.description = "Description must be 80 characters or fewer.";

  const amt = parseFloat(amount);
  if (amount === "" || amount === null || amount === undefined)
    errors.amount = "Amount is required.";
  else if (isNaN(amt) || amt <= 0)
    errors.amount = "Amount must be a positive number.";
  else if (amt > 1_000_000)
    errors.amount = "Amount seems too large. Check the value.";

  if (!category) errors.category = "Please select a category.";

  if (!date) errors.date = "Please select a date.";

  return { isValid: Object.keys(errors).length === 0, errors };
}
