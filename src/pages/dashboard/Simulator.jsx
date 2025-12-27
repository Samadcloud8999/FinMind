import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import PageTransition from '../../components/animations/PageTransition';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const Simulator = () => {
  const [scenario, setScenario] = useState('normal');

  const data = {
    normal: [{m:1, v:10}, {m:2, v:12}, {m:3, v:15}, {m:4, v:18}],
    credit: [{m:1, v:10}, {m:2, v:5}, {m:3, v:0}, {m:4, v:-10}],
    savings: [{m:1, v:10}, {m:2, v:20}, {m:3, v:35}, {m:4, v:55}]
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Симулятор будущего</h1>
        
        <div className="flex flex-wrap gap-3">
          <Button variant={scenario === 'credit' ? 'primary' : 'outline'} onClick={() => setScenario('credit')}>
            Взять кредит
          </Button>
          <Button variant={scenario === 'savings' ? 'accent' : 'outline'} onClick={() => setScenario('savings')}>
            Начать копить
          </Button>
          <Button variant={scenario === 'normal' ? 'primary' : 'outline'} onClick={() => setScenario('normal')}>
            Как сейчас
          </Button>
        </div>

        <Card className="h-[400px]">
          <h3 className="font-bold mb-6">Прогноз капитала на 4 месяца</h3>
          <ResponsiveContainer width="100%" height="80%">
            <LineChart data={data[scenario]}>
              <XAxis dataKey="m" hide />
              <YAxis hide />
              <Tooltip />
              <Line type="monotone" dataKey="v" stroke={scenario === 'credit' ? '#EF4444' : '#22C55E'} strokeWidth={4} dot={{r: 6}} />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-center text-sm text-slate-500 mt-4">
            {scenario === 'credit' ? "⚠️ Твой капитал уйдет в минус через 3 месяца" : "✅ Ты выйдешь на стабильный рост"}
          </p>
        </Card>
      </div>
    </PageTransition>
  );
};

export default Simulator;