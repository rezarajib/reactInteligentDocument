import { useState, useRef, useEffect } from 'react';
import { SendHorizontal, Bot, User } from 'lucide-react';

export default function ChatWindow({ messages = [], setMessages }) { // ডিফল্ট ভ্যালু [] দেওয়া হয়েছে
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', message: input };
    setMessages((prev) => [...prev, userMsg]);
    
    const currentInput = input;
    setInput('');

    setTimeout(() => {
      const aiMsg = { 
        id: Date.now() + 1, 
        sender: 'ai', 
        message: `You asked about "${currentInput}". I am processing the document.` 
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full bg-base-100">
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* এখানে ?.map ব্যবহার করা হয়েছে যাতে এরর না আসে */}
        {messages?.map((chat) => (
          <div key={chat.id} className={`chat ${chat.sender === 'user' ? 'chat-end' : 'chat-start'}`}>
            <div className="chat-image avatar">
              <div className="w-10 rounded-full bg-neutral text-neutral-content flex items-center justify-center border">
                {chat.sender === 'user' ? <User size={18}/> : <Bot size={18}/>}
              </div>
            </div>
            <div className={`chat-bubble shadow-md ${chat.sender === 'user' ? 'chat-bubble-primary' : 'chat-bubble-base-200 text-base-content border border-base-300'}`}>
              {chat.message}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} /> 
      </div>
      
      <div className="p-4 bg-base-100 border-t">
        <div className="max-w-4xl mx-auto join w-full shadow-lg border border-primary/20 rounded-2xl overflow-hidden">
          <input 
            className="input input-bordered join-item flex-1 focus:outline-none" 
            placeholder="Type your message..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <button className="btn btn-primary join-item px-8" onClick={handleSendMessage}>
            <SendHorizontal size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}