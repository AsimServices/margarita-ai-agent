import { NextRequest, NextResponse } from 'next/server';
import { documentService } from '@/lib/supabase/database';

// GET /api/documents - Search or list all documents
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const query = searchParams.get('q');
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');

        if (query) {
            // Search documents
            const documents = await documentService.searchDocuments(query, limit);
            return NextResponse.json({ documents, total: documents.length });
        } else {
            // Get all documents with pagination
            const result = await documentService.getAllDocuments(page, limit);
            return NextResponse.json(result);
        }
    } catch (error: any) {
        console.error('Error in documents API (GET):', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch documents' },
            { status: 500 }
        );
    }
}

// POST /api/documents - Create a new document
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { title, content, metadata } = body;

        if (!title || !content) {
            return NextResponse.json(
                { error: 'Title and content are required' },
                { status: 400 }
            );
        }

        const document = await documentService.insertDocument({
            title,
            content,
            metadata: metadata || {}
        });

        return NextResponse.json({ document }, { status: 201 });
    } catch (error: any) {
        console.error('Error in documents API (POST):', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create document' },
            { status: 500 }
        );
    }
}

// PUT /api/documents - Update an existing document
export async function PUT(request: NextRequest) {
    try {
        const body = await request.json();
        const { id, title, content, metadata } = body;

        if (!id) {
            return NextResponse.json(
                { error: 'Document ID is required' },
                { status: 400 }
            );
        }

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
        console.error('Error in documents API (PUT):', error);
        return NextResponse.json(
            { error: error.message || 'Failed to update document' },
            { status: 500 }
        );
    }
}

// DELETE /api/documents - Delete a document
export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json(
                { error: 'Document ID is required' },
                { status: 400 }
            );
        }

        await documentService.deleteDocument(id);
        return NextResponse.json({ message: 'Document deleted successfully' });
    } catch (error: any) {
        console.error('Error in documents API (DELETE):', error);
        return NextResponse.json(
            { error: error.message || 'Failed to delete document' },
            { status: 500 }
        );
    }
}