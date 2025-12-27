import React from 'react';
import { motion } from 'framer-motion';
import Card from './Card';

const ChartCard = ({ title, subtitle, children, periods = ['Неделя', 'Месяц', 'Год'], activePeriod, onPeriodChange }) => {
  return (
    <Card className="flex flex-col h-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
        </div>
        
        {periods && (
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {periods.map((period) => (
              <button
                key={period}
                onClick={() => onPeriodChange && onPeriodChange(period)}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  activePeriod === period
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 w-full min-h-[250px]">
        {children}
      </div>
    </Card>
  );
};

export default ChartCard;