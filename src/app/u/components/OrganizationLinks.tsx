"use client";

import Link from "next/link";
import Image from "next/image";
import { Building2, ChevronRight, ExternalLink } from "lucide-react";
import { orgRoute } from "@/lib/utils/routing";

export interface OrgMembership {
    membership_id: string;
    org_id: string;
    org_name: string;
    org_slug: string;
    org_logo_url: string | null;
    org_type: string | null;
    role: string;
}

interface OrganizationLinksProps {
    memberships: OrgMembership[];
}

function roleBadge(role: string) {
    if (role === "owner") return "Owner";
    if (role === "admin") return "Admin";
    return "Member";
}

function roleBadgeColor(role: string) {
    if (role === "owner") return "bg-amber-50 text-amber-700 border-amber-200";
    if (role === "admin") return "bg-blue-50 text-blue-700 border-blue-200";
    return "bg-gray-50 text-gray-600 border-gray-200";
}

export default function OrganizationLinks({ memberships }: OrganizationLinksProps) {
    if (memberships.length === 0) return null;

    const single = memberships.length === 1;

    return (
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold mb-4 text-gray-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#7a0f12]" />
                {single ? "Organization" : "Organizations"}
            </h3>

            <div className="space-y-2">
                {memberships.map((m) => (
                    <Link
                        key={m.membership_id}
                        href={orgRoute({ id: m.org_id, slug: m.org_slug })}
                        className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                        {/* Org logo */}
                        <div className="w-9 h-9 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200">
                            {m.org_logo_url ? (
                                <Image
                                    src={m.org_logo_url}
                                    alt={m.org_name}
                                    width={36}
                                    height={36}
                                    className="object-cover w-full h-full"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                    <Building2 size={16} />
                                </div>
                            )}
                        </div>

                        {/* Org info */}
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800 truncate group-hover:text-[#7a0f12] transition-colors">
                                {m.org_name}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                                {m.org_type && (
                                    <span className="text-xs text-gray-400 capitalize truncate">
                                        {m.org_type}
                                    </span>
                                )}
                                <span
                                    className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full border ${roleBadgeColor(m.role)}`}
                                >
                                    {roleBadge(m.role)}
                                </span>
                            </div>
                        </div>

                        {/* Chevron */}
                        <ChevronRight
                            size={14}
                            className="text-gray-300 group-hover:text-gray-500 transition-colors flex-shrink-0"
                        />
                    </Link>
                ))}
            </div>

            {/* CTA Button */}
            <div className="mt-4 pt-3 border-t border-gray-100">
                {single ? (
                    <Link
                        href={orgRoute({ id: memberships[0].org_id, slug: memberships[0].org_slug })}
                        className="flex items-center justify-center gap-2 w-full py-2 px-4 text-sm font-medium text-[#7a0f12] bg-[#7a0f12]/5 hover:bg-[#7a0f12]/10 rounded-lg transition-colors"
                    >
                        <ExternalLink size={14} />
                        View Organization
                    </Link>
                ) : (
                    <p className="text-xs text-gray-400 text-center">
                        Click any organization above to visit its page
                    </p>
                )}
            </div>
        </div>
    );
}
