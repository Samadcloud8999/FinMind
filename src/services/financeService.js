export const financeService = {
  getTransactions: () => JSON.parse(localStorage.getItem("finmind_tx")) || [],
  addTransaction: (tx) => {
    const all = JSON.parse(localStorage.getItem("finmind_tx")) || [];
    const updated = [tx, ...all];
    localStorage.setItem("finmind_tx", JSON.stringify(updated));
    return updated;
  }
};