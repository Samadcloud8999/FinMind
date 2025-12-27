import React from 'react';
import Card from '../../components/ui/Card';
import { ShieldCheck, GraduationCap, Globe } from 'lucide-react';

const About = () => (
  <div className="max-w-4xl mx-auto py-12 px-4 space-y-12">
    <div className="text-center space-y-4">
      <h1 className="text-4xl font-black text-primary italic">FinMind</h1>
      <p className="text-xl text-slate-600">Повышаем финансовую грамотность молодежи Кыргызстана через технологии.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="text-center">
        <GraduationCap className="mx-auto text-primary mb-4" size={40} />
        <h3 className="font-bold mb-2">Обучение</h3>
        <p className="text-sm text-slate-500">Симуляторы реальных сценариев помогают понять цену кредита до его взятия.</p>
      </Card>
      <Card className="text-center">
        <ShieldCheck className="mx-auto text-accent mb-4" size={40} />
        <h3 className="font-bold mb-2">Безопасность</h3>
        <p className="text-sm text-slate-500">Ваши данные хранятся только у вас в браузере. Мы не имеем к ним доступа.</p>
      </Card>
      <Card className="text-center">
        <Globe className="mx-auto text-orange-500 mb-4" size={40} />
        <h3 className="font-bold mb-2">Локализация</h3>
        <p className="text-sm text-slate-500">Все расчеты и статистика адаптированы под экономику Кыргызстана.</p>
      </Card>
    </div>
  </div>
);

export default About;