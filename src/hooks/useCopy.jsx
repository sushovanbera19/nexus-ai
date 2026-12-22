import { useEffect, useRef, useState } from 'react';

import * as Clipboard from 'expo-clipboard';

import { useToast } from '../context/ToastContext';

// const { isCopied, copy } = useCopy();
// isCopied is true for a moment, so a button can show a tick
const useCopy = () => {
    const showToast = useToast();
    const [isCopied, setIsCopied] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => () => clearTimeout(timerRef.current), []);

    const copy = async (text) => {
        try {
            await Clipboard.setStringAsync(text);
        } catch {
            showToast('Copying did not work. Please try again.', 'error');
            return;
        }

        setIsCopied(true);
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setIsCopied(false), 1800);
    };

    return { isCopied, copy };
};

export default useCopy;
