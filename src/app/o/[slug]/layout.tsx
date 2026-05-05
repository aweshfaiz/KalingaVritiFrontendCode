// // src/app/Institution_Module/layout.tsx
// import React from 'react';
// import Sidebar from '../../../../src/app/features/organisation/components/Sidebar';
// import Header from '../../../../src/app/features/organisation/components/Header';

// export default function InstitutionLayout({ children }: { children: React.ReactNode }) {
//     return (
//         <div className="min-h-screen font-sans">
//             {/* Part 1 & 2: Header with Banner + White Profile Section */}
//             <Header />

//             {/* Part 3: Light Beige Body Area */}
//             <div className="bg-[#FDF8F5] py-4 sm:py-6 md:py-8 min-h-[calc(100vh-200px)]">
//                 <div className="px-4 sm:px-6 md:px-8 flex gap-4 md:gap-6 lg:gap-8">
//                     {/* Sidebar - Hidden on mobile */}
//                     <Sidebar />

//                     {/* Page content - Full width on mobile */}
//                     <main className="flex-1 min-w-0">
//                         {children}
//                     </main>
//                 </div>
//             </div>
//         </div>
//     );
// }
// app/o/[slug]/layout.tsx

// import { notFound } from 'next/navigation';
// import { parseOrgSlug } from '@/lib/utils/routing';
// import { getOrganization, getOrganizationBySlug } from '@/lib/services/organizations';
// import Sidebar from '@/app/features/organisation/components/Sidebar';
// import Header from '@/app/features/organisation/components/Header';

// interface LayoutProps {
//   children: React.ReactNode;
//   params: {
//     slug: string;
//   };
// }
// export default async function OrgLayout({ children, params }: LayoutProps) {
//   const resolvedParams = await params;   // 👈 THIS IS THE FIX

//   if (!resolvedParams?.slug) notFound();

//   const parsed = parseOrgSlug(resolvedParams.slug);
//   if (!parsed) notFound();

//   let org = null;

//   if (parsed.id) {
//     org = await getOrganization(parsed.id);
//   }

//   if (!org && parsed.slug) {
//     org = await getOrganizationBySlug(parsed.slug);
//   }

//   if (!org) notFound();

//   return (
//     <div>
//       <Header org={org} />
//       <Sidebar org={org} />
//       <main>{children}</main>
//     </div>
//   );
// }

// import { notFound } from 'next/navigation';
// import { parseOrgSlug } from '@/lib/utils/routing';
// import { getOrganization, getOrganizationBySlug } from '@/lib/services/organizations';
//  import Sidebar from '@/app/features/organisation/components/Sidebar';
// import Header from '@/app/features/organisation/components/Header';

// interface LayoutProps {
//   children: React.ReactNode;
//   params: Promise<{
//     slug: string;
//   }>;
// }

// export default async function OrgLayout({ children, params }: LayoutProps) {
//   const resolvedParams = await params;

//   if (!resolvedParams?.slug) notFound();

//   const parsed = parseOrgSlug(resolvedParams.slug);
//   if (!parsed) notFound();

//   let org = null;

//   if (parsed.id) {
//     org = await getOrganization(parsed.id);
//   }

//   if (!org && parsed.slug) {
//     org = await getOrganizationBySlug(parsed.slug);
//   }

//   if (!org) notFound();

//   return (
//     <div className="min-h-screen font-sans">
//       {/* Header */}
//       <Header org={org} />

//       {/* Body */}
//       <div className="bg-[#FDF8F5] py-4 sm:py-6 md:py-8 min-h-[calc(100vh-200px)]">
//         <div className="px-4 sm:px-6 md:px-8 flex gap-4 md:gap-6 lg:gap-8">
//           <Sidebar org={org} />
//           <main className="flex-1 min-w-0">
//             {children}
//           </main>
//         </div>
//       </div>
//     </div>
//   );
// }



// interface LayoutProps {
//   children: React.ReactNode;
//   params: {
//     slug: string;
//   };
// }

// export default async function OrgLayout({ children, params }: LayoutProps) {
//   if (!params?.slug) notFound();

  // const parsed = parseOrgSlug(params.slug);
  // if (!parsed) notFound();

  // let org = null;

  // if (parsed.id) {
  //   org = await getOrganization(parsed.id);
  // }

  // if (!org && parsed.slug) {
  //   org = await getOrganizationBySlug(parsed.slug);
  // }

  // if (!org) notFound();
// const parsed = parseOrgSlug(params.slug);
// console.log("Parsed:", parsed);

// if (!parsed) return <div>Parse failed</div>;

// let org = null;

// if (parsed.id) {
//   console.log("Looking by ID:", parsed.id);
//   org = await getOrganization(parsed.id);
// }

// if (!org && parsed.slug) {
//   console.log("Looking by Slug:", parsed.slug);
//   org = await getOrganizationBySlug(parsed.slug);
// }

// if (!org) {
//   console.log("Org not found in DB");
//   return <div>Org not found in DB</div>;
// }

//   return (
//     <div className="min-h-screen font-sans">
//       <Header org={org} />
//       <div className="bg-[#FDF8F5] py-4 sm:py-6 md:py-8 min-h-[calc(100vh-200px)]">
//         <div className="px-4 sm:px-6 md:px-8 flex gap-4 md:gap-6 lg:gap-8">
//           <Sidebar org={org} />
//           <main className="flex-1 min-w-0">
//             {children}
//           </main>
//         </div>
//       </div>
//     </div>
//   );
// }
// import { notFound } from 'next/navigation';
// import { parseOrgSlug } from '@/lib/utils/routing';
// import {
//   getOrganization,
//   getOrganizationBySlug,
// } from '@/lib/services/organizations';
// import { hasOrgRole } from '@/lib/services/organizations';
// import { createClient } from '@/lib/supabase/server';
// import Sidebar from '@/app/features/organisation/components/Sidebar';
// import Header from '@/app/features/organisation/components/Header';

// interface LayoutProps {
//   children: React.ReactNode;
//   params: Promise<{
//     slug: string;
//   }>;
// }

// export default async function OrgLayout({
//   children,
//   params,
// }: LayoutProps) {
//   // ✅ Next.js 16 requires awaiting params in layouts
//   const resolvedParams = await params;

//   if (!resolvedParams?.slug) {
//     notFound();
//   }

//   // Parse slug-id pattern
//   const parsed = parseOrgSlug(resolvedParams.slug);
//   if (!parsed) {
//     notFound();
//   }

//   let org = null;

//   // Try fetching by ID first (most reliable)
//   if (parsed.id) {
//     org = await getOrganization(parsed.id);
//   }

//   // Fallback: fetch by slug if ID fails
//   if (!org && parsed.slug) {
//     org = await getOrganizationBySlug(parsed.slug);
//   }

//   if (!org) {
//     notFound();
//   }

//   const supabase = await createClient();
//   const {
//     data: { user },
//   } = await supabase.auth.getUser();

//   const canEdit = await hasOrgRole(org.id, 'admin');
//   return (
//     <div className="min-h-screen font-sans">
//       {/* Header */}
//       <Header org={org} currentUserId={user?.id} canEdit={canEdit} />

//       {/* Body */}
//       <div className="bg-[#FDF8F5] py-4 sm:py-6 md:py-8 min-h-[calc(100vh-200px)]">
//         <div className="px-4 sm:px-6 md:px-8 flex gap-4 md:gap-6 lg:gap-8">
//           <Sidebar org={org} />
//           <main className="flex-1 min-w-0">
//             {children}
//           </main>
//         </div>
//       </div>
//     </div>
//   );
// }


// import { redirect } from "next/navigation";
// import { createClient } from "@/lib/supabase/server";

// export default async function OrgSlugLayout({
//   children,
//   params,
// }: {
//   children: React.ReactNode;
//   params: Promise<{ slug: string }>;
// }) {
//   const { slug } = await params;
//   const supabase = await createClient();

//  const { data: org } = await supabase
//   .from("organizations")
//   .select("id")
//   .or(`slug.eq.${slug},id.eq.${slug}`)
//   .single();

//   if (!org) {
//     // show 404 or a not found UI
//     return <div>Organization not found</div>;
//   }

//   const { data: { user } } = await supabase.auth.getUser();

//   if (user) {
//     const { data: membership } = await supabase
//       .from("memberships")
//       .select("id")
//       .eq("org_id", org.id)
//       .eq("user_id", user.id)
//       .maybeSingle();

//     // If member and NOT already on dashboard route → redirect
//     if (membership) {
//       redirect(`/o/${slug}/dashboard`);
//     }
//   }

//   // Visitor or logged-in non-member → render children normally
//   return <>{children}</>;
// }


// import { redirect, notFound } from "next/navigation";
// import { createClient } from "@/lib/supabase/server";

// export default async function OrgSlugLayout({
//   children,
//   params,
// }: {
//   children: React.ReactNode;
//   params: Promise<{ slug: string }>;
// }) {
//   const { slug } = await params;
//   const supabase = await createClient();

//   // Extract UUID from end of slug (format: "dev-dance-academy-960f51d6-ed6a-4f61-8f1c-912743aacce8")
//   const uuidRegex = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
//   const match = slug.match(uuidRegex);
//   const orgId = match ? match[0] : null;

//   if (!orgId) return notFound();

//   const { data: org } = await supabase
//     .from("organizations")
//     .select("id")
//     .eq("id", orgId)
//     .single();

//   if (!org) return notFound();

//   const { data: { user } } = await supabase.auth.getUser();

//   if (user) {
//     const { data: membership } = await supabase
//       .from("memberships")
//       .select("id")
//       .eq("org_id", org.id)
//       .eq("user_id", user.id)
//       .maybeSingle();

//     if (membership) {
//       redirect(`/o/${slug}/dashboard`);
//     }
//   }

//   return <>{children}</>;
// }

import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import Sidebar from '@/app/features/organisation/components/Sidebar';
import Header from '@/app/features/organisation/components/Header';

export default async function OrgSlugLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  // Handle both "dev-dance-academy" and "dev-dance-academy-uuid" formats
  const uuidRegex = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const match = slug.match(uuidRegex);
  const orgId = match ? match[0] : null;

  const { data: org } = orgId
    ? await supabase.from("organizations").select("*").eq("id", orgId).single()
    : await supabase.from("organizations").select("*").eq("slug", slug).single();

  if (!org) return notFound();

  const { data: { user } } = await supabase.auth.getUser();

  // Check membership
  const { data: membership } = user ? await supabase
    .from("memberships")
    .select("role")
    .eq("org_id", org.id)
    .eq("user_id", user.id)
    .maybeSingle() : { data: null };

  // If member → wrap with Header + Sidebar (member view)
  if (membership) {
    return (
      <div className="min-h-screen font-sans">
        <Header org={org} currentUserId={user?.id} canEdit={membership.role === 'admin' || membership.role === 'owner'} />
        <div className="bg-[#FDF8F5] py-4 sm:py-6 md:py-8 min-h-[calc(100vh-200px)]">
          <div className="px-4 sm:px-6 md:px-8 flex gap-4 md:gap-6 lg:gap-8">
            <Sidebar org={org} />
            <main className="flex-1 min-w-0">
              {children}
            </main>
          </div>
        </div>
      </div>
    );
  }

  // Visitor → no wrapper, public page has its own layout
  return <>{children}</>;
}

