// Message types for chatbot
export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'booking' | 'application';
}

// Company information structure
export interface Department {
  id: string;
  name: string;
  description: string;
  services: string[];
  contact?: string;
}

export interface Program {
  id: string;
  name: string;
  description: string;
  duration?: string;
  level?: string;
  department: string;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  departments: Department[];
  programs: Program[];
  services: string[];
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}

// Chatbot intent types
export type ChatIntent = 
  | 'greeting'
  | 'services'
  | 'departments'
  | 'programs'
  | 'booking'
  | 'application'
  | 'contact'
  | 'about'
  | 'unknown';

export interface ChatbotResponse {
  message: string;
  intent: ChatIntent;
  suggestions?: string[];
  requiresAction?: boolean;
  actionType?: 'booking' | 'application';
}