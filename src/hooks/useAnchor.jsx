import { useRef, useState } from 'react';

// Remembers where a button is on the screen, so a menu can open next to it
const useAnchor = () => {
    const anchorRef = useRef(null);
    const [anchor, setAnchor] = useState(null);

    const openAnchor = () => {
        anchorRef.current?.measureInWindow((x, y, width, height) => {
            setAnchor({ x, y, width, height });
        });
    };

    const closeAnchor = () => setAnchor(null);

    return { anchorRef, anchor, openAnchor, closeAnchor };
};

export default useAnchor;
