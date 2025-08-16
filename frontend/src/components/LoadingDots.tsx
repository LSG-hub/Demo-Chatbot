import React from 'react';

const LoadingDots: React.FC = () => {
  return (
    <div className="flex justify-start mb-4">
      <div className="glass-effect text-white max-w-80 px-4 py-3 rounded-lg mr-4">
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-white rounded-full animate-bounce-delay-0"></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce-delay-150"></div>
            <div className="w-2 h-2 bg-white rounded-full animate-bounce-delay-300"></div>
          </div>
          <span className="ml-2 text-sm opacity-70">Assistant is typing...</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingDots;