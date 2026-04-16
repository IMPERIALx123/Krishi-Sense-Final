import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Sprout, FlaskConical, ChevronRight, ChevronLeft, Star } from 'lucide-react';
import { toast } from 'sonner';

const states = ['Andhra Pradesh','Assam','Bihar','Chhattisgarh','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Odisha','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','Uttarakhand','West Bengal'];
const crops = ['Wheat','Rice','Maize','Cotton','Sugarcane','Potato','Tomato','Onion','Soybean','Mustard','Groundnut','Chana (Chickpea)','Jowar (Sorghum)','Bajra (Pearl Millet)','Barley'];

const getRecommendedCrops = (state: string) => {
  const month = new Date().getMonth();
  const isRabi = month >= 9 || month <= 2;
  if (isRabi) {
    return [
      { name: 'Wheat', reason: 'High demand, good Rabi crop', profit: '₹25,000-35,000/acre' },
      { name: 'Mustard', reason: 'Great oil prices this season', profit: '₹20,000-28,000/acre' },
      { name: 'Chana (Chickpea)', reason: 'MSP increased by 8%', profit: '₹22,000-30,000/acre' },
      { name: 'Potato', reason: 'Winter vegetable, high market rate', profit: '₹30,000-45,000/acre' },
      { name: 'Barley', reason: 'Low water requirement', profit: '₹18,000-24,000/acre' },
    ];
  }
  return [
    { name: 'Rice', reason: 'Monsoon crop, guaranteed MSP', profit: '₹28,000-38,000/acre' },
    { name: 'Cotton', reason: 'International prices up 15%', profit: '₹35,000-50,000/acre' },
    { name: 'Maize', reason: 'Rising demand for feed', profit: '₹20,000-28,000/acre' },
    { name: 'Soybean', reason: 'Export demand strong', profit: '₹25,000-35,000/acre' },
    { name: 'Sugarcane', reason: 'Ethanol policy boost', profit: '₹40,000-60,000/acre' },
  ];
};

const Onboarding = () => {
  const { t } = useLanguage();
  const { setFarmData } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    state: '', district: '', landSize: 0, hasSown: false, crop: '', monthsSinceSowing: 0,
    soilTestDone: false, nitrogen: undefined as number | undefined, phosphorus: undefined as number | undefined,
    potassium: undefined as number | undefined, ph: undefined as number | undefined,
  });
  const [customCrop, setCustomCrop] = useState('');

  const recommended = getRecommendedCrops(form.state);

  const handleSubmit = () => {
    setFarmData({
      state: form.state, district: form.district, landSize: form.landSize,
      hasSown: form.hasSown, crop: form.crop || customCrop,
      monthsSinceSowing: form.monthsSinceSowing, soilTestDone: form.soilTestDone,
      nitrogen: form.nitrogen, phosphorus: form.phosphorus, potassium: form.potassium, ph: form.ph,
    });
    toast.success('Farm setup complete!');
    navigate('/dashboard');
  };

  const steps = [
    // Step 0: Location
    <motion.div key="loc" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl gradient-farm flex items-center justify-center"><MapPin className="text-primary-foreground" size={24} /></div>
        <div><h2 className="text-xl font-bold text-foreground">{t('location')}</h2><p className="text-sm text-muted-foreground">Where is your farm?</p></div>
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">{t('state')}</label>
        <select value={form.state} onChange={e => setForm({...form, state: e.target.value})}
          className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground outline-none focus:ring-2 focus:ring-primary">
          <option value="">Select State</option>
          {states.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">{t('district')}</label>
        <input type="text" value={form.district} onChange={e => setForm({...form, district: e.target.value})}
          placeholder="Enter district" className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground outline-none focus:ring-2 focus:ring-primary" />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">{t('landSize')}</label>
        <input type="number" min="0" step="0.5" value={form.landSize || ''} onChange={e => setForm({...form, landSize: parseFloat(e.target.value) || 0})}
          className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground outline-none focus:ring-2 focus:ring-primary" />
      </div>
    </motion.div>,
    // Step 1: Crop
    <motion.div key="crop" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl gradient-farm flex items-center justify-center"><Sprout className="text-primary-foreground" size={24} /></div>
        <div><h2 className="text-xl font-bold text-foreground">{t('cropStage')}</h2><p className="text-sm text-muted-foreground">Tell us about your crop</p></div>
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">{t('sownSeeds')}</label>
        <div className="flex gap-3">
          <button onClick={() => setForm({...form, hasSown: true})}
            className={`flex-1 py-3 rounded-lg font-medium text-sm transition-all ${form.hasSown ? 'gradient-farm text-primary-foreground shadow' : 'bg-muted text-muted-foreground'}`}>
            {t('yes')}
          </button>
          <button onClick={() => setForm({...form, hasSown: false, crop: '', monthsSinceSowing: 0})}
            className={`flex-1 py-3 rounded-lg font-medium text-sm transition-all ${!form.hasSown ? 'gradient-farm text-primary-foreground shadow' : 'bg-muted text-muted-foreground'}`}>
            {t('no')}
          </button>
        </div>
      </div>
      {form.hasSown ? (
        <>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">{t('whichCrop')}</label>
            <select value={form.crop} onChange={e => setForm({...form, crop: e.target.value})}
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground outline-none focus:ring-2 focus:ring-primary">
              <option value="">{t('selectCrop')}</option>
              {crops.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">{t('monthsAgo')}</label>
            <input type="number" min="0" max="12" value={form.monthsSinceSowing || ''} onChange={e => setForm({...form, monthsSinceSowing: parseInt(e.target.value) || 0})}
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground outline-none focus:ring-2 focus:ring-primary" />
          </div>
        </>
      ) : (
        <>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Type crop you want to grow</label>
            <input type="text" value={customCrop} onChange={e => setCustomCrop(e.target.value)}
              placeholder="e.g. Wheat, Rice..." className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2"><Star size={16} className="text-harvest" />{t('recommendedCrops')}</h3>
            <div className="space-y-2">
              {recommended.map(r => (
                <button key={r.name} onClick={() => { setForm({...form, crop: r.name}); setCustomCrop(r.name); }}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${customCrop === r.name ? 'border-primary bg-leaf-light' : 'border-border hover:border-primary/50'}`}>
                  <div className="flex justify-between items-start">
                    <div><p className="font-medium text-foreground text-sm">{r.name}</p><p className="text-xs text-muted-foreground">{r.reason}</p></div>
                    <span className="text-xs font-semibold text-primary bg-leaf-light px-2 py-1 rounded">{r.profit}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </motion.div>,
    // Step 2: Soil
    <motion.div key="soil" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl gradient-sky flex items-center justify-center"><FlaskConical className="text-secondary-foreground" size={24} /></div>
        <div><h2 className="text-xl font-bold text-foreground">{t('soilTesting')}</h2><p className="text-sm text-muted-foreground">{t('optional')}</p></div>
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">{t('soilTestDone')}</label>
        <div className="flex gap-3">
          <button onClick={() => setForm({...form, soilTestDone: true})}
            className={`flex-1 py-3 rounded-lg font-medium text-sm transition-all ${form.soilTestDone ? 'gradient-sky text-secondary-foreground shadow' : 'bg-muted text-muted-foreground'}`}>
            {t('yes')}
          </button>
          <button onClick={() => setForm({...form, soilTestDone: false})}
            className={`flex-1 py-3 rounded-lg font-medium text-sm transition-all ${!form.soilTestDone ? 'gradient-sky text-secondary-foreground shadow' : 'bg-muted text-muted-foreground'}`}>
            {t('no')}
          </button>
        </div>
      </div>
      {form.soilTestDone && (
        <div className="grid grid-cols-2 gap-3">
          {[
            { key: 'nitrogen', label: t('nitrogen'), unit: 'kg/ha' },
            { key: 'phosphorus', label: t('phosphorus'), unit: 'kg/ha' },
            { key: 'potassium', label: t('potassium'), unit: 'kg/ha' },
            { key: 'ph', label: t('phLevel'), unit: '' },
          ].map(f => (
            <div key={f.key}>
              <label className="block text-xs font-medium text-foreground mb-1">{f.label} <span className="text-muted-foreground">({t('optional')})</span></label>
              <input type="number" step="0.1" value={(form as any)[f.key] || ''} onChange={e => setForm({...form, [f.key]: parseFloat(e.target.value) || undefined})}
                placeholder={f.unit} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-secondary" />
            </div>
          ))}
        </div>
      )}
    </motion.div>,
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-foreground">{t('onboarding')}</h1>
          <div className="flex gap-2 justify-center mt-3">
            {[0,1,2].map(i => (
              <div key={i} className={`h-2 rounded-full transition-all ${i === step ? 'w-8 gradient-farm' : i < step ? 'w-8 bg-primary/40' : 'w-8 bg-muted'}`} />
            ))}
          </div>
        </div>
        <div className="bg-card rounded-2xl shadow-lg border border-border p-6">
          <AnimatePresence mode="wait">
            {steps[step]}
          </AnimatePresence>
          <div className="flex justify-between mt-6 pt-4 border-t border-border">
            {step > 0 ? (
              <button onClick={() => setStep(step - 1)} className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition">
                <ChevronLeft size={16} /> {t('back')}
              </button>
            ) : <div />}
            {step < 2 ? (
              <button onClick={() => setStep(step + 1)} disabled={step === 0 && (!form.state || !form.district)}
                className="flex items-center gap-1 px-6 py-2.5 gradient-farm text-primary-foreground rounded-lg font-medium text-sm hover:opacity-90 transition disabled:opacity-50">
                {t('next')} <ChevronRight size={16} />
              </button>
            ) : (
              <button onClick={handleSubmit} className="px-6 py-2.5 gradient-farm text-primary-foreground rounded-lg font-medium text-sm hover:opacity-90 transition shadow-lg">
                {t('getStarted')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
