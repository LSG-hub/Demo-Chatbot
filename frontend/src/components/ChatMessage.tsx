import React from 'react';
import { ChatMessage as ChatMessageType } from '../types/chat';

interface ChatMessageProps {
  message: ChatMessageType;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';
  
  return (
    <div className={`flex w-full mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-80 px-4 py-3 rounded-lg ${
        isUser 
          ? 'bg-gradient-user text-white ml-4' 
          : 'glass-effect text-white mr-4'
      }`}>
        <div className="break-words whitespace-pre-wrap">
          {message.content}
        </div>
        <div className={`text-xs mt-2 opacity-70 ${
          isUser ? 'text-blue-100' : 'text-gray-300'
        }`}>
          {message.timestamp.toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;