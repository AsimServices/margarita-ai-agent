import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, X } from 'lucide-react';
import { Button } from './ui/button';

interface FileUploadProps {
    onFilesSelected: (files: File[]) => void;
}

export default function FileUpload({ onFilesSelected }: FileUploadProps) {
    const [files, setFiles] = useState<File[]>([]);
    const [isUploading, setIsUploading] = useState(false);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const newFiles = [...files, ...acceptedFiles];
        setFiles(newFiles);
        onFilesSelected(newFiles);
    }, [files, onFilesSelected]);

    const removeFile = (index: number) => {
        const updatedFiles = files.filter((_, i) => i !== index);
        setFiles(updatedFiles);
        onFilesSelected(updatedFiles);
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/pdf': ['.pdf'],
            'text/plain': ['.txt'],
        }
    });

    const getFileIcon = (file: File) => {
        if (file.type.includes('image')) return '🖼️';
        if (file.type.includes('pdf')) return '📄';
        return '📝';
    };

    return (
        <div className="w-full space-y-4">
            <div
                {...getRootProps()}
                className={`file-upload-area cursor-pointer ${isDragActive ? 'active' : ''}`}
            >
                <input {...getInputProps()} />
                <div className="flex flex-col items-center gap-2">
                    <Upload className="h-10 w-10 text-petrol-500" />
                    <p className="text-petrol-600 font-medium">
                        {isDragActive
                            ? "Drop your files here..."
                            : "Drag & drop files here, or click to select"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                        Supports only PDF and TXT files
                    </p>
                </div>
            </div>

            {files.length > 0 && (
                <div className="space-y-2">
                    <h3 className="font-medium text-petrol-600">Uploaded Files</h3>
                    <ul className="space-y-2">
                        {files.map((file, index) => (
                            <li
                                key={`${file.name}-${index}`}
                                className="flex items-center justify-between bg-petrol-50 p-3 rounded-md border border-petrol-100"
                            >
                                <div className="flex items-center gap-2">
                                    <span className="text-lg">{getFileIcon(file)}</span>
                                    <span className="text-sm font-medium truncate max-w-[200px]">{file.name}</span>
                                    <span className="text-xs text-muted-foreground">
                                        {(file.size / 1024).toFixed(1)} KB
                                    </span>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => removeFile(index)}
                                    className="h-8 w-8"
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}