import { Message, FileMetadata, ChatResponse, FileUploadResponse, FileAnalysisResponse } from './types';
import { getLastMessages } from './chat-history';

// Maximum number of messages to include in API requests
const MAX_CONTEXT_MESSAGES = 10;

// Send a message to the chat API
export async function sendMessage(messages: Message[]): Promise<string> {
    try {
        // Get the most recent messages for context (including the current ones)
        const contextMessages = messages.length > MAX_CONTEXT_MESSAGES
            ? messages.slice(-MAX_CONTEXT_MESSAGES)
            : messages;

        // Format messages for the API
        const apiMessages = contextMessages.map(msg => ({
            role: msg.type === 'user' ? 'user' : 'assistant',
            content: msg.content
        }));

        // Call the chat API
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ messages: apiMessages }),
        });

        if (!response.ok) {
            throw new Error('Failed to get response from AI');
        }

        const data: ChatResponse = await response.json();
        return data.response;
    } catch (error) {
        console.error('Error sending message:', error);
        throw error;
    }
}

// Upload files to the server
export async function uploadFiles(files: File[]): Promise<FileMetadata[]> {
    try {
        const formData = new FormData();
        files.forEach(file => {
            formData.append('files', file);
        });

        const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            throw new Error('Failed to upload files');
        }

        const data: FileUploadResponse = await response.json();
        return data.files;
    } catch (error) {
        console.error('Error uploading files:', error);
        throw error;
    }
}

// Analyze a file with a question
export async function analyzeFile(fileId: string, question: string): Promise<string> {
    try {
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ fileId, question }),
        });

        if (!response.ok) {
            throw new Error('Failed to analyze file');
        }

        const data: FileAnalysisResponse = await response.json();
        return data.analysis;
    } catch (error) {
        console.error('Error analyzing file:', error);
        throw error;
    }
}

// Get an automatic analysis of a file's content
export async function getFileAnalysis(fileId: string): Promise<string> {
    try {
        const response = await fetch('/api/file-analysis', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ fileId }),
        });

        if (!response.ok) {
            throw new Error('Failed to get file analysis');
        }

        const data: FileAnalysisResponse = await response.json();
        return data.analysis;
    } catch (error) {
        console.error('Error getting file analysis:', error);
        throw error;
    }
}

// Get all files
export async function getFiles(): Promise<FileMetadata[]> {
    try {
        const response = await fetch('/api/files');

        if (!response.ok) {
            throw new Error('Failed to get files');
        }

        const data = await response.json();
        return data.files;
    } catch (error) {
        console.error('Error getting files:', error);
        throw error;
    }
}

// Delete a file
export async function deleteFile(fileId: string): Promise<boolean> {
    try {
        const response = await fetch('/api/files', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ fileId }),
        });

        if (!response.ok) {
            throw new Error('Failed to delete file');
        }

        const data = await response.json();
        return data.success;
    } catch (error) {
        console.error('Error deleting file:', error);
        throw error;
    }
}