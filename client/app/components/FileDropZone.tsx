import React, { useState, useRef } from 'react';
import FieldLabel from './FieldLabel';

type FileDropZoneProps = {
    title: string;
    onFileSelected: (path: string, fileName: string) => void;
    acceptedFileTypes?: string; // e.g., ".model,.fbx,.gltf" or "image/*"
    placeholder?: string;
    selectedPath?: string;
    required?: boolean;
    information?: string;
};

const FileDropZone: React.FC<FileDropZoneProps> = ({
    title,
    onFileSelected,
    acceptedFileTypes = "*",
    placeholder = "Drag and drop file here or click to browse",
    selectedPath = "",
    required = true,
    information,
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const [displayedPath, setDisplayedPath] = useState(selectedPath);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const file = files[0];
            processFile(file);
        }
    };

    const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            processFile(file);
        }
    };

    const processFile = (file: File) => {
        // Store file in cache (this will be retrieved later for the commit)
        const fileKey = `file_${Date.now()}_${file.name}`;
        
        // In a real implementation, you'd store the actual file in IndexedDB or similar
        // For now, we'll store it in sessionStorage as a reference
        const fileData = {
            name: file.name,
            size: file.size,
            type: file.type,
            lastModified: file.lastModified,
        };
        
        sessionStorage.setItem(fileKey, JSON.stringify(fileData));
        
        // Set the display path to something user-friendly
        const displayPath = `${file.name}`;
        setDisplayedPath(displayPath);
        
        // Call the parent callback with the file key and name
        onFileSelected(fileKey, file.name);
    };

    const handleBrowseClick = () => {
        fileInputRef.current?.click();
    };

    const getFileName = () => {
        if (!displayedPath) return placeholder;
        if (displayedPath.startsWith('[CACHED]')) {
            return displayedPath;
        }
        return displayedPath;
    };

    return (
        <div className="flex-1 min-w-0">
            {/* TITLE LABEL */}
            <FieldLabel
                label={title}
                required={required}
                information={information}
                isActive={isDragging}
                fontSize={16}
            />

            {/* DROP ZONE */}
            <div
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={handleBrowseClick}
                className={[
                    "w-full",
                    "rounded-md",
                    "px-5 py-8",
                    "cursor-pointer",
                    "transition-all duration-200",
                    "flex flex-col items-center justify-center",
                    "min-h-44",
                    "border",
                    isDragging ? 'glow-accent' : '',
                ].join(" ")}
                style={{
                    background: isDragging ? 'linear-gradient(315deg, var(--color-active-bg-gradient-start) 0%, var(--color-active-bg-gradient-end) 100%)' : 'linear-gradient(315deg, var(--color-component-bg-gradient-start) 0%, var(--color-component-bg-gradient-end) 100%)',
                    border: isDragging ? '1px solid var(--color-accent)' : '1px solid var(--color-input-border)',
                    transition: 'border-color 180ms ease, box-shadow 180ms ease, background 180ms ease',
                }}
            >
                {/* VISUAL INDICATOR */}
                <div className="mb-3 pointer-events-none">
                    {isDragging ? (
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="text-accent mx-auto opacity-80 transition-colors duration-200">
                            <path d="M20 5V25M20 25L12 17M20 25L28 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M8 28H32" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                    ) : displayedPath ? (
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="text-text mx-auto opacity-80 transition-colors duration-200">
                            <path d="M32 8H8C6.9 8 6 8.9 6 10V30C6 31.1 6.9 32 8 32H32C33.1 32 34 31.1 34 30V10C34 8.9 33.1 8 32 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M16 16L22 22M22 16L16 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                    ) : (
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="text-text/60 mx-auto transition-colors duration-200">
                            <path d="M28 4H8C6.9 4 6 4.9 6 6V34C6 35.1 6.9 36 8 36H32C33.1 36 34 35.1 34 34V10L28 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M28 4V10H34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <circle cx="14" cy="18" r="2" fill="currentColor"/>
                            <path d="M10 28L16 22L22 28M28 24L22 28L28 32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    )}
                </div>

                {/* FILE NAME OR PLACEHOLDER */}
                <p className={`text-sm font-inter text-center font-medium transition-colors duration-200 pointer-events-none ${
                    displayedPath
                        ? "text-text font-medium"
                        : "text-text/70 font-medium"
                }`}>
                    {getFileName()}
                </p>

                {/* HELPER TEXT */}
                {!displayedPath && (
                    <p className="text-text/60 text-xs font-inter text-center mt-2 pointer-events-none transition-colors duration-200">
                        or click to browse
                    </p>
                )}
            </div>

            {/* HIDDEN FILE INPUT */}
            <input
                ref={fileInputRef}
                type="file"
                accept={acceptedFileTypes}
                onChange={handleFileInputChange}
                className="hidden"
            />
        </div>
    );
};

export default FileDropZone;
