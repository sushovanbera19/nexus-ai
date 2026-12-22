import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

const hasFiles = (event) => Array.from(event.dataTransfer?.types || []).includes('Files');

// In the browser: files that are dragged onto the page or pasted with Ctrl + V.
// Gives back true while a file is held above the page. Phones never do this.
const useFileDrop = ({ isActive, onFiles }) => {
    const [isDragging, setIsDragging] = useState(false);
    const latestOnFiles = useRef(onFiles);

    useEffect(() => {
        latestOnFiles.current = onFiles;
    }, [onFiles]);

    useEffect(() => {
        if (Platform.OS !== 'web' || !isActive) {
            return undefined;
        }

        // Without preventDefault the browser would open the file instead
        const handleDragOver = (event) => {
            if (hasFiles(event)) {
                event.preventDefault();
                setIsDragging(true);
            }
        };

        const handleDragLeave = (event) => {
            if (event.relatedTarget === null) {
                setIsDragging(false);
            }
        };

        const handleDrop = (event) => {
            if (hasFiles(event)) {
                event.preventDefault();
                setIsDragging(false);
                latestOnFiles.current(Array.from(event.dataTransfer.files));
            }
        };

        // Word and Excel copy text and a picture together. Then the text wins.
        const handlePaste = (event) => {
            const files = Array.from(event.clipboardData?.files || []);

            if (files.length > 0 && event.clipboardData.getData('text/plain') === '') {
                event.preventDefault();
                latestOnFiles.current(files);
            }
        };

        document.addEventListener('dragover', handleDragOver);
        document.addEventListener('dragleave', handleDragLeave);
        document.addEventListener('drop', handleDrop);
        document.addEventListener('paste', handlePaste);

        return () => {
            document.removeEventListener('dragover', handleDragOver);
            document.removeEventListener('dragleave', handleDragLeave);
            document.removeEventListener('drop', handleDrop);
            document.removeEventListener('paste', handlePaste);
            setIsDragging(false);
        };
    }, [isActive]);

    return isDragging;
};

export default useFileDrop;
