import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base './' works on both harshit.buzz/BrainGym/ and braingym.harshit.buzz/
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    port: 3000,
    open: true
  }
});
