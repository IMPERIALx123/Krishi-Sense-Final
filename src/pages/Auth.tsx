import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { Sprout, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const Auth = () => {
  const { t } = useLanguage();
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp) {
      if (form.password !== form.confirmPassword) {
        toast.error('Passwords do not match');
        return;
      }
      if (form.password.length < 6) {
        toast.error('Password must be at least 6 characters');
        return;
      }
      signUp(form.username, form.email, form.password);
      toast.success('Account created!');
      navigate('/onboarding');
    } else {
      const success = signIn(form.email, form.password);
      if (success) {
        toast.success('Welcome back!');
        navigate('/dashboard');
      } else {
        toast.error('Invalid credentials');
      }
    }
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-card rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8 text-center gradient-farm">
          <Sprout size={48} className="mx-auto text-primary-foreground mb-3" />
          <h1 className="text-2xl font-bold text-primary-foreground">{t('appName')}</h1>
          <p className="text-primary-foreground/80 text-sm mt-1">Smart Farming Assistant</p>
        </div>

        <div className="p-6">
          <div className="flex mb-6 bg-muted rounded-lg p-1">
            <button onClick={() => setIsSignUp(true)}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${isSignUp ? 'gradient-farm text-primary-foreground shadow' : 'text-muted-foreground'}`}>
              {t('signUp')}
            </button>
            <button onClick={() => setIsSignUp(false)}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${!isSignUp ? 'gradient-farm text-primary-foreground shadow' : 'text-muted-foreground'}`}>
              {t('signIn')}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">{t('username')}</label>
                <input type="text" required value={form.username} onChange={e => setForm({...form, username: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">{t('email')}</label>
              <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" />
            </div>
            <div className="relative">
              <label className="block text-sm font-medium text-foreground mb-1">{t('password')}</label>
              <input type={showPassword ? 'text' : 'password'} required value={form.password} onChange={e => setForm({...form, password: e.target.value})}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition pr-10" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-9 text-muted-foreground">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {isSignUp && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">{t('confirmPassword')}</label>
                <input type="password" required value={form.confirmPassword} onChange={e => setForm({...form, confirmPassword: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" />
              </div>
            )}
            <button type="submit" className="w-full py-3 gradient-farm text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition shadow-lg">
              {isSignUp ? t('signUp') : t('signIn')}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-4">
            {isSignUp ? t('hasAccount') : t('noAccount')}{' '}
            <button onClick={() => setIsSignUp(!isSignUp)} className="text-primary font-semibold hover:underline">
              {isSignUp ? t('signIn') : t('signUp')}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;
