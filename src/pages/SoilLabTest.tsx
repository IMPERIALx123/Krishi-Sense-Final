import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Calendar, CreditCard, CheckCircle2, User, MapPin, Phone } from 'lucide-react';
import { toast } from 'sonner';

const SoilLabTest = () => {
  const { t } = useLanguage();
  const [step, setStep] = useState<'form' | 'confirm' | 'done'>('form');
  const [form, setForm] = useState({ name: '', address: '', phone: '', date: '', payment: 'online' });

  const handleBook = () => {
    if (!form.name || !form.phone || !form.date) {
      toast.error('Please fill all required fields');
      return;
    }
    setStep('confirm');
  };

  const confirmBooking = () => {
    setStep('done');
    toast.success('Soil lab test booked successfully!');
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t('soilTest')} 🧪</h1>
          <p className="text-sm text-muted-foreground mt-1">Book a professional soil lab test</p>
        </div>

        <div className="max-w-lg mx-auto">
          <AnimatePresence mode="wait">
            {step === 'form' && (
              <motion.div key="form" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
                className="bg-card rounded-xl border border-border p-6 space-y-4">
                <div className="text-center mb-2">
                  <div className="w-16 h-16 rounded-2xl gradient-sky mx-auto flex items-center justify-center mb-3">
                    <FlaskConical size={32} className="text-secondary-foreground" />
                  </div>
                  <h2 className="text-lg font-bold text-foreground">{t('bookLabTest')}</h2>
                  <p className="text-sm text-muted-foreground">₹350 per test • Results in 3-5 days</p>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-foreground mb-1">
                    <User size={14} /> {t('name')} *
                  </label>
                  <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground outline-none focus:ring-2 focus:ring-secondary" />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-foreground mb-1">
                    <MapPin size={14} /> {t('address')}
                  </label>
                  <textarea value={form.address} onChange={e => setForm({...form, address: e.target.value})} rows={2}
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground outline-none focus:ring-2 focus:ring-secondary resize-none" />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-foreground mb-1">
                    <Phone size={14} /> {t('phone')} *
                  </label>
                  <input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground outline-none focus:ring-2 focus:ring-secondary" />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-foreground mb-1">
                    <Calendar size={14} /> {t('selectDate')} *
                  </label>
                  <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground outline-none focus:ring-2 focus:ring-secondary" />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-foreground mb-1">
                    <CreditCard size={14} /> {t('paymentMode')}
                  </label>
                  <div className="flex gap-3">
                    <button onClick={() => setForm({...form, payment: 'online'})}
                      className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition-all ${form.payment === 'online' ? 'gradient-sky text-secondary-foreground shadow' : 'bg-muted text-muted-foreground'}`}>
                      {t('online')}
                    </button>
                    <button onClick={() => setForm({...form, payment: 'offline'})}
                      className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition-all ${form.payment === 'offline' ? 'gradient-sky text-secondary-foreground shadow' : 'bg-muted text-muted-foreground'}`}>
                      {t('offline')}
                    </button>
                  </div>
                </div>
                <button onClick={handleBook} className="w-full py-3 gradient-farm text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition shadow-lg">
                  {t('bookSlot')}
                </button>
              </motion.div>
            )}

            {step === 'confirm' && (
              <motion.div key="confirm" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
                className="bg-card rounded-xl border border-border p-6 space-y-4">
                <h2 className="text-lg font-bold text-foreground text-center">{t('confirmBooking')}</h2>
                <div className="bg-muted rounded-lg p-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">{t('name')}</span><span className="font-medium text-foreground">{form.name}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">{t('phone')}</span><span className="font-medium text-foreground">{form.phone}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">{t('selectDate')}</span><span className="font-medium text-foreground">{form.date}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">{t('paymentMode')}</span><span className="font-medium text-foreground capitalize">{form.payment}</span></div>
                  <div className="flex justify-between border-t border-border pt-2 mt-2"><span className="font-semibold text-foreground">Total</span><span className="font-bold text-primary">₹350</span></div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep('form')} className="flex-1 py-2.5 border border-border rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted transition">{t('back')}</button>
                  <button onClick={confirmBooking} className="flex-1 py-2.5 gradient-farm text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition">{t('confirmBooking')}</button>
                </div>
              </motion.div>
            )}

            {step === 'done' && (
              <motion.div key="done" initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}}
                className="bg-card rounded-xl border border-border p-8 text-center">
                <CheckCircle2 size={64} className="mx-auto text-primary mb-4" />
                <h2 className="text-xl font-bold text-foreground">{t('booked')}! ✅</h2>
                <p className="text-sm text-muted-foreground mt-2">
                  Your soil lab test is booked for <strong>{form.date}</strong>.
                  Our team will visit your farm to collect soil samples.
                  Results will appear on your dashboard in 3-5 days.
                </p>
                <button onClick={() => setStep('form')} className="mt-4 px-6 py-2 text-sm text-primary font-medium hover:underline">
                  Book Another Test
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
};

export default SoilLabTest;
