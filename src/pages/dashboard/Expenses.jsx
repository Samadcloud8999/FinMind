import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import PageTransition from '../../components/animations/PageTransition';
import { Plus, Coffee, ShoppingBag, Car } from 'lucide-react';

const Expenses = () => {
  const history = [
    { id: 1, title: 'Кофейня', amount: -250, cat: Coffee, date: 'Сегодня' },
    { id: 2, title: 'Продукты', amount: -1200, cat: ShoppingBag, date: 'Вчера' },
    { id: 3, title: 'Такси', amount: -400, cat: Car, date: '25 дек' },
  ];

  return (
    <PageTransition>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Мои траты</h1>
          <Button className="!rounded-full !p-3"><Plus size={24}/></Button>
        </div>

        <Card>
          <div className="space-y-6">
            {history.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b border-slate-50 pb-4 last:border-0 last:pb-0">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 rounded-2xl"><item.cat size={20}/></div>
                  <div>
                    <p className="font-bold text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-400">{item.date}</p>
                  </div>
                </div>
                <span className="font-bold text-red-500">{item.amount} сом</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageTransition>
  );
};

export default Expenses;