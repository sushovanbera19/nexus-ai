// A small shared box for data.
// Components that look inside it are redrawn only when the data changes.
const createStore = (initialValue) => {
    let value = initialValue;
    const listeners = new Set();

    const get = () => value;

    // Give a new value, or a function that makes it from the old value
    const set = (next) => {
        value = typeof next === 'function' ? next(value) : next;
        listeners.forEach((listener) => listener());
    };

    const subscribe = (listener) => {
        listeners.add(listener);

        return () => {
            listeners.delete(listener);
        };
    };

    return { get, set, subscribe };
};

export default createStore;
