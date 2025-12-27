import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contacts() {
  return (
    <div className="max-w-xl mx-auto py-10">
      <Card>
        <h1 className="text-2xl font-bold mb-6">Связаться с нами</h1>
        <div className="space-y-4">
          <div className="flex items-center gap-4"><Mail className="text-primary"/> <span>support@finmind.kg</span></div>
          <div className="flex items-center gap-4"><Phone className="text-primary"/> <span>+996 (555) 00-00-00</span></div>
          <div className="flex items-center gap-4"><MapPin className="text-primary"/> <span>Бишкек, Кыргызстан</span></div>
          <textarea className="w-full p-4 bg-slate-50 border rounded-xl mt-4" placeholder="Твое сообщение..." rows="4" />
          <Button className="w-full">Отправить</Button>
        </div>
      </Card>
    </div>
  );
}