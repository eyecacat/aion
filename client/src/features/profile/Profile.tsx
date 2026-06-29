import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/api';
import { User, PublicUser, ContentItem } from '../../types';
import { useAuth } from '../../hooks/useAuth';
import { useParams, useNavigate } from 'react-router-dom';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { Spinner } from '../../components/ui/Spinner';
import { Edit2, LogOut, CheckCircle, Video } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

export const Profile: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const { user: currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { addToast } = useToast();

  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const profileId = id || currentUser?.id;

  const { data: user, isLoading } = useQuery<User>({
    queryKey: ['profile', profileId],
    queryFn: async () => {
      const { data } = await api.get(`/user/${profileId}`);
      if (profileId === currentUser?.id) {
        setDisplayName(data.displayName || '');
        setBio(data.bio || '');
      }
      return data;
    },
    enabled: !!profileId,
  });

  const { data: content, isLoading: isContentLoading } = useQuery<ContentItem[]>({
    queryKey: ['profile-content', profileId],
    queryFn: async () => {
      const { data } = await api.get(`/user/${profileId}/content`);
      return data;
    },
    enabled: !!profileId,
  });

  const editMutation = useMutation({
    mutationFn: async () => {
      const { data } = await api.put('/user/profile', { displayName, bio });
      return data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['profile', currentUser?.id], data);
      setIsEditing(false);
      addToast({
        type: 'success',
        title: 'Success',
        message: 'Profile updated successfully.',
      });
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-20 text-white/50">
        <p>User profile not found in this sector.</p>
      </div>
    );
  }

  const isOwnProfile = user.id === currentUser?.id;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header Profile Section */}
      <div className="relative border border-aion-border bg-white/5 backdrop-blur-xl rounded-3xl p-8 mb-8 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left shadow-2xl">
        <Avatar src={user.avatarUrl || undefined} name={user.displayName || user.username} size="xl" ring />
        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="text-2xl font-bold text-white font-display">
              {user.displayName || user.username}
            </h1>
            {user.isVerified && <CheckCircle className="w-5 h-5 fill-aion-violet text-white" />}
            <span className="text-xs px-2 py-0.5 bg-white/5 border border-white/10 rounded-full font-mono text-white/50">
              {user.role}
            </span>
          </div>
          <p className="text-sm text-white/40 font-mono">@{user.username}</p>
          {isEditing ? (
            <div className="space-y-3 mt-3">
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Display Name"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-aion-violet/50"
              />
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Write something about yourself..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-aion-violet/50"
              />
              <div className="flex gap-2">
                <Button variant="primary" size="sm" onClick={() => editMutation.mutate()} isLoading={editMutation.isPending}>
                  Save
                </Button>
                <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <>
              <p className="text-white/70 max-w-lg leading-relaxed text-sm">
                {user.bio || 'This intelligence node is exploring the matrix silently.'}
              </p>
              <div className="flex items-center gap-4 text-xs font-mono text-white/50 mt-4">
                <span>Perspective Score: {user.perspectiveScore}</span>
                <span>Interactions: {user.totalInteractions}</span>
              </div>
            </>
          )}
        </div>
        {isOwnProfile && !isEditing && (
          <div className="flex flex-col gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
              <Edit2 className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
            <Button variant="ghost" size="sm" className="text-red-400 hover:bg-red-500/10" onClick={() => logout()}>
              <LogOut className="w-4 h-4 mr-2" />
              Log Out
            </Button>
          </div>
        )}
      </div>

      {/* Grid of posts */}
      <h2 className="text-xl font-bold font-display text-white mb-4 flex items-center gap-2">
        <Video className="w-5 h-5 text-aion-violet" />
        Content Node
      </h2>
      {isContentLoading ? (
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {content?.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate('/', { state: { initialContentId: item.id } })}
              className="group cursor-pointer bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-aion-violet/50 hover:shadow-[0_0_20px_rgba(155,127,247,0.1)] transition-all"
            >
              <div className="relative aspect-video bg-aion-void">
                {item.thumbnailUrl && (
                  <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />
                )}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-white text-sm font-semibold">Play Live Video</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-white text-sm truncate">{item.title}</h3>
                <div className="flex justify-between items-center text-xs text-white/40 mt-2">
                  <span>{item.viewCount} views</span>
                  <span className="bg-white/5 px-2 py-0.5 rounded font-mono text-[10px]">{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {content?.length === 0 && (
        <div className="text-center py-12 text-white/30 border border-dashed border-white/10 rounded-2xl">
          <p>No content nodes deployed by this profile yet.</p>
        </div>
      )}
    </div>
  );
};
export default Profile;
