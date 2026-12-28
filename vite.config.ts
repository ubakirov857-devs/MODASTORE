import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.GATSBY_COGNITO_CLIENT_ID': JSON.stringify('7nm1627efll9vkbn9dnqhimp4g'),
    'process.env.GATSBY_COGNITO_USER_POOL_ID': JSON.stringify('us-west-2_Vks7Gkh10'),
    'process.env.GATSBY_REGION': JSON.stringify('us-west-2'),
  },
})
