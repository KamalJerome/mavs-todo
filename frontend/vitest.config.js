import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Happy-DOM suitable for most testing-library use cases.
    environment: 'happy-dom',
    setupFiles: 'src/setupTests.js',
    globals: true,
    mockReset: true,
  },
});
