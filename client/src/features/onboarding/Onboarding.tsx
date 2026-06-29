import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../hooks/useAuth';
import api from '../../lib/api';

const CATEGORIES = [
  { id: 'Science', label: 'Bilim & Teknoloji', icon: '🧬' },
  { id: 'Art', label: 'Sanat & Tasarım', icon: '🎨' },
  { id: 'Travel', label: 'Keşif & Seyahat', icon: '🌍' },
  { id: 'Food', label: 'Gastronomi', icon: '🍳' },
  { id: 'Lifestyle', label: 'Yaşam', icon: '🧘' },
];

const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState<string[]>([]);
  const [twinName, setTwinName] = useState('');

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await api.put('/auth/onboarding', {
        stylePreferences: preferences,
        aiTwinName: twinName,
        language: 'tr',
      });
      return res.data;
    },
    onSuccess: (data) => {
      setUser(data);
      navigate('/');
    }
  });

  const toggleCategory = (id: string) => {
    setPreferences(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const nextStep = () => {
    if (step === 1 && preferences.length > 0) setStep(2);
    if (step === 2 && twinName.length >= 2) mutation.mutate();
  };

  return (
    <div className="min-h-screen bg-aion-void flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h1 className="text-4xl font-bold text-white mb-4">Nelerle ilgileniyorsun?</h1>
                <p className="text-white/60">Sana özel bir evren inşa edebilmemiz için birkaç konu seç.</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => toggleCategory(cat.id)}
                    className={`p-6 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all ${
                      preferences.includes(cat.id)
                        ? 'bg-aion-violet/20 border-2 border-aion-violet text-white shadow-[0_0_15px_rgba(155,127,247,0.3)]'
                        : 'bg-white/5 border-2 border-transparent text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="text-4xl">{cat.icon}</span>
                    <span className="font-medium">{cat.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex justify-end">
                <Button 
                  onClick={nextStep} 
                  disabled={preferences.length === 0}
                  className="px-8"
                >
                  Devam Et
                </Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 max-w-md mx-auto"
            >
              <div className="text-center">
                <h1 className="text-4xl font-bold text-white mb-4">AI İkizin</h1>
                <p className="text-white/60">Seninle birlikte izleyecek, öğrenecek ve tartışacak dijital yoldaşına bir isim ver.</p>
              </div>

              <div className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-md">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-tr from-aion-violet to-aion-purple shadow-[0_0_30px_rgba(155,127,247,0.5)] animate-pulse" />
                
                <Input
                  value={twinName}
                  onChange={(e) => setTwinName(e.target.value)}
                  placeholder="İkizinin adı (örn. Nova, Echo)"
                  className="text-center text-lg py-4"
                />
              </div>

              <div className="flex justify-between items-center">
                <button 
                  onClick={() => setStep(1)}
                  className="text-white/60 hover:text-white font-medium transition-colors"
                >
                  Geri Dön
                </button>
                <Button 
                  onClick={nextStep} 
                  disabled={twinName.length < 2 || mutation.isPending}
                  isLoading={mutation.isPending}
                  className="px-8"
                >
                  Evrene Gir
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Onboarding;
