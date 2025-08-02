import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/utils';

export type MessageType = 'user' | 'bot';

interface ChatMessageProps {
    content: string;
    type: MessageType;
    timestamp?: Date;
}

export default function ChatMessage({ content, type, timestamp = new Date() }: ChatMessageProps) {
    const isUser = type === 'user';

    return (
        <div className={cn(
            "message",
            isUser ? "user-message" : "bot-message"
        )}>
            <div className="flex flex-col">
                <div className="mb-1">
                    {isUser ? (
                        <div className="whitespace-pre-wrap">{content}</div>
                    ) : (
                        <div className="prose prose-sm max-w-none">
                            <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                components={{
                                    // Style headings
                                    h1: ({ children }) => <h1 className="text-lg font-bold mb-2 text-petrol-700">{children}</h1>,
                                    h2: ({ children }) => <h2 className="text-base font-semibold mb-2 text-petrol-600">{children}</h2>,
                                    h3: ({ children }) => <h3 className="text-sm font-medium mb-1 text-petrol-600">{children}</h3>,

                                    // Style paragraphs
                                    p: ({ children }) => <p className="mb-2 leading-relaxed">{children}</p>,

                                    // Style lists
                                    ul: ({ children }) => <ul className="list-disc list-inside mb-2 space-y-1">{children}</ul>,
                                    ol: ({ children }) => <ol className="list-decimal list-inside mb-2 space-y-1">{children}</ol>,
                                    li: ({ children }) => <li className="ml-2">{children}</li>,

                                    // Style code
                                    code: ({ children }) => <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">{children}</code>,
                                    pre: ({ children }) => <pre className="bg-gray-100 p-3 rounded-lg overflow-x-auto mb-2">{children}</pre>,

                                    // Style blockquotes
                                    blockquote: ({ children }) => <blockquote className="border-l-4 border-petrol-300 pl-4 italic text-gray-700 mb-2">{children}</blockquote>,

                                    // Style strong/bold text
                                    strong: ({ children }) => <strong className="font-semibold text-petrol-700">{children}</strong>,

                                    // Style em/italic text
                                    em: ({ children }) => <em className="italic">{children}</em>,
                                }}
                            >
                                {content}
                            </ReactMarkdown>
                        </div>
                    )}
                </div>
                <div className={cn(
                    "text-xs opacity-70 self-end",
                    isUser ? "text-white/70" : "text-gray-500"
                )}>
                    {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
            </div>
        </div>
    );
}