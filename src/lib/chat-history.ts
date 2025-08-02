import { Message, FileMetadata } from './types';

// Maximum number of messages to keep in history
const MAX_HISTORY_LENGTH = 10;

// Key for storing chat history in localStorage
const CHAT_HISTORY_KEY = 'chat_history';
const FILES_HISTORY_KEY = 'files_history';

// Check if we're in a browser environment
const isBrowser = typeof window !== 'undefined';

/**
 * Save messages to local storage
 */
export function saveMessages(messages: Message[]): void {
    if (!isBrowser) return;

    try {
        // Only keep the most recent MAX_HISTORY_LENGTH messages
        const messagesToSave = messages.slice(-MAX_HISTORY_LENGTH);

        // Convert Date objects to strings for storage
        const serializedMessages = messagesToSave.map(msg => ({
            ...msg,
            timestamp: msg.timestamp.toISOString()
        }));

        localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(serializedMessages));
    } catch (error) {
        console.error('Error saving chat history:', error);
    }
}

/**
 * Load messages from local storage
 */
export function loadMessages(): Message[] {
    if (!isBrowser) return [];

    try {
        const savedMessages = localStorage.getItem(CHAT_HISTORY_KEY);

        if (!savedMessages) {
            return [];
        }

        // Parse the saved messages and convert timestamp strings back to Date objects
        const parsedMessages = JSON.parse(savedMessages);
        return parsedMessages.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
        }));
    } catch (error) {
        console.error('Error loading chat history:', error);
        return [];
    }
}

/**
 * Clear all saved messages from local storage
 */
export function clearMessages(): void {
    if (!isBrowser) return;

    try {
        localStorage.removeItem(CHAT_HISTORY_KEY);
    } catch (error) {
        console.error('Error clearing chat history:', error);
    }
}

/**
 * Get the last N messages from history
 */
export function getLastMessages(count: number = MAX_HISTORY_LENGTH): Message[] {
    if (!isBrowser) return [];

    const messages = loadMessages();
    return messages.slice(-count);
}

/**
 * Save file metadata to local storage
 */
export function saveFiles(files: FileMetadata[]): void {
    if (!isBrowser) return;

    try {
        // Convert Date objects to strings for storage
        const serializedFiles = files.map(file => {
            // Make sure uploadedAt is a Date object, or create a new one
            const uploadedAt = file.uploadedAt instanceof Date ?
                file.uploadedAt.toISOString() :
                new Date().toISOString();

            return {
                ...file,
                uploadedAt
            };
        });

        localStorage.setItem(FILES_HISTORY_KEY, JSON.stringify(serializedFiles));
    } catch (error) {
        console.error('Error saving file history:', error);
    }
}

/**
 * Load file metadata from local storage
 */
export function loadFiles(): FileMetadata[] {
    if (!isBrowser) return [];

    try {
        const savedFiles = localStorage.getItem(FILES_HISTORY_KEY);

        if (!savedFiles) {
            return [];
        }

        // Parse the saved files and convert timestamp strings back to Date objects
        const parsedFiles = JSON.parse(savedFiles);
        return parsedFiles.map((file: any) => ({
            ...file,
            uploadedAt: new Date(file.uploadedAt)
        }));
    } catch (error) {
        console.error('Error loading file history:', error);
        return [];
    }
}

/**
 * Clear all saved files from local storage
 */
export function clearFiles(): void {
    if (!isBrowser) return;

    try {
        localStorage.removeItem(FILES_HISTORY_KEY);
    } catch (error) {
        console.error('Error clearing file history:', error);
    }
}