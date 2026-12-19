import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for Experiment 1 React frontend
export default defineConfig({
  plugins: [react()],
  server: {
    // Forward requests starting with /api to the Express backend on port 5001
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
    },
  },
});
