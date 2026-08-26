import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vitejs.dev/config/
export default defineConfig({
 plugins: [react()],
 server: {
   headers: {
     "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
   },
 },
 resolve: {
   alias: {
     "@": path.resolve(__dirname, "./src"),
   },
 },
})
