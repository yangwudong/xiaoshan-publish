import {Hono} from 'hono';
import {cors} from 'hono/cors';
import {logger} from 'hono/logger';
import {prettyJSON} from 'hono/pretty-json';
import {Bindings} from './types.js';
import {api} from './api/index.js';

// Initialize Hono app
const app = new Hono<{ Bindings: Bindings }>();

// Middleware
app.use('*', logger()); // Log all requests
app.use('*', prettyJSON()); // Pretty print JSON responses
app.use('*', cors()); // Enable CORS for all routes

// Root route
app.get('/', (c) => {
  return c.json({ message: 'Not Found', ok: false }, 404);
});

// Health check endpoint
app.get('/health', (c) => {
  return c.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

// Mount API routes under /api prefix
app.route('/api', api);

// 404 handler
app.notFound((c) => {
  return c.json({error: 'Not Found', path: c.req.path}, 404);
});

// Error handler
app.onError((err, c) => {
  console.error(`Error: ${err.message}`);
  return c.json(
    {
      error: 'Internal Server Error',
      message: err.message,
    },
    500,
  );
});

// Export for Vercel
export default app;
