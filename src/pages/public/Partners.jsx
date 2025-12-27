import React from 'react';
import Card from '../../components/ui/Card';

const Partners = () => {
  const partners = [
    { name: 'Национальный Банк КР', role: 'Источник статистики' },
    { name: 'FinBilim', role: 'Образовательный партнер' },
    { name: 'МФО Ассоциация', role: 'Экспертиза по кредитам' },
  ];

  return (
    <div className="max-w-2xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-8 text-center">Наши партнеры</h1>
      <div className="space-y-4">
        {partners.map((p, i) => (
          <Card key={i} className="flex justify-between items-center hover:bg-slate-50">
            <span className="font-bold text-slate-700">{p.name}</span>
            <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">{p.role}</span>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Partners;