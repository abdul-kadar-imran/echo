
export type Language = 'Tamil' | 'English' | 'Auto';

export interface Note {
  id: string;
  originalText?: string;
  englishText: string;
  sourceLanguage: Language;
  createdAt: string;
  updatedAt: string;
}

export interface ProcessingState {
  isRecording: boolean;
  isProcessing: boolean;
  error: string | null;
}
