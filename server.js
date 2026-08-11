const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
app.use(cors());

// Route location-related requests to location-service (port 5001)
app.use('/api/languages', createProxyMiddleware({ target: 'http://localhost:5001', changeOrigin: true }));
app.use('/api/countries', createProxyMiddleware({ target: 'http://localhost:5001', changeOrigin: true }));
app.use('/api/states', createProxyMiddleware({ target: 'http://localhost:5001', changeOrigin: true }));
app.use('/api/districts', createProxyMiddleware({ target: 'http://localhost:5001', changeOrigin: true }));

// Route user-related requests to user-service (port 5002)
app.use('/api/users', createProxyMiddleware({ target: 'http://localhost:5002', changeOrigin: true }));
app.use('/api/roles', createProxyMiddleware({ target: 'http://localhost:5002', changeOrigin: true }));
app.use('/api/user-roles', createProxyMiddleware({ target: 'http://localhost:5002', changeOrigin: true }));
app.use('/api/auth', createProxyMiddleware({ target: 'http://localhost:5002', changeOrigin: true }));

app.listen(5000, () => console.log('API Gateway running on http://localhost:5000'));