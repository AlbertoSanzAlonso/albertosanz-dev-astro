import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Message {
    id: number;
    text: string;
    sender: 'user' | 'bot';
}

const Chatbot: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: 'Hello! I am your AI assistant. How can I help you today?', sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newUserMsg: Message = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, newUserMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate AI delay
        setTimeout(() => {
            const responses = [
                "That's an interesting question! Based on my data...",
                "I can certainly help with that. Here's what I found.",
                "Could you provide more details about your request?",
                "I'm processing that information for you right now.",
                "According to my latest update, the answer is yes."
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];

            const newBotMsg: Message = { id: Date.now() + 1, text: randomResponse, sender: 'bot' };
            setMessages(prev => [...prev, newBotMsg]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 max-w-4xl mx-auto flex flex-col h-[calc(100vh-100px)]">
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-text">AI Assistant</h1>
                    <p className="text-text-secondary">Chatbot Demo</p>
                </div>
                <Link to="/projects" className="text-primary hover:underline text-sm">← Back</Link>
            </div>

            <div className="flex-1 bg-surface border border-border rounded-xl overflow-hidden flex flex-col shadow-xl">
                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] px-4 py-3 rounded-2xl ${msg.sender === 'user'
                                    ? 'bg-primary text-white rounded-br-none'
                                    : 'bg-primary/10 text-text rounded-bl-none'
                                }`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="bg-primary/10 px-4 py-3 rounded-2xl rounded-bl-none flex gap-1">
                                <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce delay-75"></span>
                                <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce delay-150"></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={handleSend} className="p-4 bg-background border-t border-border flex gap-4">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 bg-surface border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-text"
                    />
                    <button
                        type="submit"
                        className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                    >
                        Send
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Chatbot;
