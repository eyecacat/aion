import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import { useQuery as useReactQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { ContentItem } from '../../types';
import { useNavigate } from 'react-router-dom';
import { LiveBadge } from '../../components/shared/LiveBadge';
import { Spinner } from '../../components/ui/Spinner';

export const Explore: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('Trending');

  const categories = ['Trending', 'Science', 'Tech', 'Food', 'Travel', 'Art', 'Music', 'Live'];

  const { data: content, isLoading } = useReactQuery({
    queryKey: ['explore', category, search],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (category !== 'Trending') {
        params.append('category', category === 'Live' ? '' : category);
      }
      if (search) {
        params.append('search', search);
      }
      const { data } = await api.get(`/feed/explore?${params.toString()}`);
      
      // If categories is Live, filter live ones
      if (category === 'Live') {
        return data.filter((item: ContentItem) => item.isLiveInteractive);
      }
      return data;
    },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-display font-bold mb-6 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
        {t('explore.title', 'Explore the Universe')}
      </h1>

      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t('explore.search_placeholder', 'Search creators, tags, content...')}
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-aion-violet/50 focus:ring-1 focus:ring-aion-violet/50 backdrop-blur-xl transition-all"
        />
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all text-sm whitespace-nowrap border ${
              category === cat
                ? 'bg-aion-violet border-aion-violet text-white shadow-[0_0_15px_rgba(155,127,247,0.3)]'
                : 'bg-white/5 border-white/5 text-white/60 hover:bg-white/10 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid Content */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {content?.map((item: ContentItem) => (
            <div
              key={item.id}
              onClick={() => navigate('/', { state: { initialContentId: item.id } })}
              className="group cursor-pointer bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-aion-violet/50 hover:shadow-[0_0_30px_rgba(155,127,247,0.15)] transition-all flex flex-col h-full"
            >
              <div className="relative aspect-video w-full bg-aion-void overflow-hidden">
                {item.thumbnailUrl ? (
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-tr from-aion-violet/20 to-aion-purple/20 flex items-center justify-center">
                    <span className="text-white/40 text-sm">AION Live Play</span>
                  </div>
                )}
                {item.isLiveInteractive && (
                  <div className="absolute top-3 left-3">
                    <LiveBadge small />
                  </div>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-white text-base line-clamp-2 group-hover:text-aion-violet transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-white/50 text-xs mt-1 line-clamp-1">
                    {item.creator?.displayName || item.creator?.username}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5 text-xs text-white/40">
                  <span>{item.viewCount} views</span>
                  <span className="bg-white/5 px-2 py-0.5 rounded-md font-mono text-[10px]">
                    {item.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && (!content || content.length === 0) && (
        <div className="text-center py-20 text-white/40">
          <p>{t('explore.no_results', 'No results found in this region of the universe.')}</p>
        </div>
      )}
    </div>
  );
};
export default Explore;
