/**
 * My Organizations Page
 *
 * Route: /dancer/organizations
 * Lists all organizations the current user is a member of,
 * with direct links to each org's page.
 */

import { redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Building2, ChevronRight, Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { getUserOrganizations } from '@/lib/services/organizations';
import { orgRoute } from '@/lib/utils/routing';

function roleBadge(role: string) {
    if (role === 'owner') return 'Owner';
    if (role === 'admin') return 'Admin';
    return 'Member';
}

function roleBadgeColor(role: string) {
    if (role === 'owner') return 'bg-amber-50 text-amber-700 border-amber-200';
    if (role === 'admin') return 'bg-blue-50 text-blue-700 border-blue-200';
    return 'bg-gray-50 text-gray-600 border-gray-200';
}

export default async function MyOrganizationsPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect('/auth/login?redirect=/dancer/organizations');
    }

    const memberships = await getUserOrganizations();

    return (
        <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">My Organizations</h1>
                    <p className="text-sm text-gray-500 mt-1">
                        {memberships.length === 0
                            ? 'You are not a member of any organization yet.'
                            : `You are part of ${memberships.length} organization${memberships.length !== 1 ? 's' : ''}.`}
                    </p>
                </div>
                <Link
                    href="/PageCreation"
                    className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7a0f12] hover:bg-[#5e0b0e] rounded-xl transition-colors shadow-sm"
                >
                    <Plus size={16} />
                    <span className="hidden sm:inline">Create Organization</span>
                </Link>
            </div>

            {/* Org List */}
            {memberships.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Building2 className="w-8 h-8 text-gray-400" />
                    </div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-2">No organizations yet</h2>
                    <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
                        Create your own organization or get invited to join one.
                    </p>
                    <Link
                        href="/PageCreation"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#7a0f12] hover:bg-[#5e0b0e] rounded-xl transition-colors"
                    >
                        <Plus size={16} />
                        Create Organization
                    </Link>
                </div>
            ) : (
                <div className="space-y-3">
                    {memberships.map((m) => {
                        const org = m.organization;
                        if (!org) return null;

                        return (
                            <Link
                                key={m.id}
                                href={orgRoute({ id: org.id, slug: org.slug })}
                                className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-200 hover:border-[#7a0f12]/30 hover:shadow-md transition-all group"
                            >
                                {/* Org Logo */}
                                <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200">
                                    {org.logo_url ? (
                                        <Image
                                            src={org.logo_url}
                                            alt={org.name}
                                            width={56}
                                            height={56}
                                            className="object-cover w-full h-full"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                                            <Building2 size={24} />
                                        </div>
                                    )}
                                </div>

                                {/* Org Details */}
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-base font-semibold text-gray-900 truncate group-hover:text-[#7a0f12] transition-colors">
                                        {org.name}
                                    </h3>
                                    <div className="flex items-center gap-3 mt-1">
                                        {org.type && (
                                            <span className="text-xs text-gray-500 capitalize">
                                                {org.type}
                                            </span>
                                        )}
                                        <span
                                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${roleBadgeColor(m.role)}`}
                                        >
                                            {roleBadge(m.role)}
                                        </span>
                                    </div>
                                    {org.description && (
                                        <p className="text-xs text-gray-400 mt-1 line-clamp-1">
                                            {org.description}
                                        </p>
                                    )}
                                </div>

                                {/* Arrow */}
                                <ChevronRight
                                    size={18}
                                    className="text-gray-300 group-hover:text-[#7a0f12] transition-colors flex-shrink-0"
                                />
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

