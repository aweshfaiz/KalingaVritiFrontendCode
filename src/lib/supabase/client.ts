'use client';

export type RealtimeChannel = {
  on: (
    event: string,
    filter: Record<string, any>,
    handler: (payload: any) => void,
  ) => RealtimeChannel;
  subscribe: (callback?: (status: string) => void) => RealtimeChannel;
};

export type SupabaseAuth = {
  getUser: () => Promise<{ data: { user: any | null }; error: null }>;
  signInWithOAuth: (options: Record<string, any>) => Promise<{ data: any | null; error: null }>;
  signInWithPassword: (options: Record<string, any>) => Promise<{ data: any | null; error: null }>;
  signUp: (options: Record<string, any>) => Promise<{ data: any | null; error: null }>;
  signOut: (options?: Record<string, any>) => Promise<{ error: null }>;
  resetPasswordForEmail: (email: string, options?: Record<string, any>) => Promise<{ data: any | null; error: null }>;
  getSession: () => Promise<{ data: { session: any | null }; error: null }>;
};

export type SupabaseQueryResult<T = any> = Promise<{
  data: T | null;
  error: null;
  count?: number;
}>;

export type SupabaseQueryBuilder = {
  select: (columns: string, opts?: Record<string, any>) => SupabaseQueryBuilder;
  eq: (column: string, value: unknown) => SupabaseQueryBuilder;
  maybeSingle: () => SupabaseQueryResult<any>;
  single: () => SupabaseQueryResult<any>;
  order: (column: string, opts?: Record<string, any>) => SupabaseQueryBuilder;
  range: (from: number, to: number) => SupabaseQueryBuilder;
  limit: (count: number, options?: Record<string, any>) => SupabaseQueryBuilder;
  insert: (values: any, opts?: Record<string, any>) => SupabaseQueryBuilder;
  update: (values: any) => SupabaseQueryBuilder;
  delete: () => SupabaseQueryBuilder;
  match: (condition: Record<string, unknown>) => SupabaseQueryBuilder;
  is: (column: string, value: unknown) => SupabaseQueryBuilder;
  filter: (column: string, operator: string, value: unknown) => SupabaseQueryBuilder;
};

const noopQueryBuilder: SupabaseQueryBuilder = {
  select() {
    return noopQueryBuilder;
  },
  eq() {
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

const noopAuth: SupabaseAuth = {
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

export type SupabaseClient = {
  auth: SupabaseAuth;
  from: (table: string) => SupabaseQueryBuilder;
  rpc: (fn: string, params?: Record<string, unknown>) => SupabaseQueryResult<any>;
  channel: (name: string) => RealtimeChannel;
  removeChannel: (channel: RealtimeChannel) => void;
};

export function createClient(): SupabaseClient {
  return {
    auth: noopAuth,
    from: () => noopQueryBuilder,
    rpc: async () => ({ data: null, error: null, count: 0 }),
    channel: () => noopChannel,
    removeChannel: () => undefined,
  };
}
