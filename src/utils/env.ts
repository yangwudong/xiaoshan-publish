// Helper function to get environment variables

import {Bindings} from '../types.js';

export const getEnv = (key: keyof Bindings): string => {
  return process.env[key] || '';
};
