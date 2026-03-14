import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Loader2 } from 'lucide-react';

const CANNED = {
  join: { q:['how to join','membership','apply','register','become member'], a:'To join ROUTER, scroll to the "Join Us" section on our homepage and fill out the membership form. No experience needed — beginners are welcome! 🎉' },
  workshops: { q:['workshop','learn','course','training','skill'], a:'We run regular workshops on Arduino, ROS2, PCB Design, Python Signal Processing, 5G Networks, and more. Check the Workshops section to register for upcoming sessions!' },
  competitions: { q:['competition','contest','prize','win','hackathon','robocon'], a:'ROUTER teams compete in national events like KUET Robocon, inter-university hackathons, and our own Robo-Rumble. Prize pools go up to BDT 50,000. Check the Competitions tab!' },
  projects: { q:['project','showcase','build','robot','iot','ai'], a:'Our members have built award-winning projects including autonomous robots, IoT dashboards, AI traffic systems, and software-defined radios. See them all in the Projects section!' },
  team: { q:['team','member','who','executive','leader'], a:'ROUTER has 6 specialized teams: Robotics, Embedded Systems, Telecommunications, AI/ML, Research, and Competitions. Meet the team leaders on our Team page!' },
  contact: { q:['contact','email','reach','location','where'], a:'📍 ECE Discipline, Khulna University, Khulna-9208, Bangladesh\n📧 router@ku.ac.bd\n📞 +880 1700-000001' },
  fees: { q:['fee','cost','free','pay','money'], a:'ROUTER membership is completely free! No fees, no charges. Just fill the form and show up. 🙌' },
  events: { q:['event','upcoming','calendar','when','schedule'], a:'Check our Events section for upcoming competitions, workshops, and seminars with live countdown timers. You can also switch to Calendar view to see everything in a monthly grid!' },
};

const SUGGESTIONS = ['How do I join?', 'What workshops are available?', 'Tell me about competitions', 'How to contact ROUTER?'];

function getReply(text) {
  const lower = text.toLowerCase();
  for (const [, val] of Object.entries(CANNED)) {
    if (val.q.some(kw => lower.includes(kw))) return val.a;
  }
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return 'Hello! 👋 I\'m ROUTER Bot. Ask me about joining the club, workshops, competitions, or projects!';
  }
  return 'Great question! For detailed info, visit our website sections or email us at router@ku.ac.bd. You can also ask me about joining, workshops, competitions, or events! 😊';
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from:'bot', text:'Hi there! 👋 I\'m ROUTER Bot. How can I help you today? Ask me anything about the club!', time: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(1);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }); }, [messages, typing]);
  useEffect(() => { if (open) setUnread(0); }, [open]);

  const send = async (text) => {
    if (!text.trim()) return;
    const userMsg = { from:'user', text, time: new Date() };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setTyping(true);
    await new Promise(r => setTimeout(r, 800 + Math.random() * 600));
    const botReply = { from:'bot', text: getReply(text), time: new Date() };
    setMessages(m => [...m, botReply]);
    setTyping(false);
    if (!open) setUnread(u => u + 1);
  };

  const fmt = d => d.toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' });

  return (
    <>
      {/* Floating button */}
      <button onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-blue-700 hover:bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-700/30 flex items-center justify-center transition-all hover:scale-105 active:scale-95">
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        {!open && unread > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {unread}
          </span>
        )}
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 left-6 z-50 w-80 chat-window">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col" style={{ height: '420px' }}>
            {/* Header */}
            <div className="bg-blue-700 px-4 py-3 flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center">
                <Bot size={18} className="text-white" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm">ROUTER Bot</div>
                <div className="flex items-center gap-1 text-blue-200 text-xs">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" /> Online
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'items-start gap-2'}`}>
                  {m.from === 'bot' && (
                    <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bot size={12} className="text-blue-600 dark:text-blue-400" />
                    </div>
                  )}
                  <div className={`max-w-[80%] rounded-xl px-3 py-2 ${
                    m.from === 'user'
                      ? 'bg-blue-700 text-white rounded-br-sm'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-sm'
                  }`}>
                    <p className="text-xs leading-relaxed whitespace-pre-line">{m.text}</p>
                    <p className={`text-[10px] mt-0.5 ${m.from === 'user' ? 'text-blue-200' : 'text-gray-400'}`}>{fmt(m.time)}</p>
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center">
                    <Bot size={12} className="text-blue-600" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-xl rounded-bl-sm px-3 py-2">
                    <Loader2 size={14} className="animate-spin text-gray-400" />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Suggestions */}
            <div className="px-3 pb-2 flex gap-1.5 flex-wrap">
              {SUGGESTIONS.map(s => (
                <button key={s} onClick={() => send(s)}
                  className="text-xs px-2.5 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-full border border-blue-100 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors">
                  {s}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-3 pb-3">
              <div className="flex gap-2 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 px-3 py-2">
                <input value={input} onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send(input)}
                  placeholder="Ask me anything..." className="flex-1 bg-transparent text-sm text-gray-800 dark:text-gray-200 outline-none placeholder-gray-400" />
                <button onClick={() => send(input)} disabled={!input.trim()}
                  className="text-blue-600 hover:text-blue-700 disabled:opacity-30 transition-colors">
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
