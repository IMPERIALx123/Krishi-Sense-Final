import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Star, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const priceData = [
  { month: 'Oct', Wheat: 2200, Rice: 2100, Potato: 1800, Cotton: 6500, Soybean: 4200 },
  { month: 'Nov', Wheat: 2350, Rice: 2050, Potato: 2100, Cotton: 6800, Soybean: 4400 },
  { month: 'Dec', Wheat: 2500, Rice: 2000, Potato: 2400, Cotton: 7100, Soybean: 4300 },
  { month: 'Jan', Wheat: 2650, Rice: 2150, Potato: 2800, Cotton: 7300, Soybean: 4600 },
  { month: 'Feb', Wheat: 2800, Rice: 2200, Potato: 2200, Cotton: 7500, Soybean: 4800 },
  { month: 'Mar', Wheat: 2750, Rice: 2300, Potato: 1900, Cotton: 7200, Soybean: 5000 },
];

const trendingCrops = [
  { name: 'Cotton', price: '₹7,200/qtl', change: '+10.8%', trend: 'up', reason: 'Global demand surge, lower production in Gujarat' },
  { name: 'Soybean', price: '₹5,000/qtl', change: '+19%', trend: 'up', reason: 'Export demand from EU, biodiesel production up' },
  { name: 'Wheat', price: '₹2,750/qtl', change: '+25%', trend: 'up', reason: 'MSP increased, global wheat shortage' },
  { name: 'Rice', price: '₹2,300/qtl', change: '+9.5%', trend: 'up', reason: 'Export ban lifted partially, steady demand' },
  { name: 'Potato', price: '₹1,900/qtl', change: '-13.6%', trend: 'down', reason: 'Oversupply in UP and West Bengal this season' },
];

const MarketInsights = () => {
  const { t } = useLanguage();
  const { farmData } = useAuth();

  const currentSeason = new Date().getMonth() >= 9 || new Date().getMonth() <= 2 ? 'Rabi' : 'Kharif';
  const nextSeason = currentSeason === 'Rabi' ? 'Kharif' : 'Rabi';

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t('market')} 📈</h1>
          <p className="text-sm text-muted-foreground mt-1">Crop price trends and recommendations</p>
        </div>

        {/* Chart */}
        <div className="bg-card rounded-xl border border-border p-5">
          <h3 className="font-semibold text-foreground mb-4">Price Trends (₹/quintal) — Last 6 Months</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={priceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(120,15%,88%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(120,15%,88%)' }} />
                <Legend />
                <Line type="monotone" dataKey="Wheat" stroke="hsl(45,90%,45%)" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Rice" stroke="hsl(142,55%,35%)" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Cotton" stroke="hsl(200,70%,55%)" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Soybean" stroke="hsl(0,72%,51%)" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Potato" stroke="hsl(30,40%,45%)" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trending */}
        <div className="bg-card rounded-xl border border-border p-5">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-primary" /> {t('trending')} Crops
          </h3>
          <div className="space-y-3">
            {trendingCrops.map((crop, i) => (
              <motion.div key={i} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*0.1}}
                className="flex items-center gap-4 p-3 rounded-lg border border-border hover:bg-muted/30 transition">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center font-bold text-foreground text-sm">
                  #{i + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">{crop.name}</span>
                    <span className="text-sm text-muted-foreground">{crop.price}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{crop.reason}</p>
                </div>
                <div className={`flex items-center gap-1 text-sm font-bold ${crop.trend === 'up' ? 'text-primary' : 'text-destructive'}`}>
                  {crop.trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                  {crop.change}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <Star size={16} className="text-harvest" /> Grow This {currentSeason} Season
            </h3>
            <div className="space-y-2">
              {(currentSeason === 'Rabi' ? ['Wheat', 'Mustard', 'Chickpea'] : ['Cotton', 'Soybean', 'Rice']).map((c, i) => (
                <div key={i} className="p-3 bg-leaf-light rounded-lg">
                  <p className="font-medium text-foreground text-sm">{c}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {c === 'Wheat' && 'MSP ₹2,275/qtl, prices trending up 25%'}
                    {c === 'Mustard' && 'Oil prices high, good returns expected'}
                    {c === 'Chickpea' && 'Export demand strong, MSP up 8%'}
                    {c === 'Cotton' && 'International demand surge, +10% prices'}
                    {c === 'Soybean' && 'Biodiesel demand pushing prices up 19%'}
                    {c === 'Rice' && 'Stable MSP, guaranteed procurement'}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <TrendingUp size={16} className="text-secondary" /> Plan for Next {nextSeason} Season
            </h3>
            <div className="space-y-2">
              {(nextSeason === 'Kharif' ? ['Cotton', 'Maize', 'Sugarcane'] : ['Wheat', 'Potato', 'Barley']).map((c, i) => (
                <div key={i} className="p-3 bg-muted/50 rounded-lg">
                  <p className="font-medium text-foreground text-sm">{c}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {c === 'Cotton' && 'Expected to remain strong due to global shortage'}
                    {c === 'Maize' && 'Feed industry demand growing 12% YoY'}
                    {c === 'Sugarcane' && 'Ethanol blending policy ensuring demand'}
                    {c === 'Wheat' && 'Global supply deficit expected to continue'}
                    {c === 'Potato' && 'Cold storage capacity improving, less wastage'}
                    {c === 'Barley' && 'Craft brewing industry creating new demand'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MarketInsights;
