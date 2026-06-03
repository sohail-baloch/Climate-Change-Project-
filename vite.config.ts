import { defineConfig } from 'vite';
import react from '@vitejs/react-vite-plugin'; // ya jo bhi aapka react plugin hai
import { tanstackStartVitePlugin } from '@tanstack/start-plugin';
import path from 'path';

export default defineConfig({
  plugins: [
    tanstackStartVitePlugin({
      // Hum TanStack ko bata rahe hain ke router.tsx file 'src' folder ke andar hai
      entryServer: path.resolve(__dirname, './src/server.ts'),
      entryClient: path.resolve(__dirname, './src/start.ts'),
      router: path.resolve(__dirname, './src/router.tsx'), 
    }),
    react(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
