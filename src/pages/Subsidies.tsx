import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { HandCoins, ExternalLink, CheckCircle2, MapPin, IndianRupee } from 'lucide-react';

const allIndiaSchemes = [
  { name: 'PM-KISAN', desc: '₹6,000/year direct income support to farmer families', amount: '₹6,000/yr', status: 'Active', link: '#', details: 'Three installments of ₹2,000 directly to bank account' },
  { name: 'PM Fasal Bima Yojana', desc: 'Crop insurance at subsidized premium rates', amount: '2% premium', status: 'Active', link: '#', details: 'Coverage for Rabi and Kharif crops against natural calamities' },
  { name: 'Soil Health Card Scheme', desc: 'Free soil testing and health card for every farmer', amount: 'Free', status: 'Active', link: '#', details: 'Get NPK, pH and micronutrient analysis for your soil' },
  { name: 'Kisan Credit Card', desc: 'Short-term credit at 4% interest for farming needs', amount: '4% interest', status: 'Active', link: '#', details: 'Loan up to ₹3 lakh at subsidized rates' },
  { name: 'PM Krishi Sinchai Yojana', desc: 'Micro-irrigation subsidy for water efficiency', amount: 'Up to 55%', status: 'Active', link: '#', details: 'Subsidy on drip and sprinkler irrigation systems' },
  { name: 'National Mission on Oilseeds', desc: 'Support for oilseed crop production', amount: '₹7,500/ha', status: 'Active', link: '#', details: 'Seeds, demonstration, and technology support' },
];

const stateSchemes: Record<string, typeof allIndiaSchemes> = {
  'Uttar Pradesh': [
    { name: 'UP Krishi Yantra Subsidy', desc: 'Subsidy on agricultural machinery', amount: 'Up to 50%', status: 'Active', link: '#', details: 'Tractor, thresher, harvester subsidy' },
    { name: 'Mukhyamantri Khet Suraksha Yojana', desc: 'Compensation for crop damage by animals', amount: '₹12,000/ha', status: 'Active', link: '#', details: 'For damage caused by stray animals' },
    { name: 'UP Solar Pump Scheme', desc: 'Free solar pump for irrigation', amount: 'Free', status: 'Active', link: '#', details: '2HP-5HP solar pump for small farmers' },
  ],
  'Punjab': [
    { name: 'Punjab Crop Diversification', desc: 'Incentive to shift from paddy', amount: '₹6,000/acre', status: 'Active', link: '#', details: 'For switching to maize, cotton, pulses' },
    { name: 'Punjab Kisan Credit Card Plus', desc: 'Enhanced credit limit for Punjab farmers', amount: '₹5 lakh', status: 'Active', link: '#', details: 'Additional credit at 0% for first year' },
  ],
  'Maharashtra': [
    { name: 'Nanaji Deshmukh Krishi Sanjivani', desc: 'Climate resilient farming support', amount: 'Varies', status: 'Active', link: '#', details: 'Soil health, water management training' },
    { name: 'Maharashtra Drip Irrigation Subsidy', desc: 'Micro-irrigation subsidy', amount: 'Up to 80%', status: 'Active', link: '#', details: 'For SC/ST and small farmers' },
  ],
  'Tamil Nadu': [
    { name: 'TN Free Electricity for Farming', desc: 'Free electricity for agriculture pumpsets', amount: 'Free', status: 'Active', link: '#', details: 'No charges for agricultural electricity' },
    { name: 'TN Crop Insurance Scheme', desc: 'State complementary crop insurance', amount: '₹5,000/ha', status: 'Active', link: '#', details: 'Additional to PM Fasal Bima' },
  ],
};

const defaultStateSchemes = [
  { name: 'State Crop Subsidy', desc: 'Seed and fertilizer subsidy from your state', amount: 'Varies', status: 'Active', link: '#', details: 'Contact local agriculture office' },
  { name: 'State Farm Mechanization', desc: 'Machinery and equipment subsidy', amount: 'Up to 40%', status: 'Active', link: '#', details: 'Available for all registered farmers' },
];

const Subsidies = () => {
  const { t } = useLanguage();
  const { farmData } = useAuth();
  const stateData = stateSchemes[farmData?.state || ''] || defaultStateSchemes;

  const SchemeCard = ({ scheme, index }: { scheme: typeof allIndiaSchemes[0]; index: number }) => (
    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:index*0.05}}
      className="bg-card rounded-xl border border-border p-5 card-hover">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg gradient-farm flex items-center justify-center flex-shrink-0">
            <HandCoins size={20} className="text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground text-sm">{scheme.name}</h3>
            <span className="inline-flex items-center gap-1 text-xs bg-leaf-light text-primary px-2 py-0.5 rounded-full mt-0.5">
              <CheckCircle2 size={10} /> {scheme.status}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">
          <IndianRupee size={14} /> {scheme.amount}
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-2">{scheme.desc}</p>
      <p className="text-xs text-foreground bg-muted/50 rounded-lg p-2">{scheme.details}</p>
      <button className="mt-3 text-xs text-primary font-medium flex items-center gap-1 hover:underline">
        Apply Now <ExternalLink size={12} />
      </button>
    </motion.div>
  );

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t('subsidies')} 🏛️</h1>
          <p className="text-sm text-muted-foreground mt-1">Government schemes you're eligible for</p>
        </div>

        {/* State Schemes */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
            <MapPin size={18} className="text-secondary" />
            {t('stateSchemes')} — {farmData?.state || 'Your State'}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {stateData.map((s, i) => <SchemeCard key={i} scheme={s} index={i} />)}
          </div>
        </div>

        {/* All India */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
            <HandCoins size={18} className="text-primary" />
            {t('allIndia')}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {allIndiaSchemes.map((s, i) => <SchemeCard key={i} scheme={s} index={i} />)}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Subsidies;
