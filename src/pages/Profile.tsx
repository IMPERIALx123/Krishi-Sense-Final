import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { User, Mail, MapPin, Sprout, Ruler, FlaskConical, Calendar } from 'lucide-react';

const Profile = () => {
  const { t } = useLanguage();
  const { user, farmData } = useAuth();

  const fields = [
    { icon: User, label: t('username'), value: user?.username },
    { icon: Mail, label: t('email'), value: user?.email },
    { icon: MapPin, label: t('location'), value: farmData ? `${farmData.district}, ${farmData.state}` : '—' },
    { icon: Ruler, label: t('landSize'), value: farmData ? `${farmData.landSize} acres` : '—' },
    { icon: Sprout, label: 'Crop', value: farmData?.crop || '—' },
    { icon: Calendar, label: t('cropStage'), value: farmData?.hasSown ? `Sown ${farmData.monthsSinceSowing} months ago` : 'Not yet sown' },
    { icon: FlaskConical, label: t('soilTesting'), value: farmData?.soilTestDone ? 'Completed ✓' : 'Not done' },
  ];

  return (
    <Layout>
      <div className="space-y-6 max-w-lg mx-auto">
        <div className="text-center">
          <div className="w-24 h-24 rounded-full gradient-farm mx-auto flex items-center justify-center mb-3">
            <span className="text-4xl">🧑‍🌾</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground">{user?.username}</h1>
          <p className="text-sm text-muted-foreground">{user?.email}</p>
        </div>

        <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}
          className="bg-card rounded-xl border border-border divide-y divide-border">
          {fields.map((f, i) => (
            <div key={i} className="flex items-center gap-3 px-5 py-4">
              <div className="w-9 h-9 rounded-lg bg-leaf-light flex items-center justify-center flex-shrink-0">
                <f.icon size={16} className="text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{f.label}</p>
                <p className="text-sm font-medium text-foreground">{f.value}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {farmData?.soilTestDone && (
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="font-semibold text-foreground mb-3">Soil Test Results</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: t('nitrogen'), value: farmData.nitrogen ?? '—' },
                { label: t('phosphorus'), value: farmData.phosphorus ?? '—' },
                { label: t('potassium'), value: farmData.potassium ?? '—' },
                { label: t('phLevel'), value: farmData.ph ?? '—' },
              ].map((s, i) => (
                <div key={i} className="p-3 bg-muted rounded-lg text-center">
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="text-lg font-bold text-foreground">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Profile;
