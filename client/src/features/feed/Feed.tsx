import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useFeedStore } from '../../stores/feedStore';
import { FeedItem } from './FeedItem';
import api from '../../lib/api';

const Feed: React.FC = () => {
  const { currentIndex, setCurrentIndex } = useFeedStore();
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['feed', page],
    queryFn: async () => {
      const res = await api.get(`/feed?page=${page}&limit=5`);
      return res.data;
    },
  });

  const items = data?.items || [];

  // Implement snap scrolling
  useEffect(() => {
    const handleScroll = (e: WheelEvent) => {
      // Basic wheel snap logic can be tricky across devices, often CSS scroll-snap is better.
      // We will rely on CSS scroll-snap on the container.
    };
    
    // Intersection observer logic is usually better than scroll listener for updating current index
  }, [items.length]);

  if (isLoading && items.length === 0) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-black">
        <div className="w-12 h-12 border-4 border-aion-violet border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-black text-white/50">
        <svg className="w-16 h-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
        <p className="text-xl">Evreninde şu an yeni içerik yok.</p>
        <p className="mt-2 text-sm">Farklı kategoriler keşfetmeyi dene.</p>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-black overflow-y-scroll overflow-x-hidden snap-y snap-mandatory custom-scrollbar md:pb-0 relative">
      {items.map((item: any, index: number) => (
        <FeedItem 
          key={item.id} 
          item={item} 
          isActive={index === currentIndex}
          index={index}
          onIntersect={() => setCurrentIndex(index)}
        />
      ))}
      
      {/* Load more trigger would go here */}
    </div>
  );
};

export default Feed;
