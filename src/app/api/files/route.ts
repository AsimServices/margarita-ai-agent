import { NextRequest, NextResponse } from 'next/server';
import { getAllFiles, deleteFile } from '@/lib/file-utils';

// Get all files
export async function GET() {
    try {
        const files = getAllFiles();
        return NextResponse.json({ files });
    } catch (error: any) {
        console.error('Error getting files:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to retrieve files' },
            { status: 500 }
        );
    }
}

// Delete a file
export async function DELETE(request: NextRequest) {
    try {
        const { fileId } = await request.json();

        if (!fileId) {
            return NextResponse.json(
                { error: 'File ID is required' },
                { status: 400 }
            );
        }

        const success = deleteFile(fileId);

        if (!success) {
            return NextResponse.json(
                { error: 'File not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error('Error deleting file:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to delete file' },
            { status: 500 }
        );
    }
}