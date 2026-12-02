import { defineConfig } from 'vite';

// The cinematic frame sequences live in /assets at the repository root.
// Treat that folder as Vite's public directory so its files are copied to dist.
export default defineConfig({
  publicDir: 'assets',
  build: {
    outDir: 'dist',
  },
});
