import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { AdminStats, ContentItem } from '../../types';
import { Spinner } from '../../components/ui/Spinner';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../hooks/useToast';
import { Shield, Users, Video, AlertOctagon, TrendingUp, CheckCircle, XCircle } from 'lucide-react';

export const Admin: React.FC = () => {
  const { t } = useTranslation();
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'moderation'>('dashboard');

  const { data: stats, isLoading: isStatsLoading } = useQuery<AdminStats>({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const { data } = await api.get('/admin/stats');
      return data;
    },
  });

  const { data: pendingContent, isLoading: isPendingLoading, refetch: refetchPending } = useQuery<ContentItem[]>({
    queryKey: ['admin-pending-content'],
    queryFn: async () => {
      const { data } = await api.get('/admin/content?status=pending');
      return data;
    },
  });

  const handleReview = async (id: string, status: 'approved' | 'rejected') => {
    try {
      if (status === 'approved') {
        await api.put(`/admin/content/${id}/approve`);
      } else {
        await api.put(`/admin/content/${id}/reject`, { reason: 'Policy violation' });
      }
      addToast({
        type: 'success',
        title: 'Review Complete',
        message: `Content has been ${status}.`,
      });
      refetchPending();
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Action Failed',
        message: err.message,
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8">
        <div>
          <h1 className="text-3xl font-display font-black text-white flex items-center gap-3">
            <Shield className="w-8 h-8 text-aion-violet" />
            AION Admin Core
          </h1>
          <p className="text-white/40 text-sm mt-1">Platform management and content governance node.</p>
        </div>
        <div className="flex gap-2 bg-white/5 border border-white/10 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-2 rounded-lg text-xs font-bold font-mono transition-all ${
              activeTab === 'dashboard' ? 'bg-aion-violet text-white shadow' : 'text-white/60 hover:text-white'
            }`}
          >
            DASHBOARD
          </button>
          <button
            onClick={() => setActiveTab('moderation')}
            className={`px-4 py-2 rounded-lg text-xs font-bold font-mono transition-all ${
              activeTab === 'moderation' ? 'bg-aion-violet text-white shadow' : 'text-white/60 hover:text-white'
            }`}
          >
            MODERATION
          </button>
        </div>
      </div>

      {activeTab === 'dashboard' ? (
        <>
          {isStatsLoading ? (
            <div className="flex justify-center py-20">
              <Spinner size="lg" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="border border-aion-border bg-white/5 rounded-2xl p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-mono text-white/40 uppercase">Total Members</span>
                    <h3 className="text-3xl font-bold font-mono text-white mt-2">{stats?.totalUsers || 0}</h3>
                  </div>
                  <div className="p-2 bg-aion-violet/10 rounded-xl text-aion-violet">
                    <Users className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="border border-aion-border bg-white/5 rounded-2xl p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-mono text-white/40 uppercase">Living Content</span>
                    <h3 className="text-3xl font-bold font-mono text-white mt-2">{stats?.totalContent || 0}</h3>
                  </div>
                  <div className="p-2 bg-emerald-500/10 rounded-xl text-emerald-400">
                    <Video className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="border border-aion-border bg-white/5 rounded-2xl p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-mono text-white/40 uppercase">Pending Review</span>
                    <h3 className="text-3xl font-bold font-mono text-white mt-2">{stats?.pendingContent || 0}</h3>
                  </div>
                  <div className="p-2 bg-amber-500/10 rounded-xl text-amber-400">
                    <AlertOctagon className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="border border-aion-border bg-white/5 rounded-2xl p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-mono text-white/40 uppercase">Total Interactions</span>
                    <h3 className="text-3xl font-bold font-mono text-white mt-2">{stats?.totalInteractions || 0}</h3>
                  </div>
                  <div className="p-2 bg-blue-500/10 rounded-xl text-blue-400">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="space-y-6">
          <h2 className="text-xl font-bold font-display text-white">Pending Moderation Queue</h2>
          {isPendingLoading ? (
            <div className="flex justify-center py-10">
              <Spinner />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pendingContent?.map((item) => (
                <div key={item.id} className="border border-aion-border bg-white/5 rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-white text-base">{item.title}</h3>
                    <p className="text-white/40 text-xs mt-1 font-mono">By Creator ID: {item.creatorId}</p>
                    <p className="text-white/60 text-sm mt-3">{item.description || 'No description provided.'}</p>
                    {item.videoUrl && (
                      <div className="mt-4 aspect-video bg-black rounded-lg overflow-hidden relative">
                        <video src={item.videoUrl} controls className="w-full h-full object-contain" />
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2 mt-6 pt-4 border-t border-white/5">
                    <Button variant="primary" className="flex-1" size="sm" onClick={() => handleReview(item.id, 'approved')}>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button variant="ghost" className="flex-1 text-red-400 hover:bg-red-500/10" size="sm" onClick={() => handleReview(item.id, 'rejected')}>
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </div>
                </div>
              ))}

              {(!pendingContent || pendingContent.length === 0) && (
                <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl w-full col-span-2">
                  <p className="text-white/40 text-sm">Governance queue empty. All nodes approved.</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
export default Admin;
