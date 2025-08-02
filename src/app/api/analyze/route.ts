import { NextRequest, NextResponse } from 'next/server';
import { getFileContent } from '@/lib/file-utils';
import { analyzeFile } from '@/lib/openai';

export async function POST(request: NextRequest) {
    try {
        const { fileId, question } = await request.json();

        if (!fileId) {
            return NextResponse.json(
                { error: 'File ID is required' },
                { status: 400 }
            );
        }

        if (!question) {
            return NextResponse.json(
                { error: 'Question is required' },
                { status: 400 }
            );
        }

        // Get file content
        const fileContent = getFileContent(fileId);

        if (!fileContent) {
            return NextResponse.json(
                { error: 'File not found or content unavailable' },
                { status: 404 }
            );
        }

        // Analyze the file content with the question
        const analysis = await analyzeFile(fileContent, question);

        return NextResponse.json({ analysis });
    } catch (error: any) {
        console.error('Error in file analysis API:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to analyze file' },
            { status: 500 }
        );
    }
}