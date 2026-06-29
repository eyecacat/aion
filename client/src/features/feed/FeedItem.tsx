import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIntersection } from '../../hooks/useIntersection';
import { useVideo } from '../../hooks/useVideo';
import { useAuth } from '../../hooks/useAuth';
import { Avatar } from '../../components/ui/Avatar';
import { classNames, formatNumber } from '../../lib/utils';
import api from '../../lib/api';
import LiveChat from './LiveChat';
import TwinChat from './TwinChat';

interface FeedItemProps {
  item: any;
  isActive: boolean;
  index: number;
  onIntersect: () => void;
}

export const FeedItem: React.FC<FeedItemProps> = ({ item, isActive, index, onIntersect }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isIntersecting = useIntersection(containerRef, { threshold: 0.7 });
  const { videoRef, togglePlay, isPlaying, progress } = useVideo(item.videoUrl, isActive);
  const { user } = useAuth();
  
  const [isLiked, setIsLiked] = useState(item.isLiked);
  const [likeCount, setLikeCount] = useState(item.likeCount || 0);
  const [isSaved, setIsSaved] = useState(item.isSaved);
  const [showTwin, setShowTwin] = useState(false);

  useEffect(() => {
    if (isIntersecting) {
      onIntersect();
      // Record view after 2s
      const timer = setTimeout(() => {
        api.post(`/content/${item.id}/view`).catch(() => {});
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isIntersecting, onIntersect, item.id]);

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) return; // redirect or show modal
    try {
      setIsLiked(!isLiked);
      setLikeCount((prev: number) => isLiked ? prev - 1 : prev + 1);
      await api.post(`/content/${item.id}/like`);
    } catch (err) {
      setIsLiked(isLiked);
      setLikeCount(item.likeCount);
    }
  };

  const handleSave = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) return;
    try {
      setIsSaved(!isSaved);
      await api.post(`/content/${item.id}/save`);
    } catch (err) {}
  };

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-screen snap-start snap-always bg-black flex items-center justify-center md:pb-0"
    >
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          src={item.videoUrl}
          poster={item.thumbnailUrl}
          className="w-full h-full object-cover"
          loop
          playsInline
          muted={false}
          onClick={togglePlay}
        />
        {/* Play/Pause overlay */}
        <AnimatePresence>
          {!isPlaying && isActive && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.5 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/20"
            >
              <div className="w-20 h-20 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-white ml-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Gradients for readability */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />
      </div>

      <div className="absolute inset-0 z-10 flex flex-col md:flex-row pointer-events-none pb-16 md:pb-0">
        {/* Left/Bottom Content Area */}
        <div className="flex-1 flex flex-col justify-end p-4 sm:p-6 md:p-8 pointer-events-auto">
          <div className="flex items-center gap-3 mb-4">
            <Avatar src={item.creator.avatarUrl} name={item.creator.displayName} size="md" className="border border-white/20" />
            <div>
              <h3 className="text-white font-semibold flex items-center gap-1">
                {item.creator.displayName}
                {item.creator.isVerified && (
                  <svg className="w-4 h-4 text-aion-violet" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </h3>
              <p className="text-white/60 text-sm">@{item.creator.username}</p>
            </div>
            <button className="ml-2 px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm font-medium backdrop-blur-md transition-colors">
              Bağlan
            </button>
          </div>

          <h2 className="text-white text-xl md:text-2xl font-bold mb-2 max-w-2xl">{item.title}</h2>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {item.tags?.map((tag: string) => (
              <span key={tag} className="text-sm font-medium text-white/80 bg-white/10 px-2 py-1 rounded-md backdrop-blur-sm">
                #{tag}
              </span>
            ))}
          </div>

          <p className="text-white/80 text-sm md:text-base max-w-2xl line-clamp-2 md:line-clamp-none mb-4">
            {item.description}
          </p>

          <div className="flex items-center gap-4 text-white/60 text-sm mt-4 md:mt-0">
            {item.isPerspective && (
              <div className="flex items-center gap-1 px-3 py-1 bg-aion-violet/20 text-aion-violet rounded-full border border-aion-violet/30">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Perspektif
              </div>
            )}
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
              </svg>
              {formatNumber(item.viewCount)}
            </span>
          </div>
        </div>

        {/* Right Actions Bar */}
        <div className="absolute right-4 bottom-24 md:bottom-1/2 md:translate-y-1/2 flex flex-col items-center gap-6 pointer-events-auto">
          <button onClick={handleLike} className="flex flex-col items-center group">
            <div className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
              <svg className={classNames("w-7 h-7 transition-colors", isLiked ? "text-red-500" : "text-white")} fill={isLiked ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={isLiked ? 0 : 1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <span className="text-white text-xs font-medium mt-1">{formatNumber(likeCount)}</span>
          </button>

          <button onClick={() => setShowTwin(!showTwin)} className="flex flex-col items-center group">
            <div className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center transition-transform group-hover:scale-110 relative">
              <svg className={classNames("w-6 h-6", showTwin ? "text-aion-violet" : "text-white")} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              {item.isLiveInteractive && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse border-2 border-black" />
              )}
            </div>
            <span className="text-white text-xs font-medium mt-1">{formatNumber(item.interactionCount || 0)}</span>
          </button>

          <button onClick={handleSave} className="flex flex-col items-center group">
            <div className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
              <svg className={classNames("w-6 h-6", isSaved ? "text-yellow-400" : "text-white")} fill={isSaved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={isSaved ? 0 : 1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <span className="text-white text-xs font-medium mt-1">{formatNumber(item.saveCount || 0)}</span>
          </button>

          <button className="flex flex-col items-center group">
            <div className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </div>
            <span className="text-white text-xs font-medium mt-1">Paylaş</span>
          </button>
        </div>

        {/* Desktop Side Panel overlay */}
        <AnimatePresence>
          {showTwin && (
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full md:w-96 bg-aion-card/95 backdrop-blur-xl border-l border-white/10 flex flex-col z-20 pointer-events-auto"
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <h3 className="text-white font-semibold">LIVE Etkileşim</h3>
                <button onClick={() => setShowTwin(false)} className="text-white/50 hover:text-white">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="flex-1 overflow-hidden relative">
                {item.isLiveInteractive ? (
                  <TwinChat contentId={item.id} aiContext={item.aiContext} twinName={item.creator.aiTwinName} />
                ) : (
                  <LiveChat contentId={item.id} />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 inset-x-0 h-1 bg-white/20 z-20">
        <div 
          className="h-full bg-aion-violet"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
