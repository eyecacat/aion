import React, { useState, useRef, useEffect } from 'react';
import { useTwinStore } from '../../stores/twinStore';
import { useAI } from '../../hooks/useAI';
import { useAuth } from '../../hooks/useAuth';

interface TwinChatProps {
  contentId?: string;
  aiContext?: string;
  twinName?: string;
}

export const TwinChat: React.FC<TwinChatProps> = ({ contentId = 'general', aiContext = 'general', twinName = 'AI' }) => {
  const { user } = useAuth();
  const { messages, addMessage, isTyping, setTyping } = useTwinStore();
  const { chat } = useAI();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !user) return;

    const userMsg = input;
    setInput('');
    addMessage({ id: Date.now().toString(), role: 'user', content: userMsg, timestamp: new Date().toISOString() });
    
    setTyping(true);
    try {
      const res = await chat({ contentId, message: userMsg, aiContext });
      addMessage({ id: (Date.now()+1).toString(), role: 'assistant', content: res.message, timestamp: new Date().toISOString() });
    } catch (err) {
      addMessage({ id: (Date.now()+1).toString(), role: 'assistant', content: 'Bağlantı koptu. Tekrar dener misin?', timestamp: new Date().toISOString() });
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-aion-void/80 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-aion-violet/5 to-transparent pointer-events-none" />
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar z-10">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center opacity-50">
            <div className="w-16 h-16 rounded-full bg-aion-violet/20 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-aion-violet" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <p className="text-sm">{twinName} ile bu içerik hakkında tartışmaya başla.</p>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <span className="text-xs text-white/40 mb-1 px-1">
              {msg.role === 'user' ? user?.username : twinName}
            </span>
            <div className={`px-4 py-2.5 rounded-2xl max-w-[85%] ${
              msg.role === 'user' 
                ? 'bg-aion-card border border-white/10 text-white rounded-br-sm' 
                : 'bg-aion-violet/20 border border-aion-violet/30 text-aion-violet-100 rounded-bl-sm backdrop-blur-md shadow-[0_0_15px_rgba(155,127,247,0.1)]'
            }`}>
              <p className="text-sm leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex flex-col items-start">
            <span className="text-xs text-white/40 mb-1 px-1">{twinName}</span>
            <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-aion-violet/10 border border-aion-violet/20">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 bg-aion-violet rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-aion-violet rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 bg-aion-violet rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-white/10 bg-aion-card z-10">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Düşünceni paylaş..."
            disabled={!user || isTyping}
            className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-2.5 text-sm text-white focus:outline-none focus:border-aion-violet transition-colors"
          />
          <button 
            type="submit"
            disabled={!input.trim() || !user || isTyping}
            className="w-11 h-11 rounded-full bg-aion-violet flex items-center justify-center text-white disabled:opacity-50 hover:bg-aion-purple transition-colors shadow-[0_0_15px_rgba(155,127,247,0.3)]"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default TwinChat;
