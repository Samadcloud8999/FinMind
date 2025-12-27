export const statisticsService = {
  getMarketData: () => ({
    inflation: 10.5,
    avgSalary: 32400,
    minConsumerBasket: 7800,
    rates: {
      USD: 89.32,
      EUR: 98.15,
      RUB: 0.98
    }
  }),
  
  getComparison: (userExpenses) => {
    const avg = 25000;
    const diff = ((userExpenses - avg) / avg) * 100;
    return {
      status: diff > 0 ? 'higher' : 'lower',
      percent: Math.abs(diff).toFixed(1)
    };
  }
};