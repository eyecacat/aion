import React from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { Connection } from '../../types';
import { Avatar } from '../../components/ui/Avatar';
import { Spinner } from '../../components/ui/Spinner';
import { useNavigate } from 'react-router-dom';
import { Users, Link2 } from 'lucide-react';

export const Connections: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data: connections, isLoading } = useQuery<Connection[]>({
    queryKey: ['connections'],
    queryFn: async () => {
      const { data } = await api.get('/user/connections');
      return data;
    },
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-display font-black text-white mb-2 flex items-center gap-3">
        <Users className="w-8 h-8 text-aion-violet" />
        {t('connections.title', 'Intellectual Connections')}
      </h1>
      <p className="text-white/50 text-sm mb-8">
        Nodes connected via shared experiences, mutual perspective fields, and active communication.
      </p>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="space-y-4">
          {connections?.map((conn) => (
            <div
              key={conn.id}
              onClick={() => navigate(`/profile/${conn.user.id}`)}
              className="group cursor-pointer border border-aion-border bg-white/5 hover:border-aion-violet/50 hover:bg-white/10 backdrop-blur-xl rounded-2xl p-5 flex items-center gap-4 transition-all"
            >
              <Avatar
                src={conn.user.avatarUrl || undefined}
                name={conn.user.displayName || conn.user.username}
                ring
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-white group-hover:text-aion-violet transition-colors">
                  {conn.user.displayName || conn.user.username}
                </h3>
                <p className="text-white/40 text-xs mt-0.5 truncate">@{conn.user.username}</p>
                {conn.user.bio && (
                  <p className="text-white/60 text-xs mt-2 line-clamp-1">{conn.user.bio}</p>
                )}
              </div>
              <div className="text-right flex flex-col items-end gap-1.5">
                <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  <Link2 className="w-3 h-3" />
                  Strength {conn.strength}
                </div>
                <span className="text-[10px] text-white/40 font-mono">
                  Matrix Node
                </span>
              </div>
            </div>
          ))}

          {(!connections || connections.length === 0) && (
            <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl">
              <p className="text-white/40 text-sm">
                No connections mapped in this region yet. Try interacting with creators in the feed.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
export default Connections;
