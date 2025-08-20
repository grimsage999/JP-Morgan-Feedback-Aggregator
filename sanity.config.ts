import { defineConfig } from '@sanity/cli'

export default defineConfig({
  projectId: process.env.SANITY_PROJECT_ID || '',
  dataset: process.env.SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  
  // Configure for Replit environment
  server: {
    hostname: '0.0.0.0',
    port: 3333
  },
  
  // Enable CORS for development
  cors: {
    origin: true,
    credentials: true
  }
})