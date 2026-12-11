import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {astryxStylex} from '@astryxdesign/build/vite';

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [...astryxStylex(), react()],
});
