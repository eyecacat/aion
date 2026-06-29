import React, { useState, useRef, useEffect } from 'react';
import { useSocket } from '../../hooks/useSocket';
import { useAuth } from '../../hooks/useAuth';

interface Message {
  userId: string;
  username: string;
  message: string;
  timestamp: string;
}

export const LiveChat: React.FC<{ contentId: string }> = ({ contentId }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { sendMessage } = useSocket(contentId, (msg: Message) => {
    setMessages(prev => [...prev, msg]);
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !user) return;

    sendMessage(contentId, input, user.username);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-aion-void/50">
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg, i) => (
          <div key={i} className="flex flex-col">
            <span className="text-xs text-white/50 mb-1">{msg.username}</span>
            <div className={`px-3 py-2 rounded-2xl max-w-[85%] ${
              msg.userId === user?.id 
                ? 'bg-aion-violet self-end rounded-br-sm' 
                : 'bg-white/10 self-start rounded-bl-sm'
            }`}>
              <p className="text-sm text-white">{msg.message}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-white/10 bg-aion-card">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={user ? "Sohbete katıl..." : "Giriş yapmalısın"}
            disabled={!user}
            className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-aion-violet"
          />
          <button 
            type="submit"
            disabled={!input.trim() || !user}
            className="w-10 h-10 rounded-full bg-aion-violet flex items-center justify-center text-white disabled:opacity-50"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default LiveChat;
