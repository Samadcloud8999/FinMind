import React from 'react';
import Card from '../../components/ui/Card';
import PageTransition from '../../components/animations/PageTransition';
import { Target, AlertTriangle, TrendingUp } from 'lucide-react';

const Analysis = () => {
  const userType = "Рациональный"; // Mock: импульсивный / рисковый / рациональный

  return (
    <PageTransition>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Финансовый анализ</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-br from-[#1E3A8A] to-blue-600 text-white">
            <p className="opacity-80">Твой психотип</p>
            <h2 className="text-3xl font-bold mt-2">{userType}</h2>
            <div className="mt-4 p-3 bg-white/10 rounded-xl text-sm">
              Ты тратишь на 15% меньше среднего пользователя в категории "Развлечения".
            </div>
          </Card>

          <Card>
            <h3 className="font-bold flex items-center gap-2 mb-4">
              <AlertTriangle className="text-orange-500" /> Потенциальные риски
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex gap-2">• Отсутствие "подушки" на 3 месяца</li>
              <li className="flex gap-2">• Рост расходов на подписки (+12%)</li>
            </ul>
          </Card>
        </div>

        <Card title="Рекомендации">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Target className="text-primary" /> Персональные советы
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-xs font-bold text-primary uppercase">Цель</p>
              <p className="text-sm mt-1">Откладывай 2000 сом/мес для закрытия кредита за год</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-xs font-bold text-green-500 uppercase">Рост</p>
              <p className="text-sm mt-1">Инвестируй 5% дохода в низкорисковые активы</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-xs font-bold text-orange-500 uppercase">Ошибки</p>
              <p className="text-sm mt-1">Избегай покупок после 21:00 (время импульсов)</p>
            </div>
          </div>
        </Card>
      </div>
    </PageTransition>
  );
};

export default Analysis;