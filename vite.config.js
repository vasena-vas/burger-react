import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      '@babel/runtime/helpers/objectWithoutProperties',
      '@babel/runtime/helpers/interopRequireDefault',
      'prop-types'
    ]
  },
  resolve: {
    alias: {
      '@babel/runtime/helpers/objectWithoutProperties': '@babel/runtime/helpers/objectWithoutProperties',
      '@babel/runtime/helpers/interopRequireDefault': '@babel/runtime/helpers/interopRequireDefault'
    }
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true,
      include: [/node_modules/]
    }
  },
  server: {
    port: 3000
  }
})