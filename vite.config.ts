import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Deploying to https://1997agarwal.github.io/BrainGym/
// base is './' or '/BrainGym/' to work identically on local preview and GH Pages
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES ? '/BrainGym/' : './',
  server: {
    port: 3000,
    open: true
  }
});
