import React, { useState, useRef, useEffect, FormEvent } from 'react';
import { sendMessageToGemini } from '../services/geminiService';
import type { ChatMessage } from '../types';
import { GeminiIcon, UserIcon, SendIcon } from './Icons';

const GeminiChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello! I'm Felix's AI assistant. How can I help you today? Feel free to ask about his skills, experience, or projects." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);
    
    // Add an empty model message to stream into
    setMessages(prev => [...prev, { role: 'model', text: '' }]);

    try {
      const stream = await sendMessageToGemini(input);
      
      for await (const chunk of stream) {
        // The 'chunk' type is correctly inferred from the stream.
        const chunkText = chunk.text;
        setMessages(prev => {
            const lastMessage = prev[prev.length - 1];
            if (lastMessage.role === 'model') {
                const updatedMessage = { ...lastMessage, text: lastMessage.text + chunkText };
                return [...prev.slice(0, -1), updatedMessage];
            }
            return prev;
        });
      }

    } catch (err) {
      const errorMessage = "Sorry, I'm having trouble connecting right now. Please try again later.";
      setError(errorMessage);
       setMessages(prev => {
        const lastMessage = prev[prev.length - 1];
        if (lastMessage.role === 'model' && lastMessage.text === '') {
            const updatedMessage = { ...lastMessage, text: errorMessage };
            return [...prev.slice(0, -1), updatedMessage];
        }
        return [...prev, { role: 'model', text: errorMessage }];
       });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
      <h2 className="text-4xl font-bold text-white mb-12 text-center">Chat with my AI Assistant</h2>
      <div className="max-w-3xl mx-auto bg-stone-800 rounded-lg shadow-2xl shadow-stone-900/50 border border-stone-700 flex flex-col h-[600px]">
        <div ref={chatContainerRef} className="flex-1 p-6 space-y-6 overflow-y-auto">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start gap-4 ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role === 'model' && (
                <div className="w-10 h-10 rounded-full bg-emerald-500 flex-shrink-0 flex items-center justify-center">
                  <GeminiIcon className="w-6 h-6 text-white"/>
                </div>
              )}
              <div className={`p-4 rounded-lg max-w-md ${msg.role === 'user' ? 'bg-sky-600 text-white rounded-br-none' : 'bg-stone-700 text-stone-300 rounded-bl-none'}`}>
                 {msg.text || <span className="inline-block w-3 h-5 bg-stone-400 animate-pulse rounded-sm"></span>}
              </div>
               {msg.role === 'user' && (
                <div className="w-10 h-10 rounded-full bg-stone-600 flex-shrink-0 flex items-center justify-center">
                  <UserIcon className="w-6 h-6 text-white"/>
                </div>
              )}
            </div>
          ))}
          {isLoading && messages[messages.length-1].role === 'user' && (
             <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500 flex-shrink-0 flex items-center justify-center">
                  <GeminiIcon className="w-6 h-6 text-white"/>
                </div>
                 <div className="p-4 rounded-lg bg-stone-700 text-stone-300 rounded-bl-none">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce"></span>
                        <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                        <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                    </div>
                 </div>
             </div>
          )}
        </div>
        <form onSubmit={handleSubmit} className="p-4 border-t border-stone-700 bg-stone-800 rounded-b-lg flex items-center gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about my skills, projects..."
            className="flex-1 bg-stone-700 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-emerald-500 text-white p-3 rounded-lg disabled:bg-stone-600 disabled:cursor-not-allowed hover:bg-emerald-600 transition-colors"
          >
            <SendIcon className="w-6 h-6" />
          </button>
        </form>
      </div>
    </section>
  );
};

export default GeminiChat;