import { redirect, notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PublicOrgPage from "./(public)/(main)/page";
import OrganisationLayout from "./(public)/(main)/layout";

export default async function OrgOverviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  // Try UUID extraction first, fallback to slug
  const uuidRegex = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const match = slug.match(uuidRegex);
  const orgId = match ? match[0] : null;

  const { data: org } = orgId
    ? await supabase.from("organizations").select("id").eq("id", orgId).single()
    : await supabase.from("organizations").select("id").eq("slug", slug).single();

  if (!org) return notFound();

  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    const { data: membership } = await supabase
      .from("memberships")
      .select("id")
      .eq("org_id", org.id)
      .eq("user_id", user.id)
      .maybeSingle();

    if (membership) {
      redirect(`/o/${slug}/dashboard`);
    }
  }

  return (
    <OrganisationLayout>
      <PublicOrgPage />
    </OrganisationLayout>
  );
}