import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { MessageCircle, X, Send, Sparkles, Loader2, Key } from 'lucide-react';

const AIAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [apiKey, setApiKey] = useState('');
    const [isKeySet, setIsKeySet] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'model', text: 'Hello! I am the Cepheus AI Assistant. Ask me anything about our software, RPA, or AI services.' }
    ]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSetKey = () => {
        if (apiKey.trim().length > 0) {
            setIsKeySet(true);
        }
    };

    const generateResponse = async (prompt) => {
        setIsLoading(true);
        try {
            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

            const systemContext = `
        You are the AI Assistant for Cepheus, a cutting-edge technology company.
        
        Company Services:
        1. Software Services: Custom software development, scalable, secure, high-performance apps.
        2. RPA Solutions: Robot Process Automation to streamline workflows, increase efficiency, and reduce errors.
        3. AI Integration: Artificial Intelligence for insights, trend prediction, and decision-making.
        
        Tone: Professional, futuristic, helpful, and concise.
        Goal: Showcase the company's technical prowess while answering visitor questions.
        
        If asked about something unrelated to the company or tech, politely steer the conversation back to Cepheus services.
      `;

            const result = await model.generateContent([systemContext, prompt]);
            const response = await result.response;
            const text = response.text();

            setMessages(prev => [...prev, { role: 'model', text: text }]);
        } catch (error) {
            console.error("Error generating response:", error);
            setMessages(prev => [...prev, { role: 'model', text: "I apologize, but I encountered an error connecting to the neural network. Please check your API key or try again later." }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSend = async () => {
        if (!inputText.trim()) return;

        const userMessage = inputText;
        setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
        setInputText('');

        await generateResponse(userMessage);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 1000,
            fontFamily: 'var(--font-main)'
        }}>
            {/* Chat Window */}
            {isOpen && (
                <div className="glass-panel" style={{
                    width: '350px',
                    height: '500px',
                    marginBottom: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                    animation: 'fadeInUp 0.3s ease'
                }}>
                    {/* Header */}
                    <div style={{
                        padding: '1rem',
                        background: 'rgba(255,255,255,0.05)',
                        borderBottom: '1px solid var(--glass-border)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Sparkles size={18} color="var(--accent-cyan)" />
                            <span style={{ fontWeight: '600', color: '#fff' }}>Cepheus AI</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} style={{ color: 'var(--text-secondary)' }}>
                            <X size={20} />
                        </button>
                    </div>

                    {/* Content */}
                    <div style={{
                        flex: 1,
                        padding: '1rem',
                        overflowY: 'auto',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem'
                    }}>
                        {!isKeySet ? (
                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1rem',
                                justifyContent: 'center',
                                height: '100%',
                                textAlign: 'center',
                                color: 'var(--text-secondary)'
                            }}>
                                <Key size={40} style={{ margin: '0 auto', color: 'var(--accent-purple)' }} />
                                <p>Please enter your Google Gemini API Key to activate the assistant.</p>
                                <input
                                    type="password"
                                    placeholder="Paste API Key here"
                                    value={apiKey}
                                    onChange={(e) => setApiKey(e.target.value)}
                                    style={{
                                        background: 'rgba(0,0,0,0.3)',
                                        border: '1px solid var(--glass-border)',
                                        padding: '0.8rem',
                                        borderRadius: '0.5rem',
                                        color: '#fff',
                                        outline: 'none'
                                    }}
                                />
                                <button
                                    className="btn-primary"
                                    onClick={handleSetKey}
                                    style={{ width: '100%', padding: '0.6rem' }}
                                >
                                    Activate
                                </button>
                                <p style={{ fontSize: '0.8rem' }}>
                                    Get a key from <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-cyan)', textDecoration: 'underline' }}>Google AI Studio</a>
                                </p>
                            </div>
                        ) : (
                            <>
                                {messages.map((msg, idx) => (
                                    <div key={idx} style={{
                                        alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                        maxWidth: '85%',
                                        background: msg.role === 'user' ? 'var(--accent-gradient)' : 'rgba(255,255,255,0.1)',
                                        color: '#fff',
                                        padding: '0.8rem 1rem',
                                        borderRadius: msg.role === 'user' ? '1rem 1rem 0 1rem' : '1rem 1rem 1rem 0',
                                        fontSize: '0.9rem',
                                        lineHeight: '1.4'
                                    }}>
                                        {msg.text}
                                    </div>
                                ))}
                                {isLoading && (
                                    <div style={{ alignSelf: 'flex-start', padding: '0.5rem' }}>
                                        <Loader2 className="spin" size={20} color="var(--accent-cyan)" />
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </>
                        )}
                    </div>

                    {/* Input Area */}
                    {isKeySet && (
                        <div style={{
                            padding: '1rem',
                            borderTop: '1px solid var(--glass-border)',
                            display: 'flex',
                            gap: '0.5rem'
                        }}>
                            <input
                                type="text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Ask about our services..."
                                style={{
                                    flex: 1,
                                    background: 'rgba(0,0,0,0.3)',
                                    border: 'none',
                                    padding: '0.8rem',
                                    borderRadius: '0.5rem',
                                    color: '#fff',
                                    outline: 'none'
                                }}
                            />
                            <button
                                onClick={handleSend}
                                disabled={isLoading || !inputText.trim()}
                                style={{
                                    background: 'var(--accent-cyan)',
                                    color: '#000',
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '0.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    opacity: (isLoading || !inputText.trim()) ? 0.5 : 1
                                }}
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="btn-primary"
                style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 20px rgba(0, 243, 255, 0.3)'
                }}
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
            </button>

            <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};

export default AIAssistant;
