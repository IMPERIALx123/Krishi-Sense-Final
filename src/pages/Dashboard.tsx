import { useState, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { 
  Sprout, Cloud, Thermometer, Droplets, Wind, Sun, Camera, Upload, AlertTriangle, 
  CheckCircle2, Calendar, Bug, Beaker, Leaf, TrendingUp
} from 'lucide-react';

const Dashboard = () => {
  const { t } = useLanguage();
  const { user, farmData } = useAuth();
  const [photoAnalysis, setPhotoAnalysis] = useState<string | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const weather = [
    { day: 'Today', icon: Sun, temp: '32°C', condition: 'Sunny', humidity: '45%' },
    { day: 'Tomorrow', icon: Cloud, temp: '28°C', condition: 'Cloudy', humidity: '65%' },
    { day: 'Day 3', icon: Droplets, temp: '26°C', condition: 'Rain', humidity: '80%' },
    { day: 'Day 4', icon: Sun, temp: '30°C', condition: 'Sunny', humidity: '50%' },
    { day: 'Day 5', icon: Cloud, temp: '27°C', condition: 'Partly Cloudy', humidity: '60%' },
  ];

  const tasks = [
    { icon: Droplets, title: 'Irrigate field', desc: 'Rain expected in 2 days. Light irrigation today recommended.', priority: 'medium' },
    { icon: Bug, title: 'Apply pest control', desc: `Check for aphids on ${farmData?.crop || 'crop'}. Neem oil spray recommended.`, priority: 'high' },
    { icon: Beaker, title: 'Add fertilizer', desc: farmData?.soilTestDone ? `Nitrogen low. Apply 50kg Urea per acre.` : 'Get soil test done for precise recommendations.', priority: farmData?.soilTestDone ? 'high' : 'low' },
    { icon: Leaf, title: 'Weeding required', desc: 'Remove weeds around crop base for better nutrient absorption.', priority: 'medium' },
    { icon: Calendar, title: 'Schedule next spray', desc: 'Fungicide spray due in 5 days based on crop stage.', priority: 'low' },
  ];

  const weatherTasks = [
    { text: 'Rain expected Day 3 — postpone pesticide spraying', type: 'warning' },
    { text: 'Temperature drop ahead — cover nursery plants', type: 'warning' },
    { text: 'Good sunshine today — ideal for harvesting', type: 'success' },
  ];

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPhotoPreview(reader.result as string);
      reader.readAsDataURL(file);
      setPhotoAnalysis(null);
    }
  };

  const analyzePhoto = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setPhotoAnalysis(
        "🔍 **Analysis Complete**\n\n" +
        "**Detected Issue:** Early signs of leaf blight (yellow-brown spots on lower leaves)\n\n" +
        "**Possible Disease:** Alternaria Leaf Blight\n\n" +
        "**Severity:** Moderate — Action needed within 3-5 days\n\n" +
        "**Recommended Action:**\n" +
        "1. Remove affected leaves immediately\n" +
        "2. Apply Mancozeb 75% WP @ 2.5g/litre of water\n" +
        "3. Spray in the evening for best results\n" +
        "4. Repeat after 10 days if symptoms persist\n\n" +
        "**Prevention:** Ensure proper spacing between plants for air circulation."
      );
    }, 2500);
  };

  const priorityColor = (p: string) => {
    if (p === 'high') return 'bg-destructive/10 text-destructive border-destructive/20';
    if (p === 'medium') return 'bg-harvest/10 text-harvest-foreground border-harvest/20';
    return 'bg-muted text-muted-foreground border-border';
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Welcome */}
        <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
          <h1 className="text-2xl font-bold text-foreground">{t('welcome')}, {user?.username}! 🌾</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {farmData?.crop || 'Your farm'} • {farmData?.landSize} acres • {farmData?.state}, {farmData?.district}
          </p>
        </motion.div>

        {/* Farm Status */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'Crop', value: farmData?.crop || '—', icon: Sprout, color: 'gradient-farm' },
            { label: 'Stage', value: farmData?.hasSown ? `${farmData.monthsSinceSowing}mo since sowing` : 'Not sown', icon: TrendingUp, color: 'gradient-sky' },
            { label: 'Land', value: `${farmData?.landSize} acres`, icon: Leaf, color: 'gradient-harvest' },
            { label: 'Soil Test', value: farmData?.soilTestDone ? 'Done ✓' : 'Pending', icon: Beaker, color: 'gradient-farm' },
          ].map((s, i) => (
            <motion.div key={i} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.1}}
              className="bg-card rounded-xl border border-border p-4 card-hover">
              <div className={`w-10 h-10 rounded-lg ${s.color} flex items-center justify-center mb-3`}>
                <s.icon size={20} className="text-primary-foreground" />
              </div>
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-sm font-semibold text-foreground mt-0.5">{s.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Soil Data (if available) */}
        {farmData?.soilTestDone && (
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2"><Beaker size={18} className="text-secondary" /> Soil Analysis Results</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: t('nitrogen'), value: farmData.nitrogen ?? 180, unit: 'kg/ha', ideal: '200-300', status: (farmData.nitrogen ?? 180) < 200 ? 'low' : 'ok' },
                { label: t('phosphorus'), value: farmData.phosphorus ?? 22, unit: 'kg/ha', ideal: '25-50', status: (farmData.phosphorus ?? 22) < 25 ? 'low' : 'ok' },
                { label: t('potassium'), value: farmData.potassium ?? 150, unit: 'kg/ha', ideal: '120-200', status: 'ok' },
                { label: t('phLevel'), value: farmData.ph ?? 6.5, unit: '', ideal: '6.0-7.5', status: 'ok' },
              ].map((s, i) => (
                <div key={i} className={`p-3 rounded-lg border ${s.status === 'low' ? 'border-destructive/30 bg-destructive/5' : 'border-border bg-muted/30'}`}>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="text-lg font-bold text-foreground">{s.value} <span className="text-xs font-normal text-muted-foreground">{s.unit}</span></p>
                  <p className="text-xs text-muted-foreground">Ideal: {s.ideal}</p>
                  {s.status === 'low' && <p className="text-xs text-destructive font-medium mt-1">⚠ Below optimal</p>}
                </div>
              ))}
            </div>
            <div className="mt-3 p-3 bg-leaf-light rounded-lg">
              <p className="text-sm text-foreground font-medium">💡 AI Recommendation:</p>
              <p className="text-xs text-muted-foreground mt-1">Apply DAP fertilizer (50kg/acre) to boost Phosphorus. Use Urea (45kg/acre) for Nitrogen. Best time: Early morning with irrigation. Next pesticide spray: After 10 days.</p>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Weather */}
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2"><Cloud size={18} className="text-sky" /> {t('weather')}</h3>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {weather.map((w, i) => (
                <div key={i} className="flex-shrink-0 text-center p-3 rounded-lg bg-muted/50 min-w-[80px]">
                  <p className="text-xs text-muted-foreground mb-1">{w.day}</p>
                  <w.icon size={24} className="mx-auto text-sky mb-1" />
                  <p className="text-sm font-bold text-foreground">{w.temp}</p>
                  <p className="text-xs text-muted-foreground">{w.humidity}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2">
              {weatherTasks.map((wt, i) => (
                <div key={i} className={`flex items-start gap-2 p-2 rounded-lg text-xs ${wt.type === 'warning' ? 'bg-harvest/10' : 'bg-leaf-light'}`}>
                  {wt.type === 'warning' ? <AlertTriangle size={14} className="text-harvest mt-0.5 flex-shrink-0" /> : <CheckCircle2 size={14} className="text-primary mt-0.5 flex-shrink-0" />}
                  <span className="text-foreground">{wt.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-semibold text-foreground mb-4">{t('tasks')}</h3>
            <div className="space-y-2">
              {tasks.map((task, i) => (
                <div key={i} className={`flex items-start gap-3 p-3 rounded-lg border ${priorityColor(task.priority)}`}>
                  <task.icon size={18} className="mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{task.title}</p>
                    <p className="text-xs opacity-75 mt-0.5">{task.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Photo Analysis */}
        <div className="bg-card rounded-xl border border-border p-5">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2"><Camera size={18} className="text-primary" /> {t('cropAnalysis')}</h3>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
              {photoPreview ? (
                <div className="relative">
                  <img src={photoPreview} alt="Crop" className="w-full h-48 object-cover rounded-lg" />
                  <button onClick={() => { setPhotoPreview(null); setPhotoAnalysis(null); }}
                    className="absolute top-2 right-2 bg-foreground/50 text-primary-foreground rounded-full p-1 text-xs">✕</button>
                </div>
              ) : (
                <button onClick={() => fileRef.current?.click()}
                  className="w-full h-48 border-2 border-dashed border-primary/30 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-primary/60 hover:bg-leaf-light transition">
                  <Upload size={32} className="text-primary" />
                  <p className="text-sm text-muted-foreground">{t('uploadPhoto')}</p>
                  <p className="text-xs text-muted-foreground">Crop, leaf, or field photo</p>
                </button>
              )}
              {photoPreview && !photoAnalysis && (
                <button onClick={analyzePhoto} disabled={analyzing}
                  className="mt-3 w-full py-2.5 gradient-farm text-primary-foreground rounded-lg font-medium text-sm hover:opacity-90 transition disabled:opacity-50">
                  {analyzing ? 'Analyzing...' : t('analyzePhoto')}
                </button>
              )}
            </div>
            {photoAnalysis && (
              <motion.div initial={{opacity:0}} animate={{opacity:1}} className="flex-1 bg-leaf-light rounded-lg p-4">
                <div className="prose prose-sm text-foreground">
                  {photoAnalysis.split('\n').map((line, i) => (
                    <p key={i} className={`text-sm ${line.startsWith('**') ? 'font-semibold' : ''} ${line.startsWith('🔍') ? 'text-base' : ''}`}>
                      {line.replace(/\*\*/g, '')}
                    </p>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
