import { NextRequest, NextResponse } from 'next/server';
import { processFile } from '@/lib/file-utils';

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const files = formData.getAll('files') as File[];

        if (!files || files.length === 0) {
            return NextResponse.json(
                { error: 'No files provided' },
                { status: 400 }
            );
        }

        // Process each file
        const processedFiles = await Promise.all(
            files.map(async (file) => {
                console.log(`Processing file: ${file.name}, type: ${file.type}, size: ${file.size}`);
                const result = await processFile(file);
                console.log(`File processed with ID: ${result.id}`);
                return result;
            })
        );

        return NextResponse.json({ files: processedFiles });
    } catch (error: any) {
        console.error('Error in file upload API:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to process file upload' },
            { status: 500 }
        );
    }
}

// Set the maximum file size to 10MB
export const config = {
    api: {
        bodyParser: false,
        responseLimit: '10mb',
    },
};