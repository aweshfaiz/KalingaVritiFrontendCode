'use client';

export type RealtimeChannel = {
  on: (
    event: string,
    filter: Record<string, any>,
    handler: (payload: any) => void,
  ) => RealtimeChannel;
  subscribe: (callback?: (status: string) => void) => RealtimeChannel;
};

export type FrontendAuth = {
  getUser: () => Promise<{ data: { user: any | null }; error: null }>;
  signInWithOAuth: (options: Record<string, any>) => Promise<{ data: any | null; error: null }>;
  signInWithPassword: (options: Record<string, any>) => Promise<{ data: any | null; error: null }>;
  signUp: (options: Record<string, any>) => Promise<{ data: any | null; error: null }>;
  signOut: (options?: Record<string, any>) => Promise<{ error: null }>;
  resetPasswordForEmail: (email: string, options?: Record<string, any>) => Promise<{ data: any | null; error: null }>;
  getSession: () => Promise<{ data: { session: any | null }; error: null }>;
};

export type FrontendQueryResult<T = any> = Promise<{
  data: T | null;
  error: null;
  count?: number;
}>;


export type FrontendQueryBuilder = {
  select: (columns: string, opts?: Record<string, any>) => FrontendQueryBuilder;
  eq: (column: string, value: unknown) => FrontendQueryBuilder;
  neq: (column: string, value: unknown) => FrontendQueryBuilder;
  gt: (column: string, value: unknown) => FrontendQueryBuilder;
  gte: (column: string, value: unknown) => FrontendQueryBuilder;
  lt: (column: string, value: unknown) => FrontendQueryBuilder;
  lte: (column: string, value: unknown) => FrontendQueryBuilder;
  in: (column: string, value: unknown[]) => FrontendQueryBuilder;
  or: (filters: string) => FrontendQueryBuilder;
  ilike: (column: string, value: string) => FrontendQueryBuilder;
  contains: (column: string, value: unknown) => FrontendQueryBuilder;
  upsert: (values: any, opts?: Record<string, any>) => FrontendQueryBuilder;
  maybeSingle: () => FrontendQueryResult<any>;
  single: () => FrontendQueryResult<any>;
  order: (column: string, opts?: Record<string, any>) => FrontendQueryBuilder;
  range: (from: number, to: number) => FrontendQueryBuilder;
  limit: (count: number, options?: Record<string, any>) => FrontendQueryBuilder;
  insert: (values: any, opts?: Record<string, any>) => FrontendQueryBuilder;
  update: (values: any) => FrontendQueryBuilder;
  delete: () => FrontendQueryBuilder;
  match: (condition: Record<string, unknown>) => FrontendQueryBuilder;
  is: (column: string, value: unknown) => FrontendQueryBuilder;
  filter: (column: string, operator: string, value: unknown) => FrontendQueryBuilder;
};

const noopQueryBuilder: FrontendQueryBuilder = {
  select() {
    return noopQueryBuilder;
  },
  eq() {
    return noopQueryBuilder;
  },
  neq() {
    return noopQueryBuilder;
  },
  gt() {
    return noopQueryBuilder;
  },
  gte() {
    return noopQueryBuilder;
  },
  lt() {
    return noopQueryBuilder;
  },
  lte() {
    return noopQueryBuilder;
  },
  in() {
    return noopQueryBuilder;
  },
  or() {
    return noopQueryBuilder;
  },
  ilike() {
    return noopQueryBuilder;
  },
  contains() {
    return noopQueryBuilder;
  },
  upsert() {
    return noopQueryBuilder;
  },
  order() {
    return noopQueryBuilder;
  },
  range() {
    return noopQueryBuilder;
  },
  limit() {
    return noopQueryBuilder;
  },
  insert() {
    return noopQueryBuilder;
  },
  update() {
    return noopQueryBuilder;
  },
  delete() {
    return noopQueryBuilder;
  },
  match() {
    return noopQueryBuilder;
  },
  is() {
    return noopQueryBuilder;
  },
  filter() {
    return noopQueryBuilder;
  },
  maybeSingle: async () => ({ data: null, error: null, count: 0 }),
  single: async () => ({ data: null, error: null, count: 0 }),
};

const noopChannel: RealtimeChannel = {
  on() {
    return noopChannel;
  },
  subscribe(callback) {
    if (callback) {
      callback('SUBSCRIBED');
    }
    return noopChannel;
  },
};

const noopAuth: FrontendAuth = {
  async getUser() {
    return { data: { user: null }, error: null };
  },
  async signInWithOAuth() {
    return { data: null, error: null };
  },
  async signInWithPassword() {
    return { data: null, error: null };
  },
  async signUp() {
    return { data: null, error: null };
  },
  async signOut() {
    return { error: null };
  },
  async resetPasswordForEmail() {
    return { data: null, error: null };
  },
  async getSession() {
    return { data: { session: null }, error: null };
  },
};

export type FrontendClient = {
  auth: FrontendAuth;
  from: (table: string) => FrontendQueryBuilder;
  rpc: (fn: string, params?: Record<string, unknown>) => FrontendQueryResult<any>;
  channel: (name: string) => RealtimeChannel;
  removeChannel: (channel: RealtimeChannel) => void;
};

export function createClient(): FrontendClient {
  return {
    auth: noopAuth,
    from: () => noopQueryBuilder,
    rpc: async () => ({ data: null, error: null, count: 0 }),
    channel: () => noopChannel,
    removeChannel: () => undefined,
  };
}
