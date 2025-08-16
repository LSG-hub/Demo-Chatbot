export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

export interface ChatRequest {
  message: string;
  conversation_history: Array<{
    content: string;
    role: string;
    timestamp?: string;
  }>;
}

export interface ChatResponse {
  response: string;
  timestamp: string;
  success: boolean;
  error?: string;
}