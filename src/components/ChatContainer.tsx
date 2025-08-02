import React, { useState, useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import { Message } from '@/lib/types';

interface ChatContainerProps {
    messages: Message[];
}

export default function ChatContainer({ messages }: ChatContainerProps) {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    return (
        <div className="flex-1 overflow-y-auto p-4 chat-container">
            {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                    <div className="mb-4 text-5xl">👋</div>
                    <h3 className="text-xl font-medium text-petrol-600 mb-2">Welcome to the Educational AI Chatbot</h3>
                    <p className="max-w-md">
                        Upload your learning materials or ask questions to get started.
                        I&apos;m here to help with your educational needs!
                    </p>
                </div>
            ) : (
                messages.map((message) => (
                    <ChatMessage
                        key={message.id}
                        content={message.content}
                        type={message.type}
                        timestamp={message.timestamp}
                    />
                ))
            )}
            <div ref={messagesEndRef} />
        </div>
    );
}