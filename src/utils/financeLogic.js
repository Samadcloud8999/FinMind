/**
 * Расчет кредитной нагрузки
 * @param {number} income - ежемесячный доход
 * @param {number} payment - платеж по кредиту
 */
export const calculateDebtRatio = (income, payment) => {
  if (!income) return 0;
  return ((payment / income) * 100).toFixed(1);
};

/**
 * Определение типа пользователя на основе трат
 * @param {Array} transactions - список всех трат
 */
export const getUserPsychotype = (transactions) => {
  const impulseCount = transactions.filter(t => t.category === 'Развлечения' && t.amount > 500).length;
  if (impulseCount > 5) return "Импульсивный";
  if (impulseCount < 2) return "Рациональный";
  return "Сбалансированный";
};

/**
 * Прогноз накоплений
 */
export const predictSavings = (currentAmount, monthlyAdd, months) => {
  return currentAmount + (monthlyAdd * months);
};