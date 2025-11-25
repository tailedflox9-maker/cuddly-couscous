export type TutorMode = 'standard' | 'exam' | 'mentor' | 'creative';

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
  isPinned?: boolean;
}

export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  model?: 
    | 'cerebras-gpt-120b'
    | 'cerebras-qwen-235b'
    | 'cerebras-glm-4.6'
    | 'groq-llama-70b'
    | 'groq-gpt-20b'
    | 'google-gemini-2.5-pro'
    | 'google-gemini-2.5-flash'
    | 'google-gemma-27b'
    | 'mistral-large'
    | 'mistral-medium'
    | 'mistral-small';
  isEditing?: boolean;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  sourceConversationId?: string;
}

export interface APISettings {
  googleApiKey: string;
  zhipuApiKey: string;
  mistralApiKey: string;
  cerebrasApiKey: string;
  groqApiKey: string;
  selectedModel: 
    | 'cerebras-gpt-120b'
    | 'cerebras-qwen-235b'
    | 'cerebras-glm-4.6'
    | 'groq-llama-70b'
    | 'groq-gpt-20b'
    | 'google-gemini-2.5-pro'
    | 'google-gemini-2.5-flash'
    | 'google-gemma-27b'
    | 'mistral-large'
    | 'mistral-medium'
    | 'mistral-small';
  selectedTutorMode: TutorMode;
}

export interface StudySession {
  id: string;
  conversationId: string;
  questions: QuizQuestion[];
  currentQuestionIndex: number;
  score: number;
  totalQuestions: number;
  isCompleted: boolean;
  createdAt: Date;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  userAnswer?: number;
  isCorrect?: boolean;
}

// Flowchart types
export type NodeType = 'start' | 'process' | 'decision' | 'end' | 'topic' | 'concept';

export interface FlowchartNode {
  id: string;
  type: NodeType;
  label: string;
  description?: string;
  position: { x: number; y: number };
  style?: {
    backgroundColor?: string;
    borderColor?: string;
    textColor?: string;
  };
}

export interface FlowchartEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  style?: {
    strokeColor?: string;
    strokeWidth?: number;
    animated?: boolean;
  };
}

export interface Flowchart {
  id: string;
  title: string;
  description?: string;
  nodes: FlowchartNode[];
  edges: FlowchartEdge[];
  createdAt: Date;
  updatedAt: Date;
  sourceConversationId?: string;
  thumbnail?: string;
}

export interface FlowchartViewport {
  x: number;
  y: number;
  zoom: number;
}
