import OpenAI from 'openai';
import { OPENAI_API_KEY, OPENAI_MODEL } from './openai-config';
import { ChatMessage } from './types';

// Initialize the OpenAI client
const openai = new OpenAI({
    apiKey: OPENAI_API_KEY,
});

export async function generateChatResponse(messages: ChatMessage[]): Promise<string> {
    try {
        const response = await openai.chat.completions.create({
            model: OPENAI_MODEL,
            messages: messages,
            temperature: 0.7,
        });

        return response.choices[0].message.content || "Sorry, I couldn't generate a response.";
    } catch (error) {
        console.error('Error generating chat response:', error);

        // Check if it's a token limit error
        const errorStr = String(error);
        if (errorStr.includes('429') || errorStr.includes('too large')) {
            return "The file is too large to analyze completely. Here's a general response: This appears to be a document that may contain educational content. To get more specific information, please ask about particular sections or upload a smaller document.";
        }

        throw new Error('Failed to generate response from OpenAI');
    }
}

export async function analyzeFile(fileContent: string, question: string): Promise<string> {
    try {
        const messages: ChatMessage[] = [
            {
                role: 'system',
                content: 'You are an educational AI assistant that helps analyze documents and answer questions about them.'
            },
            {
                role: 'user',
                content: `Here is the content of a document:\n\n${fileContent}\n\nQuestion: ${question}`
            }
        ];

        return await generateChatResponse(messages);
    } catch (error) {
        console.error('Error analyzing file:', error);
        throw new Error('Failed to analyze file');
    }
}

export async function analyzeFileContent(fileContent: string): Promise<string> {
    try {
        // Limit content size to prevent token limit errors
        let truncatedContent = fileContent;
        if (fileContent.length > 15000) {
            truncatedContent = fileContent.substring(0, 15000) + "... [Content truncated due to size]";
        }

        const messages: ChatMessage[] = [
            {
                role: 'system',
                content: 'You are an educational AI assistant that helps analyze documents. Provide a concise summary of the document content, key topics, and main points. Focus on the educational value of the content. If the content appears to be truncated, mention that you are analyzing only part of the document.'
            },
            {
                role: 'user',
                content: `Here is the content of a document. Please analyze it and provide a brief summary of what it contains:\n\n${truncatedContent}`
            }
        ];

        return await generateChatResponse(messages);
    } catch (error) {
        console.error('Error analyzing file content:', error);
        throw new Error('Failed to analyze file content');
    }
}