import React from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { User, Achievement } from '../../types';
import { useAuth } from '../../hooks/useAuth';
import { VioletOrb } from '../../components/shared/VioletOrb';
import { Button } from '../../components/ui/Button';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Award, Compass, MessageSquare, Brain } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Universe: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data: achievements } = useQuery<Achievement[]>({
    queryKey: ['achievements'],
    queryFn: async () => {
      const { data } = await api.get('/user/achievements');
      return data;
    },
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* AI Twin Module */}
      <div className="relative overflow-hidden rounded-3xl border border-aion-border bg-white/5 backdrop-blur-2xl p-8 mb-8 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
        <div className="relative flex-shrink-0">
          <VioletOrb size="md" pulse />
        </div>
        <div className="flex-1 text-center md:text-left z-10">
          <span className="text-xs uppercase tracking-widest text-aion-violet font-bold font-mono">
            {t('universe.twin_status', 'AI Twin Connected')}
          </span>
          <h1 className="text-3xl font-display font-black text-white mt-1">
            {user?.aiTwinName || 'Nova'}
          </h1>
          <p className="text-white/60 text-sm mt-3 max-w-md">
            {t('universe.twin_desc', 'Your digital twin learns from your interactions, style preferences, and perspectives to represent you in the AION network.')}
          </p>
          <div className="flex flex-wrap gap-3 mt-6 justify-center md:justify-start">
            <Button variant="primary" onClick={() => navigate('/app/universe/twin')}>
              <MessageSquare className="w-4 h-4 mr-2" />
              {t('universe.chat_with_twin', 'Communicate')}
            </Button>
          </div>
        </div>
      </div>

      {/* Stats and Perspective Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="border border-aion-border bg-white/5 backdrop-blur-xl rounded-2xl p-6">
          <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
            <Brain className="w-5 h-5 text-aion-violet" />
            Perspective Matrix
          </h3>
          <p className="text-sm text-white/50 mb-6">
            Your worldview shifts based on the diversity of content you consume and how you interact.
          </p>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-mono text-white/60 mb-1.5">
                <span>Analytical Perspective</span>
                <span>{user?.perspectiveScore || 50}%</span>
              </div>
              <ProgressBar value={user?.perspectiveScore || 50} color="violet" />
            </div>
            <div>
              <div className="flex justify-between text-xs font-mono text-white/60 mb-1.5">
                <span>Curiosity Radius</span>
                <span>{Math.min(100, (user?.totalInteractions || 0) * 4)}%</span>
              </div>
              <ProgressBar value={Math.min(100, (user?.totalInteractions || 0) * 4)} color="aurora" />
            </div>
          </div>
        </div>

        <div className="border border-aion-border bg-white/5 backdrop-blur-xl rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
              <Compass className="w-5 h-5 text-emerald-400" />
              Interaction Core
            </h3>
            <p className="text-sm text-white/50">
              Every query, voice comment, and dynamic action fuels your node within the platform.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-white/5 border border-white/5 rounded-xl p-4 text-center">
              <span className="text-2xl font-bold font-mono text-white">{user?.totalInteractions || 0}</span>
              <p className="text-xs text-white/40 mt-1">Total Interactions</p>
            </div>
            <div className="bg-white/5 border border-white/5 rounded-xl p-4 text-center">
              <span className="text-2xl font-bold font-mono text-white">
                {achievements?.filter((a) => a.earnedAt).length || 0}
              </span>
              <p className="text-xs text-white/40 mt-1">Achievements Earned</p>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Section */}
      <div className="border border-aion-border bg-white/5 backdrop-blur-xl rounded-2xl p-6">
        <h3 className="font-bold text-lg text-white mb-6 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          Achievements & Badges
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {achievements?.map((ach) => {
            const isEarned = !!ach.earnedAt;
            return (
              <div
                key={ach.id}
                className={`relative overflow-hidden border rounded-xl p-4 text-center flex flex-col items-center justify-center transition-all ${
                  isEarned
                    ? 'bg-gradient-to-b from-amber-500/10 to-transparent border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.05)]'
                    : 'bg-white/5 border-white/5 opacity-50'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 text-lg ${
                    isEarned ? 'bg-amber-500/20 text-amber-400' : 'bg-white/10 text-white/40'
                  }`}
                >
                  🏆
                </div>
                <h4 className={`font-bold text-sm ${isEarned ? 'text-white' : 'text-white/60'}`}>
                  {ach.nameEn}
                </h4>
                <p className="text-[10px] text-white/40 mt-1 leading-relaxed line-clamp-2">
                  {ach.descriptionEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default Universe;
