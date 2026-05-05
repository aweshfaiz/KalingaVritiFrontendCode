import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import SettingsClient from './SettingsClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  // Extract UUID from slug
  const uuidRegex = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const match = slug.match(uuidRegex);
  const orgId = match ? match[0] : null;

  const { data: org } = orgId
    ? await supabase.from('organizations').select('*').eq('id', orgId).single()
    : await supabase.from('organizations').select('*').eq('slug', slug).single();

  if (!org) return notFound();

  // Fetch members with their profile info
const { data: members, error } = await supabase
  .from('memberships')
  .select(`
    id,
    role,
    accepted_at,
    user_id,
    profiles!memberships_user_id_fkey (
      display_name,
      avatar_url
    )
  `)
  .eq('org_id', org.id);

console.log('ORG ID:', org.id);
console.log('MEMBERS FETCHED:', members);
console.log('MEMBERS ERROR:', error);
  return <SettingsClient org={{ ...org, members: members ?? [] }} />;
}

