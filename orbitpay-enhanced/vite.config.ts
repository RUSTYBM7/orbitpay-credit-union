import path from "path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

function removeInjections() {
  return {
    name: 'remove-injections',
    closeBundle() {
      const fs = require('fs');
      const indexPath = path.resolve(__dirname, 'dist/index.html');
      if (fs.existsSync(indexPath)) {
        let content = fs.readFileSync(indexPath, 'utf-8');
        // Remove injected script blocks
        content = content.replace(/<script>[\s\S]*?Iframe[\s\S]*?<\/script>/g, '');
        content = content.replace(/<script>[\s\S]*?iframe-highlight[\s\S]*?<\/script>/g, '');
        fs.writeFileSync(indexPath, content);
      }
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), removeInjections()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
