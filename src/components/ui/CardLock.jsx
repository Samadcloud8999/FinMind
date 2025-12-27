import React from 'react';
import Button from './Button';
import { Lock } from 'lucide-react';

const CardLock = ({ onLink }) => (
  <div className="flex flex-col items-center justify-center p-12 text-center bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-[32px]">
    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 text-primary">
      <Lock size={32} />
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-2">Статистика недоступна</h3>
    <p className="text-slate-500 mb-6 max-w-sm">
      Чтобы мы могли анализировать твои финансы, привяжи банковскую карту для синхронизации данных.
    </p>
    <Button onClick={onLink} variant="primary">Привязать карту</Button>
  </div>
);

export default CardLock;