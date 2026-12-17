import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from "vite"
import compression from "vite-plugin-compression"

export default defineConfig({
  base: '/github-star-signs',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    compression({ algorithm: 'gzip' }),
    compression({ algorithm: 'brotliCompress' }),
  ],
  build: {
    outDir: "build",
  },
})
