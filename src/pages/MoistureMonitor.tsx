import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { Droplets, AlertTriangle, CheckCircle2, TrendingDown, Clock } from 'lucide-react';

const zones = [
  { name: 'Zone A (North)', moisture: 18, optimal: '40-60%', lastUpdated: '2 min ago' },
  { name: 'Zone B (East)', moisture: 42, optimal: '40-60%', lastUpdated: '2 min ago' },
  { name: 'Zone C (South)', moisture: 65, optimal: '40-60%', lastUpdated: '3 min ago' },
  { name: 'Zone D (West)', moisture: 31, optimal: '40-60%', lastUpdated: '2 min ago' },
  { name: 'Zone E (Center)', moisture: 8, optimal: '40-60%', lastUpdated: '1 min ago' },
];

const getRisk = (moisture: number) => {
  if (moisture <= 15) return { level: 'Very High', color: 'bg-destructive text-destructive-foreground', barColor: 'bg-destructive', suggestion: 'URGENT: Water immediately! Crop at severe risk of wilting.' };
  if (moisture <= 30) return { level: 'High', color: 'bg-harvest text-harvest-foreground', barColor: 'bg-harvest', suggestion: 'Water within 4-6 hours. Soil is drying quickly.' };
  if (moisture <= 45) return { level: 'Medium', color: 'bg-sky text-sky-foreground', barColor: 'bg-sky', suggestion: 'Acceptable level. Monitor and water within 12 hours if no rain.' };
  if (moisture <= 65) return { level: 'Low', color: 'bg-primary text-primary-foreground', barColor: 'bg-primary', suggestion: 'Optimal moisture. No watering needed right now.' };
  return { level: 'Very Low', color: 'bg-primary text-primary-foreground', barColor: 'bg-primary', suggestion: 'Well watered. Avoid over-irrigation to prevent waterlogging.' };
};

const MoistureMonitor = () => {
  const { t } = useLanguage();

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{t('moisture')} 💧</h1>
            <p className="text-sm text-muted-foreground mt-1">Real-time soil moisture from IoT sensors</p>
          </div>
          <span className="inline-flex items-center gap-1.5 bg-leaf-light text-primary px-3 py-1.5 rounded-full text-sm font-medium animate-pulse-soft">
            <span className="w-2 h-2 rounded-full bg-primary" /> Live
          </span>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Avg Moisture', value: `${Math.round(zones.reduce((a, z) => a + z.moisture, 0) / zones.length)}%`, icon: Droplets },
            { label: 'Zones at Risk', value: zones.filter(z => z.moisture <= 30).length.toString(), icon: AlertTriangle },
            { label: 'Zones OK', value: zones.filter(z => z.moisture > 30).length.toString(), icon: CheckCircle2 },
          ].map((s, i) => (
            <div key={i} className="bg-card rounded-xl border border-border p-4 text-center">
              <s.icon size={24} className="mx-auto text-primary mb-2" />
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Zone cards */}
        <div className="space-y-3">
          {zones.map((zone, i) => {
            const risk = getRisk(zone.moisture);
            return (
              <motion.div key={i} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.1}}
                className="bg-card rounded-xl border border-border p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-foreground">{zone.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${risk.color}`}>
                        {t('risk')}: {risk.level}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock size={10} /> {zone.lastUpdated}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-foreground">{zone.moisture}%</p>
                    <p className="text-xs text-muted-foreground">Optimal: {zone.optimal}</p>
                  </div>
                </div>
                {/* Bar */}
                <div className="w-full bg-muted rounded-full h-3 mb-3">
                  <div className={`h-3 rounded-full transition-all ${risk.barColor}`} style={{ width: `${Math.min(zone.moisture, 100)}%` }} />
                </div>
                <div className={`flex items-start gap-2 p-3 rounded-lg text-sm ${zone.moisture <= 30 ? 'bg-destructive/5' : 'bg-leaf-light'}`}>
                  {zone.moisture <= 30 ? <TrendingDown size={16} className="text-destructive mt-0.5 flex-shrink-0" /> : <CheckCircle2 size={16} className="text-primary mt-0.5 flex-shrink-0" />}
                  <span className="text-foreground text-xs">{risk.suggestion}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default MoistureMonitor;
