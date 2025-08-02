-- Supabase setup script for the documents table
-- Run this in your Supabase SQL editor to create the necessary table and policies

-- Create the documents table
CREATE TABLE IF NOT EXISTS documents (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create an index on title and content for faster text search
CREATE INDEX IF NOT EXISTS documents_title_idx ON documents USING gin(to_tsvector('english', title));
CREATE INDEX IF NOT EXISTS documents_content_idx ON documents USING gin(to_tsvector('english', content));
CREATE INDEX IF NOT EXISTS documents_created_at_idx ON documents(created_at DESC);

-- Create a combined text search index
CREATE INDEX IF NOT EXISTS documents_full_text_idx ON documents USING gin(
    to_tsvector('english', title || ' ' || content)
);

-- Enable Row Level Security (RLS)
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows all operations for now
-- You can modify this based on your authentication requirements
CREATE POLICY "Allow all operations on documents" ON documents
    FOR ALL USING (true);

-- Alternative: More restrictive policies if you're using Supabase Auth
-- Uncomment these and comment the above policy if you want user-based access control

-- CREATE POLICY "Users can view all documents" ON documents
--     FOR SELECT USING (true);

-- CREATE POLICY "Authenticated users can insert documents" ON documents
--     FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- CREATE POLICY "Users can update their own documents" ON documents
--     FOR UPDATE USING (auth.uid()::text = (metadata->>'created_by')::text);

-- CREATE POLICY "Users can delete their own documents" ON documents
--     FOR DELETE USING (auth.uid()::text = (metadata->>'created_by')::text);

-- Function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_documents_updated_at BEFORE UPDATE ON documents
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert some sample data (optional)
INSERT INTO documents (title, content, metadata) VALUES
    ('Getting Started with AI', 'Artificial Intelligence (AI) is a rapidly growing field that focuses on creating intelligent machines capable of performing tasks that typically require human intelligence...', '{"category": "technology", "tags": ["AI", "machine learning"]}'),
    ('Introduction to Web Development', 'Web development is the process of building and maintaining websites. It involves various technologies including HTML, CSS, JavaScript, and backend frameworks...', '{"category": "programming", "tags": ["web", "frontend", "backend"]}'),
    ('Database Design Principles', 'Good database design is crucial for building efficient and scalable applications. Key principles include normalization, proper indexing, and understanding relationships between data...', '{"category": "databases", "tags": ["SQL", "design", "optimization"]}')
ON CONFLICT DO NOTHING;

-- Create a view for easier full-text search (optional)
CREATE OR REPLACE VIEW documents_search AS
SELECT 
    id,
    title,
    content,
    metadata,
    created_at,
    updated_at,
    to_tsvector('english', title || ' ' || content) as search_vector
FROM documents;

-- Grant necessary permissions (adjust as needed)
-- GRANT ALL ON documents TO authenticated;
-- GRANT ALL ON documents TO service_role;