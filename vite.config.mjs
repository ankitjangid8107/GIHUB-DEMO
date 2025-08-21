import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tagger from "@dhiwise/component-tagger";

// https://vitejs.dev/config/
export default defineConfig({
  // This changes the out put dir from dist to build
  // comment this out if that isn't relevant for your project
  build: {
    outDir: "build",
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          ui: ['@radix-ui/react-slot', 'clsx', 'tailwind-merge'],
          charts: ['recharts', 'd3'],
          forms: ['react-hook-form'],
          animations: ['framer-motion'],
          icons: ['lucide-react'],
          utils: ['date-fns', 'axios'],
        },
      },
    },
    // Enable source maps for debugging
    sourcemap: true,
  },
  plugins: [tsconfigPaths(), react(), tagger()],
  server: {
    port: "4028",
    host: "0.0.0.0",
    strictPort: true,
    allowedHosts: ['.amazonaws.com', '.netlify.app', '.vercel.app']
  },
  // Optimize dependencies
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      '@radix-ui/react-slot',

      'clsx',
      'tailwind-merge',
      'framer-motion',
      'lucide-react',
    ],
  },
});