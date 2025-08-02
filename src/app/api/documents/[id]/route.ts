import { NextRequest, NextResponse } from 'next/server';
import { documentService } from '@/lib/supabase/database';

// GET /api/documents/[id] - Get a specific document by ID
export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;

        const document = await documentService.getDocumentById(id);

        if (!document) {
            return NextResponse.json(
                { error: 'Document not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ document });
    } catch (error: any) {
        console.error('Error in document API (GET):', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch document' },
            { status: 500 }
        );
    }
}

// PUT /api/documents/[id] - Update a specific document
export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;
        const body = await request.json();
        const { title, content, metadata } = body;

        const updates: any = {};
        if (title !== undefined) updates.title = title;
        if (content !== undefined) updates.content = content;
        if (metadata !== undefined) updates.metadata = metadata;

        if (Object.keys(updates).length === 0) {
            return NextResponse.json(
                { error: 'At least one field to update is required' },
                { status: 400 }
            );
        }

        const document = await documentService.updateDocument(id, updates);
        return NextResponse.json({ document });
    } catch (error: any) {
        console.error('Error in document API (PUT):', error);
        return NextResponse.json(
            { error: error.message || 'Failed to update document' },
            { status: 500 }
        );
    }
}

// DELETE /api/documents/[id] - Delete a specific document
export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;

        await documentService.deleteDocument(id);
        return NextResponse.json({ message: 'Document deleted successfully' });
    } catch (error: any) {
        console.error('Error in document API (DELETE):', error);
        return NextResponse.json(
            { error: error.message || 'Failed to delete document' },
            { status: 500 }
        );
    }
}