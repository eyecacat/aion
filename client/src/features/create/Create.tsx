import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Upload, Video, Globe, Zap, AlertTriangle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../hooks/useToast';
import api from '../../lib/api';

export const Create: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Science');
  const [isLiveInteractive, setIsLiveInteractive] = useState(true);
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !videoUrl) {
      addToast({
        type: 'error',
        title: 'Validation Error',
        message: 'Please provide a title and video URL.',
      });
      return;
    }

    try {
      setIsUploading(true);
      await api.post('/content', {
        title,
        description,
        category,
        isLiveInteractive,
        videoUrl,
        thumbnailUrl: thumbnailUrl || 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80',
        tags: [category.toLowerCase(), 'aion', 'living-content'],
      });

      addToast({
        type: 'success',
        title: 'Created successfully',
        message: 'Content uploaded and sent for approval.',
      });
      navigate('/');
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Publish Failed',
        message: err.response?.data?.error?.message || 'Error occurred while saving.',
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-display font-black text-white mb-2 flex items-center gap-3">
        <Video className="w-8 h-8 text-aion-violet" />
        {t('create.title', 'Deploy Living Content')}
      </h1>
      <p className="text-white/50 text-sm mb-8">
        Interactive AI parameters and perspective routing will be injected into this node post-deployment.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="border border-aion-border bg-white/5 backdrop-blur-xl rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-xs uppercase font-bold text-white/60 mb-2 font-mono">
              Content Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Brain computer interface demo"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-aion-violet/50 focus:ring-1 focus:ring-aion-violet/50 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs uppercase font-bold text-white/60 mb-2 font-mono">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Inject context or prompt guides for the AI assistant..."
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-aion-violet/50 focus:ring-1 focus:ring-aion-violet/50 transition-all resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase font-bold text-white/60 mb-2 font-mono">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-aion-void border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-aion-violet/50 focus:ring-1 focus:ring-aion-violet/50 transition-all"
              >
                <option value="Science">Science</option>
                <option value="Tech">Technology</option>
                <option value="Food">Food & Culture</option>
                <option value="Travel">Travel & Urban</option>
                <option value="Art">Art & Design</option>
                <option value="Music">Music & Sound</option>
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase font-bold text-white/60 mb-2 font-mono">
                AI Twin Agent Mode
              </label>
              <div className="flex items-center h-12 bg-white/5 border border-white/10 rounded-xl px-4 justify-between">
                <span className="text-sm text-white/70">Interactive Chat</span>
                <input
                  type="checkbox"
                  checked={isLiveInteractive}
                  onChange={(e) => setIsLiveInteractive(e.target.checked)}
                  className="w-4 h-4 accent-aion-violet cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="border border-aion-border bg-white/5 backdrop-blur-xl rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-xs uppercase font-bold text-white/60 mb-2 font-mono">
              Video Source URL
            </label>
            <input
              type="url"
              required
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://example.com/stream.mp4"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-aion-violet/50 focus:ring-1 focus:ring-aion-violet/50 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs uppercase font-bold text-white/60 mb-2 font-mono">
              Poster Frame Thumbnail URL
            </label>
            <input
              type="url"
              value={thumbnailUrl}
              onChange={(e) => setThumbnailUrl(e.target.value)}
              placeholder="https://example.com/poster.jpg"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-aion-violet/50 focus:ring-1 focus:ring-aion-violet/50 transition-all"
            />
          </div>
        </div>

        <Button variant="primary" type="submit" isLoading={isUploading} className="w-full">
          <Globe className="w-5 h-5 mr-2" />
          {t('create.publish_button', 'Deploy to AION Core')}
        </Button>
      </form>
    </div>
  );
};
export default Create;
