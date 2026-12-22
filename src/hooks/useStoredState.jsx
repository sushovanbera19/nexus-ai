import { useCallback, useEffect, useState } from 'react';

import { readStorage, writeStorage } from '../services/storage';

// Works like useState, but the value is still there after the app is reopened.
// The third value is true once the saved value has been read.
const useStoredState = (key, initialValue) => {
    const [state, setState] = useState({
        value: initialValue,
        isLoaded: false,
    });

    // Read the saved value once
    useEffect(() => {
        let isActive = true;

        readStorage(key).then((saved) => {
            if (!isActive) {
                return;
            }

            setState((previous) => ({
                value: saved === null ? previous.value : saved,
                isLoaded: true,
            }));
        });

        return () => {
            isActive = false;
        };
    }, [key]);

    const setValue = useCallback((value) => {
        setState({ value, isLoaded: true });
        writeStorage(key, value);
    }, [key]);

    return [state.value, setValue, state.isLoaded];
};

export default useStoredState;
