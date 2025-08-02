import React, { useState, KeyboardEvent } from 'react';
import { Send, Paperclip } from 'lucide-react';
import { Button } from './ui/button';

interface ChatInputProps {
    onSendMessage: (message: string) => void;
    onOpenFileUpload: () => void;
}

export default function ChatInput({ onSendMessage, onOpenFileUpload }: ChatInputProps) {
    const [message, setMessage] = useState('');

    const handleSendMessage = () => {
        if (message.trim()) {
            onSendMessage(message);
            setMessage('');
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className="flex items-end gap-2 bg-white p-4 border-t border-petrol-100">
            <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={onOpenFileUpload}
                className="flex-shrink-0"
            >
                <Paperclip className="h-5 w-5" />
            </Button>

            <div className="relative flex-grow">
                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type your message..."
                    className="w-full resize-none rounded-lg border border-petrol-100 bg-transparent p-3 pr-12 focus:border-petrol-500 focus:outline-none focus:ring-1 focus:ring-petrol-500 min-h-[50px] max-h-[150px]"
                    rows={1}
                />
            </div>

            <Button
                type="button"
                onClick={handleSendMessage}
                disabled={!message.trim()}
                className="flex-shrink-0"
                size="icon"
            >
                <Send className="h-5 w-5" />
            </Button>
        </div>
    );
}