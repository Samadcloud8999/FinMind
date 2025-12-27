import React, { useState, useRef, useEffect } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import PageTransition from '../../components/animations/PageTransition';
import { Send, Bot, User, Sparkles, Loader2, Globe } from 'lucide-react';

const AIHelper = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [language, setLanguage] = useState('ru'); // ru, kg, en
  const chatEndRef = useRef(null);

  useEffect(() => {
    // Начальное приветствие в зависимости от языка
    const welcomeMessages = {
      ru: 'Привет! Я твой персональный финансовый ИИ-ассистент в Кыргызстане. Спроси про кредиты, налоги, зарплаты, инфляцию или как накопить на машину/дом.',
      kg: 'Салам! Мен Кыргызстандагы жеке финансылык ИИ-жардамчыңмын. Кредит, салык, айлык, инфляция же унаа/үйгө акча топтоо жөнүндө сура.',
      en: 'Hello! I am your personal financial AI assistant in Kyrgyzstan. Ask me about loans, taxes, salaries, inflation, or how to save for a car/house.'
    };
    setMessages([{ role: 'bot', text: welcomeMessages[language] }]);
  }, [language]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Ответы на трёх языках
  const responses = {
    greeting: {
      ru: "Салам! Чем могу помочь с финансами сегодня?",
      kg: "Салам алейкум! Финансы боюнча кантип жардам берейин?",
      en: "Hello! How can I help you with your finances today?"
    },
    credit: {
      ru: "В Кыргызстане средняя ставка по потребкредитам 16-23% (НБКР, декабрь 2025). Если платежи >30% дохода — высокий риск. Давай посчитаем в симуляторе?",
      kg: "КРда потребкредиттердин орточо ставкасы 16-23% (НБКР, декабрь 2025). Айлык төлөм кирешеңдин 30%дан ашса — жогорку тобокел! Симулятордо эсептейлиби?",
      en: "In Kyrgyzstan, average consumer loan rates are 16-23% (NBKR, Dec 2025). If payments exceed 30% of income — high risk. Shall we calculate in the simulator?"
    },
    mortgage: {
      ru: "Госипотечная компания (ГИК) предлагает льготную ипотеку от 4-8%. Коммерческие банки — 18-23%. Начальный взнос от 0% в госпрограммах.",
      kg: "ГИК льготтуу ипотека 4-8% сунуштайт. Коммерциялык банктар — 18-23%. Мамлекеттик программаларда баштапкы взнос 0%дан.",
      en: "State Mortgage Company (GIK) offers preferential mortgages from 4-8%. Commercial banks — 18-23%. Down payment from 0% in state programs."
    },
    savings: {
      ru: "Депозиты в сомах до 13-17% (MBANK, Оптима). Правило 50/30/20: 20% дохода на сбережения. Подушка безопасности — 3-6 месяцев расходов.",
      kg: "Сомдогу депозиттер 13-17%ке чейин (MBANK, Оптима). 50/30/20 эреже: кирешеңдин 20% сактоого. Подушка — 3-6 ай чыгым.",
      en: "Som deposits up to 13-17% (MBANK, Optima). 50/30/20 rule: 20% of income to savings. Emergency fund — 3-6 months of expenses."
    },
    inflation: {
      ru: "Инфляция на декабрь 2025 — около 8.3-9.2% (НБКР). Деньги под подушкой теряют ~9% в год. Лучше депозит или USD.",
      kg: "2025-жылдын декабрында инфляция 8.3-9.2% тегерегинде (НБКР). Жастык астындагы акча жылда ~9% жоготот. Депозит же USD жакшыраак.",
      en: "Inflation as of December 2025 — around 8.3-9.2% (NBKR). Cash under the mattress loses ~9% per year. Better to use deposits or USD."
    },
    salary: {
      ru: "Средняя зарплата ~42 600 сом (Нацстатком 2025). Бишкек ~55-60к, Ош ~30-40к. IT/финансы — 70-120к.",
      kg: "Орточо айлык ~42 600 сом (Нацстатком 2025). Бишкек ~55-60 миң, Ош ~30-40 миң. IT/финансы — 70-120 миң.",
      en: "Average salary ~42,600 som (National Statistics 2025). Bishkek ~55-60k, Osh ~30-40k. IT/finance — 70-120k."
    },
    taxes: {
      ru: "Подоходный налог для физлиц — 10%. ИП: единый налог 0-6% от выручки. IT в ПВТ — 0-1%.",
      kg: "Физжактар үчүн подоходный салык — 10%. ИП: бирдиктүү салык 0-6%. ПВТдеги IT — 0-1%.",
      en: "Personal income tax — 10%. Sole proprietors: single tax 0-6% of revenue. IT in PVT — 0-1%."
    },
    expenses: {
      ru: "Самая большая статья — продукты (15-25к сом/мес). Сократи кафе на 20% — сэкономишь 4-6к сом в месяц.",
      kg: "Эң чоң чыгым — азык-түлүк (15-25 миң сом/ай). Кафеден 20% кыскарт — айына 4-6 миң сом үнөмдөйсүң.",
      en: "Biggest expense — groceries (15-25k som/month). Cut café spending by 20% — save 4-6k som monthly."
    },
    crypto: {
      ru: "Криптовалюта легальна (Закон о ВА). Доход облагается 10%. Майнинг ограничен. Инвестируй не более 5-10% портфеля после подушки.",
      kg: "Крипта мыйзамдуу (ВА жөнүндө мыйзам). Киреше 10% салык менен. Майнинг чектелген. Подушкадан кийин портфелдин 5-10% гана сал.",
      en: "Crypto is legal (Virtual Assets Law). Income taxed at 10%. Mining restricted. Invest only 5-10% of portfolio after emergency fund."
    },
    fallback: {
      ru: "Интересный вопрос! Сначала создай подушку безопасности на 3-6 месяцев, потом инвестируй. Хочешь разобрать подробнее?",
      kg: "Кызыктуу суроо! Алгач 3-6 айлык подушка түз, андан кийин инвестицияла. Кененирээк карап чыгалыбы?",
      en: "Interesting question! First build an emergency fund for 3-6 months, then invest. Want to dive deeper?"
    }
  };

  const getAIResponse = (query) => {
    const q = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    if (/привет|здрав|салам|hello|hi|хай|ассалом|салом/.test(q)) return responses.greeting[language];
    if (/кредит|заем|ипотек|займ|loan|mortgage|кред|ипотека/.test(q)) return responses.credit[language];
    if (/ипотек|ипотека|дом|квартир|үй|house|mortgage/.test(q)) return responses.mortgage[language];
    if (/накоп|сактоо|депозит|подушк|savings|deposit|emergency/.test(q)) return responses.savings[language];
    if (/инфляц|инфляция|баа|цен|inflation/.test(q)) return responses.inflation[language];
    if (/зп|зарплат|айлык|киреше|salary|income|доход/.test(q)) return responses.salary[language];
    if (/налог|салык|tax|подоход|ип|фоп/.test(q)) return responses.taxes[language];
    if (/трат|расход|чыгым|бюджет|expense|budget|продукт|кафе/.test(q)) return responses.expenses[language];
    if (/крипт|биткоин|crypto|bitcoin|инвест|investment/.test(q)) return responses.crypto[language];

    return responses.fallback[language];
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const delay = Math.random() * 1500 + 1000;
    setTimeout(() => {
      const botText = getAIResponse(input);
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
      setIsTyping(false);
    }, delay);
  };

  const languageNames = {
    kg: 'Кыргызча',
    ru: 'Русский',
    en: 'English'
  };

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col">
        {/* Языковой селектор */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg text-white">
              <Bot size={24} />
            </div>
            AI Финансовый Помощник
            <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded-md ml-2">KG Finance 2025</span>
          </h1>

          <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1">
            <Globe size={18} className="text-slate-500 ml-2" />
            {['kg', 'ru', 'en'].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  language === lang
                    ? 'bg-primary text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {languageNames[lang]}
              </button>
            ))}
          </div>
        </div>

        <Card className="flex-1 overflow-hidden flex flex-col p-0 border-slate-200 shadow-2xl">
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-slate-50 to-white">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold ${
                    msg.role === 'user' 
                      ? 'bg-gradient-to-r from-primary to-accent text-white' 
                      : 'bg-gradient-to-r from-green-600 to-blue-600 text-white'
                  }`}>
                    {msg.role === 'user' ? <User size={20} /> : <Sparkles size={20} />}
                  </div>
                  <div className={`p-5 rounded-[24px] backdrop-blur-md shadow-md ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-primary to-accent text-white'
                      : 'bg-white/90 text-slate-800 rounded-tl-none border border-slate-200/60'
                  }`}>
                    <p className="text-base leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center animate-pulse">
                    <Sparkles size={20} />
                  </div>
                  <div className="bg-white/90 p-5 rounded-[24px] rounded-tl-none border border-slate-200/60 shadow-lg flex items-center gap-3">
                    <Loader2 size={20} className="animate-spin text-primary" />
                    <span className="text-sm text-slate-600 font-medium">
                      {language === 'kg' ? 'FinMind талдап жатат...' :
                       language === 'en' ? 'FinMind is thinking...' :
                       'FinMind анализирует...'}
                    </span>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-6 border-t bg-gradient-to-r from-slate-50 to-white/70">
            <div className="flex gap-4 bg-white/80 p-4 rounded-3xl border-2 border-slate-300/50 focus-within:border-primary transition-all shadow-2xl backdrop-blur-md">
              <input
                className="flex-1 bg-transparent px-6 py-4 outline-none text-lg placeholder-slate-500 font-medium"
                placeholder={
                  language === 'kg' ? 'Суроо бериңиз: "Кредит канча пайыз?" же "Айлык Бишкекте канча?"' :
                  language === 'en' ? 'Ask something: "What is the loan rate?" or "Average salary in Bishkek?"' :
                  'Напишите: "Кредит под какой процент?" или "Средняя зарплата в Бишкеке?"'
                }
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !isTyping && handleSend()}
              />
              <Button
                onClick={handleSend}
                disabled={isTyping || !input.trim()}
                className="!py-4 !px-6 !rounded-2xl bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary shadow-xl hover:shadow-2xl transition-all !font-bold text-lg"
              >
                <Send size={24} />
              </Button>
            </div>
            <p className="text-xs text-center text-slate-500 mt-4">
              {language === 'kg' ? 'Маалыматтар НБКР жана Нацстатком 2025. Маанилүү чечимдерди адис менен текшериңиз.' :
               language === 'en' ? 'Data from NBKR and National Statistics Committee 2025. Verify important decisions with a specialist.' :
               'Данные НБКР и Нацстатком 2025. Важные решения сверяйте со специалистом.'}
            </p>
          </div>
        </Card>
      </div>
    </PageTransition>
  );
};

export default AIHelper;