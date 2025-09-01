import express from 'express';
import cors from 'cors';
import { config } from 'dotenv';

config();

const app = express();
const PORT = process.env.PORT || 3000;

// CRITICAL: Enable CORS first
app.use(cors({
  origin: 'http://localhost:5173', // Your frontend URL
  credentials: true
}));
app.use(express.json());

// Main route - MUST return JSON
app.get('/', (_req, res) => {
  console.log('Main route called');
  res.json({ 
    message: 'AI Automation API for Mexican businesses!',
    status: 'running',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    services: ['AI Automation', 'Business Intelligence', 'Process Optimization']
  });
});

// Health route - THIS WAS MISSING
app.get('/health', (req, res) => {
  console.log('Health route called');
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    userAgent: req.get('User-Agent'),
    timestamp: new Date().toISOString(),
    memory: process.memoryUsage(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Services route
app.get('/api/services', (_req, res) => {
  console.log('Services route called');
  res.json({
    services: [
      {
        id: 1,
        name: 'Automatización de Procesos',
        description: 'Automatización inteligente de procesos empresariales',
        status: 'active'
      },
      {
        id: 2, 
        name: 'Análisis de Datos',
        description: 'Análisis avanzado con IA para toma de decisiones',
        status: 'active'
      },
      {
        id: 3,
        name: 'Chatbot Inteligente',
        description: 'Asistente virtual para atención al cliente',
        status: 'beta'
      }
    ]
  });
});

// 404 handler for debugging
app.use('*', (req, res) => {
  console.log(`404 - Route not found: ${req.method} ${req.originalUrl}`);
  res.status(404).json({
    error: 'Route not found',
    method: req.method,
    url: req.originalUrl,
    availableRoutes: ['/', '/health', '/api/services']
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`🤖 AI Services: http://localhost:${PORT}/api/services`);
  console.log(`✅ CORS enabled for http://localhost:5173`);
});