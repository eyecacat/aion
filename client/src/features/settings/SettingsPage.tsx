import React from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import { LanguageSwitcher } from '../../components/shared/LanguageSwitcher';
import { Button } from '../../components/ui/Button';
import { Shield, Globe, Lock, Sliders, LogOut } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuth();

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-display font-black text-white mb-2 flex items-center gap-3">
        <Sliders className="w-8 h-8 text-aion-violet" />
        {t('settings.title', 'Settings')}
      </h1>
      <p className="text-white/50 text-sm mb-8">
        Manage node characteristics, linguistic vectors, and security clearances.
      </p>

      <div className="space-y-6">
        {/* Localization */}
        <div className="border border-aion-border bg-white/5 backdrop-blur-xl rounded-2xl p-6">
          <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-aion-violet" />
            Linguistic Localization
          </h3>
          <p className="text-sm text-white/50 mb-6">
            Configure primary language vector for personalized interface translation.
          </p>
          <div className="flex justify-between items-center bg-white/5 border border-white/5 rounded-xl p-4">
            <span className="text-sm text-white/70">Language / Dil</span>
            <LanguageSwitcher />
          </div>
        </div>

        {/* Security / Account */}
        <div className="border border-aion-border bg-white/5 backdrop-blur-xl rounded-2xl p-6">
          <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5 text-emerald-400" />
            Clearance & Credentials
          </h3>
          <p className="text-sm text-white/50 mb-6">
            Your credentials grant access to various operational segments of AION.
          </p>
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-white/5 border border-white/5 rounded-xl p-4 text-sm">
              <span className="text-white/60">Node ID</span>
              <span className="font-mono text-white/40">{user?.id}</span>
            </div>
            <div className="flex justify-between items-center bg-white/5 border border-white/5 rounded-xl p-4 text-sm">
              <span className="text-white/60">System Clearance</span>
              <span className="font-mono uppercase tracking-wider text-aion-violet font-bold">{user?.role}</span>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="border border-red-500/20 bg-red-950/10 backdrop-blur-xl rounded-2xl p-6">
          <h3 className="font-bold text-lg text-red-400 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-red-400" />
            Decommission Node
          </h3>
          <p className="text-sm text-red-200/50 mb-6">
            Disconnect your digital twin, wipe locally cached parameters, and sign out from this terminal.
          </p>
          <Button variant="ghost" className="w-full text-red-400 hover:bg-red-500/10 border border-red-500/30" onClick={() => logout()}>
            <LogOut className="w-4 h-4 mr-2" />
            Disconnect Node
          </Button>
        </div>
      </div>
    </div>
  );
};
export default SettingsPage;
