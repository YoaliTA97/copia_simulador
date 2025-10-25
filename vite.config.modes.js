import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  console.log(`🔧 Building for mode: ${mode}`)

  // Configuración base compartida por todas las apps
  const baseConfig = {
    plugins: [react()],
    resolve: {
      alias: {
        '@shared': path.resolve(__dirname, './src/shared'),
        '@simulador': path.resolve(__dirname, './src/apps/simulador'),
        '@datalpine': path.resolve(__dirname, './src/apps/datalpine'),
        '@teseo': path.resolve(__dirname, './src/apps/teseo'),
      }
    },
    css: {
      postcss: './postcss.config.js',
    },
    server: {
      port: 5173,
      open: true,
    }
  }

  // ==========================================
  // App 1: SIMULADOR (simulador.datalpine.mx)
  // ==========================================
  if (mode === 'simulador') {
    console.log('📦 Building Simulador Financiero...')
    return {
      ...baseConfig,
      server: {
        port: 5173,
        open: true,
      },
      build: {
        outDir: 'dist/simulador',
        emptyOutDir: true,
        rollupOptions: {
          input: {
            main: path.resolve(__dirname, 'index.simulador.html')
          },
          output: {
            manualChunks: {
              // Separar dependencias grandes para mejor caching
              'react-vendor': ['react', 'react-dom', 'react-router-dom'],
              'ui-vendor': ['framer-motion', 'lucide-react'],
              'charts': ['recharts'],
              'zustand': ['zustand'],
            }
          }
        },
        sourcemap: false,
        minify: 'esbuild', // Usar esbuild (más rápido, incluido por defecto)
        target: 'esnext'
      },
      define: {
        'process.env.VITE_APP_MODE': JSON.stringify('simulador'),
        'process.env.VITE_SITE_URL': JSON.stringify('https://simulador.datalpine.mx'),
      }
    }
  }

  // ==========================================
  // App 2: DATALPINE WEB (datalpine.mx)
  // ==========================================
  if (mode === 'datalpine') {
    console.log('📦 Building DatAlpine Web + Blog...')
    return {
      ...baseConfig,
      server: {
        port: 5174,
        open: true,
      },
      build: {
        outDir: 'dist/datalpine',
        emptyOutDir: true,
        rollupOptions: {
          input: {
            main: path.resolve(__dirname, 'index.datalpine.html')
          },
          output: {
            manualChunks: {
              // Separar dependencias grandes para mejor caching
              'react-vendor': ['react', 'react-dom', 'react-router-dom'],
              'ui-vendor': ['framer-motion', 'lucide-react'],
              'markdown': ['react-markdown'],
            }
          }
        },
        sourcemap: false,
        minify: 'esbuild', // Usar esbuild (más rápido, incluido por defecto)
        target: 'esnext',
        // Aumentar el límite de tamaño de chunks debido al blog (474 posts)
        chunkSizeWarningLimit: 3000 // 3MB (por el blogPosts.json de 2.4MB)
      },
      define: {
        'process.env.VITE_APP_MODE': JSON.stringify('datalpine'),
        'process.env.VITE_SITE_URL': JSON.stringify('https://datalpine.mx'),
      }
    }
  }

  // ==========================================
  // App 3: TESEO WEB (teseodata.com)
  // ==========================================
  if (mode === 'teseo') {
    console.log('📦 Building Teseo Data Lab...')
    return {
      ...baseConfig,
      server: {
        port: 5175,
        open: true,
      },
      build: {
        outDir: 'dist/teseo',
        emptyOutDir: true,
        rollupOptions: {
          input: {
            main: path.resolve(__dirname, 'index.teseo.html')
          },
          output: {
            manualChunks: {
              // App más ligera, menos chunks
              'react-vendor': ['react', 'react-dom', 'react-router-dom'],
              'ui-vendor': ['framer-motion', 'lucide-react'],
            }
          }
        },
        sourcemap: false,
        minify: 'esbuild', // Usar esbuild (más rápido, incluido por defecto)
        target: 'esnext'
      },
      define: {
        'process.env.VITE_APP_MODE': JSON.stringify('teseo'),
        'process.env.VITE_SITE_URL': JSON.stringify('https://teseodata.com'),
      }
    }
  }

  // ==========================================
  // Modo DESARROLLO (Default)
  // ==========================================
  console.log('🚀 Running Development Mode (todas las apps juntas)...')
  return {
    ...baseConfig,
    // En desarrollo, usar el index.html actual (sin modo específico)
    define: {
      'process.env.VITE_APP_MODE': JSON.stringify('development'),
      'process.env.VITE_SITE_URL': JSON.stringify('http://localhost:5173'),
    }
  }
})
