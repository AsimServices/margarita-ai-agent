import { MessageType } from '@/components/ChatMessage';

// Message interface for chat
export interface Message {
    id: string;
    content: string;
    type: MessageType;
    timestamp: Date;
    fileId?: string;
}

// OpenAI API message format
export interface ChatMessage {
    role: 'system' | 'user' | 'assistant';
    content: string;
}

// File metadata interface
export interface FileMetadata {
    id: string;
    name: string;
    type: string;
    size: number;
    uploadedAt: Date;
    path?: string;
}

// API response interfaces
export interface ChatResponse {
    response: string;
}

export interface FileUploadResponse {
    files: FileMetadata[];
}

export interface FileAnalysisResponse {
    analysis: string;
}

export interface ErrorResponse {
    error: string;
}