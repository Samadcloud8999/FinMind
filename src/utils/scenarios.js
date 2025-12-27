export const scenarios = {
  calculateCredit: (amount, rate, term) => {
    const monthlyRate = rate / 12 / 100;
    const payment = amount * (monthlyRate + (monthlyRate / (Math.pow(1 + monthlyRate, term) - 1)));
    const total = payment * term;
    return {
      monthlyPayment: Math.round(payment),
      overpayment: Math.round(total - amount),
      total: Math.round(total)
    };
  },

  calculateSavings: (start, monthly, rate, months) => {
    let total = start;
    const monthlyRate = (rate / 100) / 12;
    const history = [];

    for (let i = 1; i <= months; i++) {
      total = (total + monthly) * (1 + monthlyRate);
      history.push({ month: i, value: Math.round(total) });
    }
    return history;
  }
};