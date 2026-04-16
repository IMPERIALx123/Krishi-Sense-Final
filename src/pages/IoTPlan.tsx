import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { Cpu, CheckCircle2, Wifi, Droplets, BarChart3, Bell } from 'lucide-react';

const IoTPlan = () => {
  const { t } = useLanguage();
  const [planActive] = useState(true); // mock: plan is active

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t('iotPlan')} 📡</h1>
          <p className="text-sm text-muted-foreground mt-1">Soil Moisture IoT Sensor Plan</p>
        </div>

        <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}
          className="bg-card rounded-2xl border-2 border-primary overflow-hidden">
          <div className="gradient-farm p-6 text-primary-foreground">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Smart Soil Moisture Kit</h2>
                <p className="text-sm opacity-80 mt-1">Real-time monitoring for your farm</p>
              </div>
              {planActive && (
                <span className="bg-primary-foreground text-primary px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5">
                  <CheckCircle2 size={16} /> {t('active')}
                </span>
              )}
            </div>
          </div>

          <div className="p-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-muted rounded-xl">
                <p className="text-3xl font-bold text-foreground">₹200</p>
                <p className="text-sm text-muted-foreground">/month for 6 months</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-xl">
                <p className="text-3xl font-bold text-foreground">₹500</p>
                <p className="text-sm text-muted-foreground">Installation (one-time)</p>
              </div>
            </div>

            <div className="bg-leaf-light rounded-xl p-4">
              <p className="text-sm font-semibold text-foreground mb-1">Total Cost</p>
              <p className="text-2xl font-bold text-primary">₹1,700 <span className="text-sm font-normal text-muted-foreground">(₹200×6 + ₹500)</span></p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-3">What's Included</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Wifi, text: 'WiFi-enabled sensor' },
                  { icon: Droplets, text: 'Real-time moisture data' },
                  { icon: BarChart3, text: 'Zone-wise monitoring' },
                  { icon: Bell, text: 'Smart watering alerts' },
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                    <f.icon size={18} className="text-primary flex-shrink-0" />
                    <span className="text-sm text-foreground">{f.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {planActive && (
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                <h4 className="font-semibold text-foreground text-sm mb-2">Plan Status</h4>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div><p className="text-lg font-bold text-primary">4/6</p><p className="text-xs text-muted-foreground">Months Paid</p></div>
                  <div><p className="text-lg font-bold text-primary">5</p><p className="text-xs text-muted-foreground">Sensors Active</p></div>
                  <div><p className="text-lg font-bold text-primary">98%</p><p className="text-xs text-muted-foreground">Uptime</p></div>
                </div>
              </div>
            )}

            {!planActive && (
              <button className="w-full py-3 gradient-farm text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition shadow-lg">
                {t('buyPlan')} — ₹700 to start
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default IoTPlan;
