// vite.config.js
// This file configures Vite, the development server and bundler for our React frontend.
// By default, Vite serves the React app on http://localhost:5173.

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
