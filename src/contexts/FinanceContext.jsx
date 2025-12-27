import React, { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [isCardLinked, setIsCardLinked] = useState(() => {
    return JSON.parse(localStorage.getItem('finmind_card_linked')) || false;
  });

  const [balance, setBalance] = useState(() => {
    return JSON.parse(localStorage.getItem('finmind_balance')) || 45000;
  });

  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(localStorage.getItem('finmind_tx')) || [];
  });

  // Синхронизация с LocalStorage
  useEffect(() => {
    localStorage.setItem('finmind_card_linked', JSON.stringify(isCardLinked));
    localStorage.setItem('finmind_balance', JSON.stringify(balance));
    localStorage.setItem('finmind_tx', JSON.stringify(transactions));
  }, [isCardLinked, balance, transactions]);

  const linkCard = () => setIsCardLinked(true);

  const addTx = (tx) => {
    setTransactions(prev => [tx, ...prev]);
    setBalance(prev => prev + tx.amount);
  };

  return (
    <FinanceContext.Provider value={{ 
      isCardLinked, 
      linkCard, 
      balance: balance || 0, 
      transactions: transactions || [], 
      addTx 
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);