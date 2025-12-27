import React from 'react';
import Card from '../../components/ui/Card';
import CardLock from '../../components/ui/CardLock';
import PageTransition from '../../components/animations/PageTransition';
import { useFinance } from '../../contexts/FinanceContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { CreditCard, Globe, Info } from 'lucide-react';

const Statistics = () => {
  const { isCardLinked, linkCard } = useFinance();

  const kgData = [
    { name: 'Твой доход', value: isCardLinked ? 45000 : 0, color: '#1E3A8A' },
    { name: 'Средний КР', value: 32400, color: '#cbd5e1' },
    { name: 'Твой расход', value: isCardLinked ? 28000 : 0, color: '#22C55E' },
    { name: 'Мин. корзина', value: 7800, color: '#cbd5e1' },
  ];

  return (
    <PageTransition>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Рыночная статистика</h1>

        {!isCardLinked ? (
          <CardLock onLink={() => linkCard({})} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Левая колонка: График сравнения */}
            <Card className="lg:col-span-2">
              <h3 className="font-bold mb-6 flex items-center gap-2">
                <Globe size={18} className="text-primary"/> Твои показатели vs Средние по КР
              </h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={kgData} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12, fontWeight: 500}} />
                    <Tooltip cursor={{fill: 'transparent'}} />
                    <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={24}>
                      {kgData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 p-4 bg-slate-50 rounded-2xl flex gap-3 items-start">
                <Info size={18} className="text-primary shrink-0 mt-0.5"/>
                <p className="text-xs text-slate-500 italic">
                  Данные предоставлены на основе официальной статистики НБКР за 2024 год.
                </p>
              </div>
            </Card>

            {/* Правая колонка: Карта и Инфляция */}
            <div className="space-y-6">
              {/* Стеклянная карта */}
              <div className="w-full h-48 bg-gradient-to-br from-slate-800 to-black rounded-[28px] p-6 text-white relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                <div className="flex justify-between items-start relative z-10">
                  <div className="w-10 h-7 bg-yellow-500/80 rounded-sm"></div>
                  <CreditCard size={24} className="opacity-50" />
                </div>
                <div className="mt-8 text-lg tracking-[4px] relative z-10 font-mono">**** **** **** 4242</div>
                <div className="mt-6 flex justify-between items-end relative z-10">
                  <div>
                    <p className="text-[10px] uppercase opacity-40">Владелец</p>
                    <p className="text-xs font-bold tracking-wider">FINMIND USER</p>
                  </div>
                  <p className="text-xs font-bold">12/26</p>
                </div>
              </div>

              <Card className="bg-orange-50 border-orange-100">
                <h4 className="text-xs font-black text-orange-600 uppercase">Инфляция в КР</h4>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-3xl font-black text-orange-700">10.5%</span>
                  <span className="text-orange-500 text-sm font-bold">↑</span>
                </div>
                <p className="text-[11px] text-orange-700/60 mt-2 font-medium">
                  Рекомендуем диверсифицировать сбережения в валюту.
                </p>
              </Card>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
};

export default Statistics;