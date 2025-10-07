// Health check endpoint
import {Hono} from 'hono';

const probeApi = new Hono();

probeApi.get('/health', (c) => {
  return c.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

export default probeApi;
