import React, { useState, useEffect, useRef } from 'react';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import LoadingDots from './components/LoadingDots';
import { ChatMessage as ChatMessageType } from './types/chat';
import { ApiService } from './services/api';
import './App.css';

function App() {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    // Check backend connection on component mount
    const checkConnection = async () => {
      try {
        await ApiService.checkHealth();
        setIsConnected(true);
        setError(null);
      } catch (err) {
        setIsConnected(false);
        setError('Unable to connect to backend. Please make sure the server is running.');
      }
    };

    checkConnection();
  }, []);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      content,
      role: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const conversationHistory = messages.map(msg => ({
        content: msg.content,
        role: msg.role,
        timestamp: msg.timestamp.toISOString(),
      }));

      const response = await ApiService.sendMessage({
        message: content,
        conversation_history: conversationHistory,
      });

      if (response.success) {
        const assistantMessage: ChatMessageType = {
          id: (Date.now() + 1).toString(),
          content: response.response,
          role: 'assistant',
          timestamp: new Date(response.timestamp),
        };

        setMessages(prev => [...prev, assistantMessage]);
      } else {
        setError(response.error || 'Failed to get response from assistant');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError(null);
  };

  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      {/* Header */}
      <header className="glass-effect m-4 p-6 rounded-lg">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              AI Chatbot
            </h1>
            <p className="text-gray-200">
              Powered by Gemini AI • {isConnected ? 'Connected' : 'Disconnected'}
            </p>
          </div>
          <button
            onClick={clearChat}
            className="glass-effect text-white px-4 py-2 rounded-lg bg-white-20 transition-all"
          >
            Clear Chat
          </button>
        </div>
      </header>

      {/* Error Banner */}
      {error && (
        <div className="mx-4 mb-4 p-4 bg-red-500-20 border border-red-500 border-opacity-30 rounded-lg">
          <p className="text-red-100">{error}</p>
        </div>
      )}

      {/* Chat Messages */}
      <main className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto px-4 scrollbar-hide">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-white">
                <div className="text-6xl mb-4">💬</div>
                <h2 className="text-2xl font-semibold mb-2">Welcome to AI Chatbot</h2>
                <p className="text-gray-300">Start a conversation by typing a message below</p>
              </div>
            </div>
          ) : (
            <div className="py-4">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isLoading && <LoadingDots />}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Chat Input */}
        <div className="p-4 border-t border-white border-opacity-20">
          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </main>
    </div>
  );
}

export default App;