import {SignedHeaders} from './types.js';
import {getEnv} from './utils/env.js';
import {sha256} from './utils/hash.js';
import {v4 as uuidV4} from 'uuid';
import exp = require('node:constants');
import {commonHeaders} from './config.js';

export const getSignedHeaders = async (url: string): Promise<SignedHeaders> => {
  const sessionId = getEnv('SESSION_ID');
  const tenantId = getEnv('TENANT_ID');

  const requestTimestamp = Date.now();
  const requestId = uuidV4();

  const requestUrl = new URL(url)
  const requestPath = requestUrl.pathname;

  const signaturePlainString = `${requestPath}&&${sessionId}&&${requestId}&&${requestTimestamp}&&FR*r!isE5W&&${tenantId}`;
  const signature = await sha256(signaturePlainString);

  return {
    "X-TENANT-ID": tenantId,
    "X-SESSION-ID": sessionId,
    "X-TIMESTAMP": requestTimestamp.toString(),
    "X-REQUEST-ID": requestId,
    "X-SIGNATURE": signature,
  };
}

export const getHeaders = async (url: string): Promise<SignedHeaders> => {
  const signedHeaders = await getSignedHeaders(url);
  return {...commonHeaders, ...signedHeaders};
}
