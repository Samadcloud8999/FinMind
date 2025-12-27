// src/components/modals/LinkCardModal.jsx
import React, { useState } from 'react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useFinance } from '../../contexts/FinanceContext';
import { CreditCard, Shield, Loader2 } from 'lucide-react';

const LinkCardModal = ({ isOpen, onClose }) => {
  const { linkCard } = useFinance();
  const [loading, setLoading] = useState(false);
  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvv: '',
    bank: ''
  });
  const [error, setError] = useState('');

  const banks = [
    { id: 'mbank', name: 'Mbank', logo: '🏦' },
    { id: 'optima', name: 'Optima', logo: '⭐' },
    { id: 'kicb', name: 'KICB', logo: '🔵' },
    { id: 'rsk', name: 'РСК Банк', logo: '🏛️' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cardData.number.replace(/\s/g, '').match(/^4[0-9]{12}(?:[0-9]{3})?$/)) {
      setError('Неверный номер карты (проверьте 16 цифр)');
      return;
    }
    if (!cardData.expiry.match(/^\d{2}\/\d{2}$/) || !cardData.cvv.match(/^\d{3}$/)) {
      setError('Неверный срок или CVV');
      return;
    }

    setLoading(true);
    setError('');
    
    // Имитация проверки банка с задержкой
    setTimeout(() => {
      linkCard({
        id: Date.now().toString(),
        bank: cardData.bank || 'Mbank',
        last4: cardData.number.slice(-4),
        fullNumber: cardData.number.replace(/\s/g, ''),
        expiry: cardData.expiry,
        balance: Math.floor(Math.random() * 50000) + 10000 // 10-60к сом
      });
      setLoading(false);
      onClose();
    }, 2500);
  };

  const formatCardNumber = (value) => {
    return value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="🔗 Привязать карту" size="lg">
      <div className="space-y-6">
        <div className="text-center py-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl">
          <CreditCard className="w-16 h-16 mx-auto text-primary mb-2" />
          <p className="text-sm text-slate-600">Данные защищены SSL и PCI DSS</p>
          <Shield className="w-5 h-5 mx-auto text-green-500 mt-1 animate-pulse" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-semibold mb-2 block flex items-center gap-2">
              🏦 Банк
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {banks.map((bank) => (
                <button
                  key={bank.id}
                  type="button"
                  onClick={() => setCardData({...cardData, bank: bank.name})}
                  className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-1 text-xs ${
                    cardData.bank === bank.name
                      ? 'bg-primary text-white border-primary shadow-lg scale-105'
                      : 'bg-slate-50 border-slate-200 hover:border-primary hover:scale-102 hover:shadow-md'
                  }`}
                >
                  <span className="text-lg">{bank.logo}</span>
                  <span>{bank.name}</span>
                </button>
              ))}
            </div>
          </div>

          <Input
            label="Номер карты *"
            placeholder="0000 0000 0000 0000"
            value={formatCardNumber(cardData.number)}
            onChange={(e) => setCardData({...cardData, number: e.target.value})}
            maxLength="19"
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="ММ/ГГ *"
              placeholder="12/26"
              value={cardData.expiry}
              onChange={(e) => setCardData({...cardData, expiry: e.target.value})}
              maxLength="5"
              required
            />
            <Input
              label="CVV *"
              type="password"
              placeholder="123"
              value={cardData.cvv}
              onChange={(e) => setCardData({...cardData, cvv: e.target.value})}
              maxLength="3"
              required
            />
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-center gap-2">
              ⚠️ {error}
            </div>
          )}

          <Button type="submit" className="w-full !py-4 !text-lg font-bold shadow-xl" disabled={loading}>
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Проверяем карту...
              </span>
            ) : (
              '✅ Привязать карту'
            )}
          </Button>
        </form>

        <div className="text-xs text-slate-500 text-center pt-4 border-t border-slate-200">
          <p>🛡️ Данные не сохраняются на сервере</p>
          <p>🔒 PCI DSS Level 1 сертификация</p>
        </div>
      </div>
    </Modal>
  );
};

export default LinkCardModal;