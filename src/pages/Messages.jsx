import { useState, useRef, useEffect } from 'react';
import { FiSend, FiSmile, FiImage, FiSearch, FiArrowLeft, FiMoreVertical } from 'react-icons/fi';
import { Avatar } from '../components/ui/Primitives';
import { conversations as initialConversations, messages as initialMessages } from '../data/messages';
import EmptyState from '../components/ui/EmptyState';
import { FiMessageSquare } from 'react-icons/fi';

export default function Messages() {
  const [conversations] = useState(initialConversations);
  const [activeId, setActiveId] = useState(initialConversations[0]?.id);
  const [allMessages, setAllMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [showMobileChat, setShowMobileChat] = useState(false);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  const active = conversations.find((c) => c.id === activeId);
  const chatMessages = allMessages[activeId] || [];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [chatMessages, activeId]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg = { id: 'm' + Date.now(), from: 'me', text: input, time: 'Now', read: false };
    setAllMessages((prev) => ({ ...prev, [activeId]: [...(prev[activeId] || []), newMsg] }));
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const reply = { id: 'm' + (Date.now() + 1), from: active.userId, text: 'Sounds great! 👍', time: 'Now', read: true };
      setAllMessages((prev) => ({ ...prev, [activeId]: [...(prev[activeId] || []), reply] }));
    }, 1800);
  };

  return (
    <div className="card flex h-[calc(100vh-160px)] overflow-hidden">
      {/* Conversation List */}
      <div className={`w-full sm:w-80 border-r flex flex-col ${showMobileChat ? 'hidden sm:flex' : 'flex'}`} style={{ borderColor: 'var(--border)' }}>
        <div className="p-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <h2 className="font-bold text-lg mb-3">Messages</h2>
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2" size={14} style={{ color: 'var(--text-tertiary)' }} />
            <input className="input-field pl-9 text-sm" placeholder="Search conversations..." />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => { setActiveId(c.id); setShowMobileChat(true); }}
              className="w-full flex items-center gap-3 p-4 text-left transition-colors hover:bg-[var(--bg-tertiary)]"
              style={{ background: activeId === c.id ? 'var(--brand-light)' : 'transparent' }}
            >
              <Avatar src={c.avatar} name={c.name} size="md" online={c.online} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-sm truncate">{c.name}</p>
                  <span className="text-xs shrink-0" style={{ color: 'var(--text-tertiary)' }}>{c.time}</span>
                </div>
                <p className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>{c.lastMessage}</p>
              </div>
              {c.unread > 0 && (
                <span className="w-5 h-5 rounded-full bg-brand-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  {c.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      {active ? (
        <div className={`flex-1 flex flex-col ${showMobileChat ? 'flex' : 'hidden sm:flex'}`}>
          <div className="flex items-center gap-3 p-4 border-b" style={{ borderColor: 'var(--border)' }}>
            <button className="sm:hidden" onClick={() => setShowMobileChat(false)}>
              <FiArrowLeft size={18} />
            </button>
            <Avatar src={active.avatar} name={active.name} size="sm" online={active.online} />
            <div className="flex-1">
              <p className="font-semibold text-sm">{active.name}</p>
              <p className="text-xs" style={{ color: active.online ? '#22c55e' : 'var(--text-tertiary)' }}>
                {active.online ? 'Online' : 'Offline'}
              </p>
            </div>
            <button className="p-2 rounded-lg hover:bg-[var(--bg-tertiary)]"><FiMoreVertical size={16} /></button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-3" style={{ background: 'var(--bg-secondary)' }}>
            {chatMessages.map((m) => (
              <div key={m.id} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className="max-w-[75%] px-4 py-2.5 rounded-2xl text-sm"
                  style={{
                    background: m.from === 'me' ? 'var(--brand)' : 'var(--bg-card)',
                    color: m.from === 'me' ? 'white' : 'var(--text-primary)',
                    borderBottomRightRadius: m.from === 'me' ? 4 : 16,
                    borderBottomLeftRadius: m.from === 'me' ? 16 : 4,
                  }}
                >
                  <p>{m.text}</p>
                  <p className="text-[10px] mt-1 opacity-70">{m.time}</p>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="px-4 py-3 rounded-2xl card flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ background: 'var(--text-tertiary)', animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t flex items-center gap-2" style={{ borderColor: 'var(--border)' }}>
            <button className="p-2.5 rounded-lg hover:bg-[var(--bg-tertiary)]" style={{ color: 'var(--text-secondary)' }}>
              <FiImage size={18} />
            </button>
            <button className="p-2.5 rounded-lg hover:bg-[var(--bg-tertiary)]" style={{ color: 'var(--text-secondary)' }}>
              <FiSmile size={18} />
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
              placeholder="Type a message..."
              className="input-field flex-1"
            />
            <button onClick={handleSend} className="btn-primary !px-3.5 !py-2.5">
              <FiSend size={16} />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 hidden sm:flex">
          <EmptyState icon={FiMessageSquare} title="No conversation selected" description="Choose a conversation to start chatting." />
        </div>
      )}
    </div>
  );
}
