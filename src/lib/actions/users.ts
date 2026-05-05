'use server';

import { createClient } from '@/lib/supabase/server';

export async function searchUsers(query: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('profiles')
    .select('id, display_name, email')
    .ilike('display_name', `%${query}%`)
    .limit(5);

  if (error) {
    console.error('[searchUsers]', error);
    throw new Error('Search failed');
  }

  return data ?? [];
}