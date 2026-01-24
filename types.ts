
export interface AnalysisResult {
  title: string;
  summary: string;
  intent: string;
  requiredActions: ActionItem[];
  deadline: string;
  urgency: 'High' | 'Medium' | 'Low';
  consequences: string;
  contactDetails: string;
  confidenceScore: number;
}

export interface ActionItem {
  step: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum AppState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}
