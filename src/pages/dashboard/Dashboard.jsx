import React, { useState } from 'react';
import { useFinance } from '../../contexts/FinanceContext';
import LinkCardModal from '../../components/modals/LinkCardModal';
import AddTransactionModal from '../../components/modals/AddTransactionModal';
import CardLock from '../../components/ui/CardLock';
import StatCard from '../../components/ui/StatCard';
import { Plus, Wallet, ShoppingBag } from 'lucide-react';

const Dashboard = () => {
  const { isCardLinked, balance, transactions } = useFinance();
  const [isLinkOpen, setIsLinkOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Дашборд</h1>

        {isCardLinked && (
          <button
            onClick={() => setIsAddOpen(true)}
            className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl hover:scale-105 transition-all shadow-lg shadow-blue-900/20"
          >
            <Plus size={20} />
            <span className="font-bold text-sm">Новая трата</span>
          </button>
        )}
      </div>

      {!isCardLinked ? (
        <CardLock onLink={() => setIsLinkOpen(true)} />
      ) : (
        <>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <StatCard 
    title="Текущий баланс" 
    // Добавь (balance || 0) чтобы точно было число
    amount={(balance || 0).toLocaleString()} 
    icon={Wallet} 
    color="bg-primary" 
  />
  <StatCard 
    title="Трат в этом месяце" 
    // Защити цепочку расчетов
    amount={(transactions?.reduce((acc, curr) => acc + (curr.amount < 0 ? Math.abs(curr.amount) : 0), 0) || 0).toLocaleString()} 
    icon={ShoppingBag} 
    color="bg-orange-500" 
  />
</div>

          <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm">
            <h3 className="font-bold mb-4">Последние операции</h3>

            <div className="space-y-4">
              {transactions.length === 0 ? (
                <p className="text-slate-400 text-center py-10">
                  Пока нет операций. Добавьте первую!
                </p>
              ) : (
                transactions.slice(0, 5).map(tx => (
                  <div
                    key={tx.id}
                    className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-2xl transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                        {tx.title[0]}
                      </div>

                      <div>
                        <p className="font-bold text-sm">{tx.title}</p>
                        <p className="text-[10px] text-slate-400 uppercase">
                          {tx.category}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`font-bold ${
                        tx.amount < 0 ? 'text-red-500' : 'text-green-500'
                      }`}
                    >
                      {tx.amount.toLocaleString()} сом
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}

      <LinkCardModal
        isOpen={isLinkOpen}
        onClose={() => setIsLinkOpen(false)}
      />

      <AddTransactionModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
      />
    </div>
  );
};

export default Dashboard;
