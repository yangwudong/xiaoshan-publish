// Environment variables with type safety
export type Bindings = {
  SESSION_ID: string;
  TENANT_ID: string;
};

export type SignedHeaders = {
  "X-TENANT-ID": string;
  "X-SESSION-ID": string;
  "X-TIMESTAMP": string;
  "X-REQUEST-ID": string;
  "X-SIGNATURE": string;
};

export type TaskResult = {
  score_notify: {
    reward_type: string,
    frequency: string,
    experience: string,
    integral: string,
    name: string
  } | undefined
};
