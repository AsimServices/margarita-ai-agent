import { createAdminClient } from './server'

// Type definitions for the documents table
export interface Document {
    id: string
    title: string
    content: string
    metadata?: Record<string, any>
    created_at: string
    updated_at: string
}

// Database service for querying documents
export class DocumentService {
    private supabase = createAdminClient()

    /**
     * Search documents based on user query
     * This performs a full-text search on document content and title
     */
    async searchDocuments(query: string, limit: number = 10): Promise<Document[]> {
        try {
            const { data, error } = await this.supabase
                .from('documents')
                .select('*')
                .or(`title.ilike.%${query}%,content.ilike.%${query}%`)
                .limit(limit)
                .order('created_at', { ascending: false })

            if (error) {
                console.error('Error searching documents:', error)
                throw new Error(`Failed to search documents: ${error.message}`)
            }

            return data || []
        } catch (error) {
            console.error('Database search error:', error)
            throw error
        }
    }

    /**
     * Get document by ID
     */
    async getDocumentById(id: string): Promise<Document | null> {
        try {
            const { data, error } = await this.supabase
                .from('documents')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                if (error.code === 'PGRST116') {
                    return null // Document not found
                }
                console.error('Error fetching document:', error)
                throw new Error(`Failed to fetch document: ${error.message}`)
            }

            return data
        } catch (error) {
            console.error('Database fetch error:', error)
            throw error
        }
    }

    /**
     * Get all documents (with pagination)
     */
    async getAllDocuments(
        page: number = 1,
        pageSize: number = 50
    ): Promise<{ documents: Document[]; total: number }> {
        try {
            const offset = (page - 1) * pageSize

            // Get documents with pagination
            const { data: documents, error: documentsError } = await this.supabase
                .from('documents')
                .select('*')
                .range(offset, offset + pageSize - 1)
                .order('created_at', { ascending: false })

            if (documentsError) {
                console.error('Error fetching documents:', documentsError)
                throw new Error(`Failed to fetch documents: ${documentsError.message}`)
            }

            // Get total count
            const { count, error: countError } = await this.supabase
                .from('documents')
                .select('*', { count: 'exact', head: true })

            if (countError) {
                console.error('Error counting documents:', countError)
                throw new Error(`Failed to count documents: ${countError.message}`)
            }

            return {
                documents: documents || [],
                total: count || 0
            }
        } catch (error) {
            console.error('Database fetch error:', error)
            throw error
        }
    }

    /**
     * Perform semantic search using Supabase's vector search (if enabled)
     * This requires setting up vector embeddings in your Supabase database
     */
    async semanticSearch(query: string, limit: number = 10): Promise<Document[]> {
        try {
            // This is a placeholder for semantic search
            // You would need to set up vector embeddings in Supabase for this to work
            // For now, fallback to text search
            console.log('Semantic search not yet implemented, falling back to text search')
            return await this.searchDocuments(query, limit)
        } catch (error) {
            console.error('Semantic search error:', error)
            // Fallback to regular search
            return await this.searchDocuments(query, limit)
        }
    }

    /**
     * Insert a new document
     */
    async insertDocument(document: Omit<Document, 'id' | 'created_at' | 'updated_at'>): Promise<Document> {
        try {
            const { data, error } = await this.supabase
                .from('documents')
                .insert(document)
                .select()
                .single()

            if (error) {
                console.error('Error inserting document:', error)
                throw new Error(`Failed to insert document: ${error.message}`)
            }

            return data
        } catch (error) {
            console.error('Database insert error:', error)
            throw error
        }
    }

    /**
     * Update an existing document
     */
    async updateDocument(id: string, updates: Partial<Document>): Promise<Document> {
        try {
            const { data, error } = await this.supabase
                .from('documents')
                .update(updates)
                .eq('id', id)
                .select()
                .single()

            if (error) {
                console.error('Error updating document:', error)
                throw new Error(`Failed to update document: ${error.message}`)
            }

            return data
        } catch (error) {
            console.error('Database update error:', error)
            throw error
        }
    }

    /**
     * Delete a document
     */
    async deleteDocument(id: string): Promise<void> {
        try {
            const { error } = await this.supabase
                .from('documents')
                .delete()
                .eq('id', id)

            if (error) {
                console.error('Error deleting document:', error)
                throw new Error(`Failed to delete document: ${error.message}`)
            }
        } catch (error) {
            console.error('Database delete error:', error)
            throw error
        }
    }
}

// Export a singleton instance
export const documentService = new DocumentService()