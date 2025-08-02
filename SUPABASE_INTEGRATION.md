# Supabase Integration Guide

This document explains how Supabase has been integrated into your AI Agent application for document storage and querying.

## Overview

The integration provides:
- Document storage in Supabase PostgreSQL database
- Document search functionality for the AI chat
- Automatic file content storage when users upload files
- REST API endpoints for document management

## Setup Instructions

### 1. Environment Variables

You need to add your Supabase credentials to a `.env.local` file in your project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://whhmlpazstbidrjpkpok.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

**Important:** 
- Replace `your_anon_key_here` with your actual Supabase anon key
- Replace `your_service_role_key_here` with your actual Supabase service role key
- The anon key is safe for client-side use
- The service role key should be kept secret and is only used server-side

### 2. Database Setup

Run the SQL script provided in `supabase-setup.sql` in your Supabase SQL editor to:
- Create the `documents` table
- Set up indexes for fast text search
- Configure Row Level Security (RLS)
- Add sample data

### 3. Key Configuration

To get your Supabase keys:
1. Go to your Supabase project dashboard
2. Navigate to Settings > API
3. Copy the "Project URL" for `NEXT_PUBLIC_SUPABASE_URL`
4. Copy the "anon public" key for `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Copy the "service_role" key for `SUPABASE_SERVICE_ROLE_KEY`

## Features

### 1. AI Chat with Document Context

The chat API now automatically searches your documents table when a user asks a question. Relevant documents are included in the AI's context, allowing it to provide answers based on your document content.

**How it works:**
- User sends a message
- System searches documents for relevant content
- Up to 3 most relevant documents are included in the AI prompt
- AI responds with information from documents when relevant

### 2. Automatic File Storage

When users upload files through the existing file upload feature:
- File content is processed as before
- If the content is meaningful (text files, PDFs with extractable text), it's automatically saved to the documents table
- Documents can then be searched by the AI chat

### 3. Document Management API

New API endpoints for managing documents:

#### GET /api/documents
Search or list documents:
```bash
# Search documents
GET /api/documents?q=search_term&limit=10

# List all documents with pagination
GET /api/documents?page=1&limit=10
```

#### POST /api/documents
Create a new document:
```bash
POST /api/documents
Content-Type: application/json

{
  "title": "Document Title",
  "content": "Document content...",
  "metadata": {"category": "example"}
}
```

#### GET /api/documents/[id]
Get a specific document:
```bash
GET /api/documents/123e4567-e89b-12d3-a456-426614174000
```

#### PUT /api/documents/[id]
Update a document:
```bash
PUT /api/documents/123e4567-e89b-12d3-a456-426614174000
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content..."
}
```

#### DELETE /api/documents/[id]
Delete a document:
```bash
DELETE /api/documents/123e4567-e89b-12d3-a456-426614174000
```

## Architecture

### File Structure

```
src/lib/supabase/
├── client.ts          # Browser client for React components
├── server.ts          # Server client for API routes
└── database.ts        # Document service with CRUD operations
```

### Document Schema

```typescript
interface Document {
  id: string              // UUID primary key
  title: string          // Document title
  content: string        // Document content (searchable)
  metadata?: object      // Additional metadata (JSON)
  created_at: string     // Creation timestamp
  updated_at: string     // Last update timestamp
}
```

### Search Functionality

The document search uses PostgreSQL's full-text search capabilities:
- Searches both title and content fields
- Uses ILIKE for partial matching
- Returns results ordered by creation date
- Supports pagination

## Security

### Row Level Security (RLS)

The documents table has RLS enabled with a permissive policy that allows all operations. You can modify the policies in `supabase-setup.sql` to implement user-based access control if needed.

### API Key Usage

- **Anon Key**: Used for client-side operations and server-side read operations
- **Service Role Key**: Used for server-side operations that need elevated privileges (bypasses RLS)

### Best Practices

1. Never expose the service role key in client-side code
2. Use the anon key for client-side operations
3. Implement proper RLS policies for production use
4. Validate input data in API routes
5. Use TypeScript types for better type safety

## Testing

To test the integration:

1. Upload a text file through the existing file upload feature
2. Ask the AI a question related to the file content
3. The AI should reference information from the uploaded document

## Future Enhancements

Potential improvements:
- Vector embeddings for semantic search
- Document categorization
- File attachment storage in Supabase Storage
- Real-time document updates
- User-based document access control

## Troubleshooting

### Common Issues

1. **Database connection errors**: Check your environment variables
2. **RLS policy errors**: Ensure your RLS policies allow the required operations
3. **Search not working**: Verify the documents table indexes are created
4. **File upload issues**: Check the file processing logic in `file-utils.ts`

### Debugging

- Check the browser console for client-side errors
- Check the server logs for API route errors
- Use the Supabase dashboard to monitor database queries
- Enable debug logging in your Supabase client configuration