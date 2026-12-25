import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative asset paths, so the build works at a domain root or in a sub-folder.
  base: './',
  plugins: [react()],
  build: {
    // The CSS minifier dropped an `!important` and shifted the hero layout.
    // The stylesheet is small, so ship it exactly as written.
    cssMinify: false,
  },
});
