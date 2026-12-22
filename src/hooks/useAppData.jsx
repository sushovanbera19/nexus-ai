import { useCallback, useEffect, useSyncExternalStore } from 'react';

import {
    loadCollection,
    resetCollections,
    saveCollection,
} from '../services/nexusApi';
import createStore from '../utils/createStore';

// One shared copy of each collection: chats, prompts, notes and so on
const collections = new Map();

const getCollection = (name) => {
    if (!collections.has(name)) {
        collections.set(name, {
            store: createStore({ data: null, isLoading: true }),
            hasStarted: false,
        });
    }

    return collections.get(name);
};

const startLoading = async (name) => {
    const collection = getCollection(name);

    if (collection.hasStarted) {
        return;
    }

    collection.hasStarted = true;

    const data = await loadCollection(name);
    collection.store.set({ data, isLoading: false });
};

const changeCollection = (name, next) => {
    const { store } = getCollection(name);

    // Nothing can be changed before it has been loaded
    if (store.get().isLoading) {
        return;
    }

    const data = typeof next === 'function' ? next(store.get().data) : next;

    store.set({ data, isLoading: false });
    saveCollection(name, data);
};

// Brings back the sample data on every page
export const resetAppData = async () => {
    const freshData = await resetCollections();

    Object.entries(freshData).forEach(([name, data]) => {
        const collection = getCollection(name);

        collection.hasStarted = true;
        collection.store.set({ data, isLoading: false });
    });
};

// How a page gets its data:
//   const { data: notes, setData: setNotes, isLoading } = useAppData('notes');
// "data" is null while it is loading.
const useAppData = (name) => {
    const { store } = getCollection(name);
    const state = useSyncExternalStore(store.subscribe, store.get, store.get);

    useEffect(() => {
        startLoading(name);
    }, [name]);

    const setData = useCallback((next) => changeCollection(name, next), [name]);

    return { ...state, setData };
};

export default useAppData;
