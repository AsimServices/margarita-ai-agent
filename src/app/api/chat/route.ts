import { NextRequest, NextResponse } from 'next/server';
import { generateChatResponse } from '@/lib/openai';
import { ChatMessage } from '@/lib/types';
import { documentService } from '@/lib/supabase/database';

export async function POST(request: NextRequest) {
    try {
        const { messages } = await request.json();

        if (!messages || !Array.isArray(messages)) {
            return NextResponse.json(
                { error: 'Invalid request. Messages array is required.' },
                { status: 400 }
            );
        }

        // Get the latest user message to search for relevant documents
        const latestMessage = messages[messages.length - 1];
        let contextFromDocuments = '';

        // Search for relevant documents if the latest message is from user
        if (latestMessage && latestMessage.type === 'user') {
            try {
                const relevantDocuments = await documentService.searchDocuments(latestMessage.content, 3);

                if (relevantDocuments.length > 0) {
                    contextFromDocuments = `\n\nRelevant information from documents:\n${relevantDocuments
                        .map((doc, index) => `${index + 1}. ${doc.title}: ${doc.content.substring(0, 500)}...`)
                        .join('\n')}`;
                }
            } catch (error) {
                console.error('Error searching documents:', error);
                // Continue without document context if there's an error
            }
        }

        // Format messages for OpenAI API
        const formattedMessages: ChatMessage[] = messages.map(msg => ({
            role: msg.type === 'user' ? 'user' : 'assistant',
            content: msg.content
        }));

        // Add a system message if not present
        if (!formattedMessages.some(msg => msg.role === 'system')) {
            formattedMessages.unshift({
                role: 'system',
                content: `You are an educational AI assistant that helps users learn and understand various topics. Remember the context of the conversation and refer back to previous messages when relevant. You have access to the last 10 messages of the conversation history.

You also have access to a database of documents that may contain relevant information to answer user questions. When relevant document information is provided, use it to enhance your responses while maintaining a conversational tone.

IMPORTANT: Format your responses using Markdown for better readability:
- Use **bold** for emphasis and important terms
- Use numbered lists (1. 2. 3.) for step-by-step instructions
- Use bullet points (-) for listing items
- Use ### for section headings when organizing content
- Use \`code\` for technical terms or German words
- Use > blockquotes for examples or important notes
- Break content into clear paragraphs with line breaks

Make your responses well-structured and easy to read.${contextFromDocuments}`
            });
        } else if (contextFromDocuments) {
            // If there's already a system message, append the document context to the latest user message
            const lastUserMessageIndex = formattedMessages.findLastIndex(msg => msg.role === 'user');
            if (lastUserMessageIndex !== -1) {
                formattedMessages[lastUserMessageIndex].content += contextFromDocuments;
            }
        }

        // Generate response from OpenAI
        const response = await generateChatResponse(formattedMessages);

        return NextResponse.json({ response });
    } catch (error: any) {
        console.error('Error in chat API:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to process request' },
            { status: 500 }
        );
    }
}