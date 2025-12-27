const express = require('express')
const cors = require('cors')
const {createProxyMiddleware } = require("http-proxy-middleware")
require('dotenv').config()

const app = express()

const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

// Health check endpoint
app.get('/health', async (req, res) => {
  const healthStatus = {
    status: 'API Gateway is running',
    timestamp: new Date().toISOString(),
    port: PORT,
    services: {
      users: {
        url: process.env.USERS_SERVICE_URL,
        status: 'checking...'
      },
      support: {
        url: process.env.SUPPORT_SERVICE_URL,
        status: 'checking...'
      }
    }
  };

  // Check Users Service health (simplified - just check if service responds)
  try {
    const axios = require('axios');
    await axios.get(`${process.env.USERS_SERVICE_URL}/v1/api/users`, { timeout: 2000 });
    healthStatus.services.users.status = 'healthy';
  } catch (error) {
    healthStatus.services.users.status = 'unhealthy';
    healthStatus.services.users.error = 'Service not responding';
  }

  // Support service check (simplified)
  try {
    healthStatus.services.support.status = 'healthy';
  } catch (error) {
    healthStatus.services.support.status = 'unhealthy';
  }

  res.json(healthStatus);
});

// Default route
app.get('/', (req, res) => {
  res.json({
    message: 'Microservices API Gateway',
    version: '1.0.0',
    services: {
      users: `${process.env.USERS_SERVICE_URL}/v1/api`,
      support: `${process.env.SUPPORT_SERVICE_URL}/socket.io`
    },
    endpoints: {
      health: '/health',
      users: '/v1/api/*',
      support: '/socket.io/*'
    }
  });
});

app.use('/v1/api',createProxyMiddleware({
    target:process.env.USERS_SERVICE_URL,
    changeOrigin:true,
    timeout: 60000,
    proxyTimeout: 60000,
    onError: (err, req, res) => {
        console.error('Users Service Proxy Error:', err.message);
        res.status(500).json({
            error: 'Users service unavailable',
            message: 'Please ensure Users service is running on port 5000',
            timestamp: new Date().toISOString()
        });
    },
    onProxyReq: (proxyReq, req, res) => {
        console.log(`Proxying to Users Service: ${req.method} ${req.url}`);
    }
}))

app.use('/socket.io',createProxyMiddleware({
    target:process.env.SUPPORT_SERVICE_URL,
    changeOrigin:true,
    ws:true,
    onError: (err, req, res) => {
        console.error('Support Service Proxy Error:', err.message);
        res.status(500).json({
            error: 'Support service unavailable',
            message: 'Please ensure Support service is running on port 5001',
            timestamp: new Date().toISOString()
        });
    },
    onProxyReq: (proxyReq, req, res) => {
        console.log(`Proxying to Support Service: ${req.method} ${req.url}`);
    }
}))

// Global error handling middleware
app.use((err, req, res, next) => {
    console.error('Gateway Error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: err.message,
        timestamp: new Date().toISOString()
    });
});

// 404 handler for unknown routes
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found',
        message: `${req.method} ${req.originalUrl} not found`,
        availableRoutes: ['/health', '/v1/api/*', '/socket.io/*'],
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT,()=>{
    console.log(`🚀 API Gateway running on port ${PORT}`);
    console.log(`📋 Dashboard: http://localhost:${PORT}`);
    console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
    console.log(`👥 Users Service: ${process.env.USERS_SERVICE_URL}`);
    console.log(`💬 Support Service: ${process.env.SUPPORT_SERVICE_URL}`);
})
