import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import PageTransition from '../../components/animations/PageTransition';
import { Bell, Moon, Globe, Trash2, ArrowLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const navigate = useNavigate();
  const [notifs, setNotifs] = useState(true);
  const [lang, setLang] = useState('Русский');

  const clearData = () => {
    if(window.confirm("Удалить все данные о транзакциях? Это действие необратимо.")) {
      localStorage.removeItem('finmind_tx');
      window.location.reload();
    }
  };

  return (
    <PageTransition>
      <div className="max-w-2xl mx-auto space-y-6 pb-12">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold">Настройки приложения</h1>
        </div>

        <div className="space-y-4">
          <Card className="divide-y divide-slate-100 !p-0 overflow-hidden">
            {/* Уведомления */}
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-blue-50 text-primary rounded-lg"><Bell size={20} /></div>
                <div>
                  <p className="font-bold text-sm">Push-уведомления</p>
                  <p className="text-xs text-slate-500">Советы от AI и лимиты</p>
                </div>
              </div>
              <button 
                onClick={() => setNotifs(!notifs)}
                className={`w-12 h-6 rounded-full transition-colors relative ${notifs ? 'bg-accent' : 'bg-slate-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notifs ? 'left-7' : 'left-1'}`} />
              </button>
            </div>

            {/* Язык */}
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Globe size={20} /></div>
                <div>
                  <p className="font-bold text-sm">Язык интерфейса</p>
                </div>
              </div>
              <select 
                value={lang} 
                onChange={(e) => setLang(e.target.value)}
                className="bg-transparent text-sm font-bold text-primary outline-none cursor-pointer"
              >
                <option>Русский</option>
                <option>Кыргызча</option>
                <option>English</option>
              </select>
            </div>

            {/* Тема */}
            <div className="p-6 flex items-center justify-between opacity-50">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-slate-100 text-slate-600 rounded-lg"><Moon size={20} /></div>
                <div>
                  <p className="font-bold text-sm">Темная тема</p>
                  <p className="text-[10px] text-primary font-bold uppercase">В разработке</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-slate-300" />
            </div>
          </Card>

          <Card className="border-red-100 bg-red-50/30">
            <h3 className="text-red-600 font-bold mb-4 flex items-center gap-2">
              <Trash2 size={18} /> Опасная зона
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Вы можете полностью очистить историю транзакций или удалить аккаунт.
            </p>
            <div className="flex flex-col gap-2">
              <Button onClick={clearData} variant="outline" className="!text-red-600 !border-red-200 hover:!bg-red-100">
                Очистить историю транзакций
              </Button>
            </div>
          </Card>
        </div>
        
        <p className="text-center text-slate-400 text-[10px] uppercase font-bold tracking-widest">
          FinMind v1.0.4 Hackathon Edition
        </p>
      </div>
    </PageTransition>
  );
};

export default Settings;