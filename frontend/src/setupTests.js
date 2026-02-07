import '@testing-library/jest-dom';
import 'whatwg-fetch';
import React from 'react';

// Make React available globally in tests to support JSX transform in the test files
global.React = React;

// optional: attach helpful utilities globally
// globalThis.fetch = globalThis.fetch || (() => Promise.reject(new Error('fetch not mocked')));
