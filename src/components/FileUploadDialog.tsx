import React, { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X, Upload } from 'lucide-react';
import { Button } from './ui/button';
import FileUpload from './FileUpload';

interface FileUploadDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onFilesUploaded: (files: File[]) => void;
}

export default function FileUploadDialog({
    isOpen,
    onClose,
    onFilesUploaded
}: FileUploadDialogProps) {
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

    const handleFilesSelected = (files: File[]) => {
        setSelectedFiles(files);
    };

    const handleUploadClick = () => {
        if (selectedFiles.length > 0) {
            onFilesUploaded(selectedFiles);
            onClose();
        }
    };

    return (
        <Dialog.Root open={isOpen} onOpenChange={onClose}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-fade-in" />
                <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-lg shadow-xl p-6 animate-scale-in">
                    <Dialog.Title className="text-xl font-semibold text-petrol-600 mb-4">
                        Upload Learning Materials
                    </Dialog.Title>

                    <Dialog.Description className="text-sm text-muted-foreground mb-6">
                        Upload PDF documents or text files to help the AI better understand your questions.
                    </Dialog.Description>

                    <FileUpload onFilesSelected={handleFilesSelected} />

                    <div className="flex justify-end gap-2 mt-6">
                        <Button variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button
                            onClick={handleUploadClick}
                            disabled={selectedFiles.length === 0}
                        >
                            <Upload className="h-4 w-4 mr-2" />
                            Upload Files
                        </Button>
                    </div>

                    <Dialog.Close asChild>
                        <button
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                            aria-label="Close"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}