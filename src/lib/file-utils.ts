// File handling utilities
import { promises as fs } from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

import { FileMetadata } from './types';
import { documentService } from './supabase/database';

// In-memory storage for file metadata and content
// In a production app, you would use a database
const fileStorage = new Map<string, FileMetadata>();
const fileContentStorage = new Map<string, string>();

// Process and store a file
export async function processFile(file: File): Promise<FileMetadata> {
    try {
        // Generate a unique ID for the file
        const fileId = uuidv4();

        // Read the file content as text or base64 depending on the file type
        let content = '';

        try {
            if (file.type.startsWith('text/')) {
                // For text files, read as text
                content = await file.text();
                console.log(`Text file content length: ${content.length}`);
            } else if (file.type === 'application/pdf') {
                // For PDFs, we can only read as text but note it's a PDF
                content = await file.text();
                console.log(`PDF file content length: ${content.length}`);
                if (!content || content.length < 10) {
                    content = '[PDF file - Content extraction limited. Please ask specific questions about the PDF.]';
                }
            } else {
                // For any other file type
                content = `[${file.type} file - Content not available for analysis]`;
            }
        } catch (error) {
            console.error('Error reading file content:', error);
            content = `[Error reading file content: ${file.name}]`;
        }

        // Create file metadata
        const metadata: FileMetadata = {
            id: fileId,
            name: file.name,
            type: file.type,
            size: file.size,
            uploadedAt: new Date(),
        };

        // Store metadata and content separately (in-memory for backward compatibility)
        fileStorage.set(fileId, metadata);
        fileContentStorage.set(fileId, content);
        console.log(`Stored file ${fileId} with content length: ${content.length}`);

        // Also save to Supabase documents table if content is meaningful
        if (content && content.length > 50 && !content.startsWith('[') && !content.includes('Content not available')) {
            try {
                await documentService.insertDocument({
                    title: file.name,
                    content: content,
                    metadata: {
                        fileId: fileId,
                        fileType: file.type,
                        fileSize: file.size,
                        uploadedAt: metadata.uploadedAt.toISOString()
                    }
                });
                console.log(`Saved file content to documents table: ${file.name}`);
            } catch (error) {
                console.error('Failed to save file to documents table:', error);
                // Continue without failing the upload
            }
        }

        // Return the metadata (without the content for API responses)
        return metadata;
    } catch (error) {
        console.error('Error processing file:', error);
        throw new Error('Failed to process file');
    }
}

// Get file metadata by ID
export function getFileMetadata(fileId: string): FileMetadata | undefined {
    return fileStorage.get(fileId);
}

// Get file content by ID
export function getFileContent(fileId: string): string | undefined {
    return fileContentStorage.get(fileId);
}

// Get all stored files
export function getAllFiles(): FileMetadata[] {
    return Array.from(fileStorage.values());
}

// Delete a file by ID
export function deleteFile(fileId: string): boolean {
    const deleted = fileStorage.delete(fileId);
    fileContentStorage.delete(fileId);
    return deleted;
}