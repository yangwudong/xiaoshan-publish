import {Hono} from 'hono';
import probeApi from './probe.js';
import tasksApi from './tasks.js';

// API Routes Group
export const api = new Hono();

// Mount API routes under /api prefix
api.route('/', probeApi);
api.route('/', tasksApi);
