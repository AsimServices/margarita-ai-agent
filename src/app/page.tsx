"use client";

import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Header from '@/components/Header';
import ChatContainer from '@/components/ChatContainer';
import ChatInput from '@/components/ChatInput';
import FileUploadDialog from '@/components/FileUploadDialog';
import { MessageType } from '@/components/ChatMessage';
import { Message, FileMetadata } from '@/lib/types';
import { loadMessages, saveMessages, loadFiles, saveFiles } from '@/lib/chat-history';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isFileUploadOpen, setIsFileUploadOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<FileMetadata[]>([]);

  // Load chat history and files on component mount
  useEffect(() => {
    const savedMessages = loadMessages();
    if (savedMessages.length > 0) {
      setMessages(savedMessages);
    }

    const savedFiles = loadFiles();
    if (savedFiles.length > 0) {
      setUploadedFiles(savedFiles);
    }
  }, []);

  // Save messages to local storage whenever they change
  useEffect(() => {
    if (messages.length > 0) {
      saveMessages(messages);
    }
  }, [messages]);

  // Save files to local storage whenever they change
  useEffect(() => {
    if (uploadedFiles.length > 0) {
      saveFiles(uploadedFiles);
    }
  }, [uploadedFiles]);

  const handleSendMessage = async (content: string) => {
    const newMessage: Message = {
      id: uuidv4(),
      content,
      type: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, newMessage]);
    setIsLoading(true);

    try {
      // Use the API service to send the message
      const response = await import('@/lib/api-service')
        .then(module => module.sendMessage(messages.concat(newMessage)));

      const botResponse: Message = {
        id: uuidv4(),
        content: response,
        type: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error('Error sending message:', error);

      const errorMessage: Message = {
        id: uuidv4(),
        content: "Sorry, I encountered an error processing your request. Please try again.",
        type: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilesUploaded = async (files: File[]) => {
    if (files.length > 0) {
      setIsLoading(true);
      const fileNames = files.map(file => file.name).join(', ');

      const newMessage: Message = {
        id: uuidv4(),
        content: `Uploaded files: ${fileNames}`,
        type: 'user',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, newMessage]);

      try {
        // Use the API service to upload files
        const uploadedFileData = await import('@/lib/api-service')
          .then(module => module.uploadFiles(files));

        setUploadedFiles(prev => [...prev, ...uploadedFileData]);

        // For each uploaded file, get an analysis
        for (const file of uploadedFileData) {
          try {
            // Show loading message
            const loadingMessage: Message = {
              id: uuidv4(),
              content: `Analyzing file: ${file.name}...`,
              type: 'bot',
              timestamp: new Date(),
              fileId: file.id,
            };

            setMessages(prev => [...prev, loadingMessage]);

            // Get file analysis
            let analysis;
            try {
              analysis = await import('@/lib/api-service')
                .then(module => module.getFileAnalysis(file.id));
            } catch (analysisError) {
              console.error(`Error analyzing file ${file.name}:`, analysisError);
              analysis = `I couldn't fully analyze this file due to its size or format. If you have specific questions about the content, please ask and I'll try to help.`;
            }

            // Replace loading message with analysis
            const analysisMessage: Message = {
              id: uuidv4(),
              content: analysis,
              type: 'bot',
              timestamp: new Date(),
              fileId: file.id,
            };

            setMessages(prev => {
              // Remove the loading message and add the analysis
              const filtered = prev.filter(msg => msg.id !== loadingMessage.id);
              return [...filtered, analysisMessage];
            });
          } catch (error) {
            console.error(`Error analyzing file ${file.name}:`, error);

            // Add error message to chat
            const errorMessage: Message = {
              id: uuidv4(),
              content: `I had trouble analyzing ${file.name}. You can still ask me questions about it, and I'll do my best to help.`,
              type: 'bot',
              timestamp: new Date(),
              fileId: file.id,
            };

            setMessages(prev => [...prev, errorMessage]);
          }
        }

        // Add final message after all analyses
        const botResponse: Message = {
          id: uuidv4(),
          content: `I've analyzed your files (${fileNames}). What would you like to know about them?`,
          type: 'bot',
          timestamp: new Date(),
        };

        setMessages(prev => [...prev, botResponse]);
      } catch (error) {
        console.error('Error uploading files:', error);

        const errorMessage: Message = {
          id: uuidv4(),
          content: "Sorry, I encountered an error uploading your files. Please try again.",
          type: 'bot',
          timestamp: new Date(),
        };

        setMessages(prev => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Function to handle file analysis
  const handleAnalyzeFile = async (fileId: string, question: string) => {
    setIsLoading(true);

    const userMessage: Message = {
      id: uuidv4(),
      content: question,
      type: 'user',
      timestamp: new Date(),
      fileId,
    };

    setMessages(prev => [...prev, userMessage]);

    try {
      // Use the API service to analyze the file
      const analysis = await import('@/lib/api-service')
        .then(module => module.analyzeFile(fileId, question));

      const botResponse: Message = {
        id: uuidv4(),
        content: analysis,
        type: 'bot',
        timestamp: new Date(),
        fileId,
      };

      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error('Error analyzing file:', error);

      const errorMessage: Message = {
        id: uuidv4(),
        content: "Sorry, I encountered an error analyzing your file. Please try again.",
        type: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to clear chat history and files
  const handleClearChat = () => {
    import('@/lib/chat-history').then(module => {
      module.clearMessages();
      module.clearFiles();
      setMessages([]);
      setUploadedFiles([]);
    });
  };

  return (
    <div className="flex flex-col h-screen bg-muted">
      <Header />

      <main className="flex-1 flex flex-col overflow-hidden container-custom py-4">
        <div className="flex justify-end mb-2">
          <button
            onClick={handleClearChat}
            className="text-sm text-petrol-600 hover:text-petrol-800 flex items-center"
          >
            Clear Chat History
          </button>
        </div>
        <div className="flex-1 flex flex-col bg-white rounded-lg shadow-xl overflow-hidden">
          <ChatContainer messages={messages} />
          <ChatInput
            onSendMessage={handleSendMessage}
            onOpenFileUpload={() => setIsFileUploadOpen(true)}
          />
          {isLoading && (
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
              <div className="bg-white p-4 rounded-md shadow-lg">
                <p>Processing your request...</p>
              </div>
            </div>
          )}
        </div>
      </main>

      <FileUploadDialog
        isOpen={isFileUploadOpen}
        onClose={() => setIsFileUploadOpen(false)}
        onFilesUploaded={handleFilesUploaded}
      />
    </div>
  );
}