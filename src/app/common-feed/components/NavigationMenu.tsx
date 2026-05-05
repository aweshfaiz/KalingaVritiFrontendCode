// src/app/common-feed/components/NavigationMenu.tsx
'use client';
import React, { useState } from 'react';
import NavigationMenuBadgeClient from './NavigationMenuBadgeClient';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutGrid,
    Users,
    Briefcase,
    MessageSquare,
    Settings,
    Calendar,
    Building2,
    ChevronDown,
    ChevronUp,
    PlusCircle,
    Bookmark,
    Heart,
    FileText,
    CalendarPlus
} from 'lucide-react';

const mainMenuItems = [
    { name: 'Dashboard', icon: LayoutGrid, href: '/dancer/dashboard', badgeKey: null },
    { name: 'My Network', icon: Users, href: '/dancer/my-network', badgeKey: 'pendingConnections' as const },
    { name: 'Opportunities', icon: Briefcase, href: '/dancer/opportunities', badgeKey: null },
    { name: 'Messages', icon: MessageSquare, href: '/dancer/messages', badgeKey: null },
    { name: 'Settings', icon: Settings, href: '/dancer/settings', badgeKey: null },
];

const moreMenuItems = [
    { name: 'Create Workshop', icon: PlusCircle, href: '/dancer/create-workshop' },
    { name: 'Create Event', icon: CalendarPlus, href: '/dancer/create-event' },
    { name: 'Saved Items', icon: Bookmark, href: '/dancer/saved' },
    { name: 'Liked items', icon: Heart, href: '/dancer/liked' },
    { name: 'My Application', icon: FileText, href: '/dancer/applications' },
];

const lineageMenuItems = [
    { name: 'My Lineage', icon: Users, href: '/dancer/lineage', highlight: true },
    { name: 'Shishyas', icon: Users, href: '/dancer/shishyas' },
    { name: 'Analytics', icon: LayoutGrid, href: '/dancer/analytics' },
    { name: 'Lineage Tree', icon: Users, href: '/dancer/lineage-tree' },
];

interface BadgeCounts {
    pendingConnections?: number;
}

export default function NavigationMenu({ badgeCounts = {}, userId }: { badgeCounts?: BadgeCounts; userId?: string }) {
    const pathname = usePathname();
    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const [isLineageOpen, setIsLineageOpen] = useState(false);

    const isActive = (href: string) => pathname.startsWith(href);

    return (
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex flex-col">
            <nav className="space-y-1">
                {mainMenuItems.map((item) => {
                    const active = isActive(item.href);
                    const badgeCount = item.badgeKey ? badgeCounts[item.badgeKey] ?? 0 : 0;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${active
                                ? 'bg-gradient-to-r from-[#DFDFDF] to-[#EFEFEF] text-gray-900 shadow-sm'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <item.icon
                                className={`w-5 h-5 transition-colors ${active ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-700'}`}
                                strokeWidth={1.5}
                            />
                            <span className="flex-1">{item.name}</span>
                            {item.badgeKey === 'pendingConnections' && userId ? (
                                <NavigationMenuBadgeClient
                                    userId={userId}
                                    initialPending={badgeCount}
                                />
                            ) : (
                                badgeCount > 0 && (
                                    <span className="min-w-[20px] h-5 flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full px-1">
                                        {badgeCount > 99 ? '99+' : badgeCount}
                                    </span>
                                )
                            )}
                        </Link>
                    );
                })}

                {/* Collapsible "More" Section */}
                <div className="pt-2">
                    <button
                        onClick={() => setIsMoreOpen(!isMoreOpen)}
                        className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl transition-all duration-200 group"
                    >
                        <span className="flex items-center gap-3">
                            <span className="pl-[2px]">More</span>
                        </span>
                        {isMoreOpen ? (
                            <ChevronUp className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                        ) : (
                            <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                        )}
                    </button>

                    <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${isMoreOpen ? 'max-h-[600px] opacity-100 mt-1' : 'max-h-0 opacity-0'
                            }`}
                    >
                        <div className="space-y-1 pl-2 pb-2">
                            {moreMenuItems.map((item) => {
                                const active = isActive(item.href);
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors ${active
                                            ? 'text-[#C62828] font-medium bg-red-50'
                                            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                                            }`}
                                    >
                                        <span>{item.name}</span>
                                    </Link>
                                );
                            })}

                            {/* Lineage Nested Dropdown */}
                            <div className="pt-2 mt-2 border-t border-gray-100">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsLineageOpen(!isLineageOpen);
                                    }}
                                    className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition-all duration-200 group"
                                >
                                    <span className="flex items-center gap-3">
                                        <span className="pl-[2px]">Lineage</span>
                                    </span>
                                    {isLineageOpen ? (
                                        <ChevronUp className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                                    ) : (
                                        <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                                    )}
                                </button>

                                <div
                                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isLineageOpen ? 'max-h-[500px] opacity-100 mt-1' : 'max-h-0 opacity-0'
                                        }`}
                                >
                                    <div className="space-y-1 pl-4 border-l-2 border-gray-100 ml-4 my-1">
                                        {lineageMenuItems.map((item) => {
                                            const active = isActive(item.href);
                                            return (
                                                <Link
                                                    key={item.name}
                                                    href={item.href}
                                                    className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-colors ${active
                                                        ? 'text-[#C62828] font-medium bg-red-50'
                                                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                                                        }`}
                                                >
                                                    <span>{item.name}</span>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Bottom Actions */}
            <div className="mt-4 pt-4 border-t border-dashed border-gray-200 space-y-2">
                <Link
                    href="/dancer/organizations"
                    className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group ${
                        isActive('/dancer/organizations')
                            ? 'bg-gradient-to-r from-[#DFDFDF] to-[#EFEFEF] text-gray-900 shadow-sm'
                            : 'text-gray-700 bg-white border border-gray-200 hover:border-[#8B1E1E] hover:text-[#8B1E1E] hover:shadow-sm'
                    }`}
                >
                    <div className="p-1.5 bg-gray-50 rounded-lg group-hover:bg-[#FFF5F5] transition-colors">
                        <Building2 className="w-4 h-4 text-gray-500 group-hover:text-[#8B1E1E]" />
                    </div>
                    <span>My Organizations</span>
                </Link>
                <Link
                    href="/PageCreation"
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:border-[#8B1E1E] hover:text-[#8B1E1E] hover:shadow-sm rounded-xl transition-all duration-200 group"
                >
                    <div className="p-1.5 bg-gray-50 rounded-lg group-hover:bg-[#FFF5F5] transition-colors">
                        <PlusCircle className="w-4 h-4 text-gray-500 group-hover:text-[#8B1E1E]" />
                    </div>
                    <span>Create Company Page</span>
                </Link>
            </div>
        </div>
    );
}
