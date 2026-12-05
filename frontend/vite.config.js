import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root: __dirname,
  envDir: resolve(__dirname, '..'), 
  plugins: [react()],
  publicDir: false,
  build: {
    outDir: resolve(__dirname, '../public/react'),
    emptyOutDir: true,
    rolldownOptions: {
      input: {
        homeView: resolve(__dirname, 'src/homeView.jsx'),
        audioanalyzerAIView: resolve(__dirname, 'src/audioanalyzerAIView.jsx'),
        pdfanalyzerAIView: resolve(__dirname, 'src/pdfanalyzerAIView.jsx'),
        imageanalyzerAIView: resolve(__dirname, 'src/imageanalyzerAIView.jsx'),
        characterAIView: resolve(__dirname, 'src/characterAIView.jsx'),
        lightbulbAIView: resolve(__dirname, 'src/lightbulbAIView.jsx'),
        rubricAIView: resolve(__dirname, 'src/rubricAIView.jsx'),
        rubriceditorView: resolve(__dirname, 'src/rubriceditorView.jsx'),
        speechAIView: resolve(__dirname, 'src/speechAIView.jsx'),
        rollplayeditorView: resolve(__dirname, 'src/rollplayeditorView.jsx'),
        rollplayAIView: resolve(__dirname, 'src/rollplayAIView.jsx'),
        translatorAIView: resolve(__dirname, 'src/translatorAIView.jsx'),
        userView: resolve(__dirname, 'src/userView.jsx'),
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: 'shared-[name].js',
        assetFileNames: '[name].[ext]',
        codeSplitting: {
          minSize: 20000,
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/]react/,
              priority: 20,
            },
            {
              name: 'vendor',
              test: /node_modules/,
              maxSize: 250000,
              priority: 10,
            },
            {
              name: 'common',
              minShareCount: 2,
              minSize: 10000,
              priority: 5,
            },
          ],
        },
      },
    },
  },
});
