#!/usr/bin/env node

// Polyfill localStorage to prevent errors during dev server
// In Node.js v25, accessing localStorage throws an error, so we need try-catch
try {
    const test = globalThis.localStorage;
} catch (e) {
    // Define a mock localStorage
    Object.defineProperty(globalThis, 'localStorage', {
        value: {
            getItem: () => null,
            setItem: () => { },
            removeItem: () => { },
            clear: () => { },
            get length() {
                return 0;
            },
            key: () => null,
        },
        writable: false,
        configurable: true,
    });
}

// Now run react-scripts
require('../node_modules/react-scripts/scripts/start.js');
