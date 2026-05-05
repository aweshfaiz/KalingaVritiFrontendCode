// src/app/dancer/components/UserSidebar.tsx
'use client';
import React, { useState } from 'react';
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
import { useSidebar } from '@/app/components/SidebarContext';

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
    { name: 'My Lineage', icon: Users, href: '/dancer/lineage', highlight: true }, // Using Users as placeholder for lineage structure
    { name: 'Shishyas', icon: Users, href: '/dancer/shishyas' },
    { name: 'Analytics', icon: LayoutGrid, href: '/dancer/analytics' }, // LayoutGrid as placeholder for analytics
    { name: 'Lineage Tree', icon: Users, href: '/dancer/lineage-tree' }, // Tree structure icon if available, else Users
];

interface BadgeCounts {
    pendingConnections?: number;
}

function SidebarContent({ badgeCounts = {} }: { badgeCounts?: BadgeCounts }) {
    const pathname = usePathname();
    const sidebarContext = useSidebar();
    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const [isLineageOpen, setIsLineageOpen] = useState(false);

    const isActive = (href: string) => pathname.startsWith(href);

    const handleLinkClick = () => {
        // Close sidebar on mobile when link is clicked
        sidebarContext?.closeSidebar();
    };

    return (
        <div className="flex flex-col h-full">
            {/* Main Navigation */}
            <nav className="flex-1 space-y-1 overflow-y-auto pr-2 scrollbar-hide">
                {mainMenuItems.map((item) => {
                    const active = isActive(item.href);
                    const badgeCount = item.badgeKey ? badgeCounts[item.badgeKey] ?? 0 : 0;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={handleLinkClick}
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
                            {badgeCount > 0 && (
                                <span className="min-w-[20px] h-5 flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full px-1">
                                    {badgeCount > 99 ? '99+' : badgeCount}
                                </span>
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
                                        onClick={handleLinkClick}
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
                                                    onClick={handleLinkClick}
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
            <div className="mt-auto pt-4 border-t border-dashed border-gray-200 space-y-2">
                {/* My Organizations */}
                <Link
                    href="/dancer/organizations"
                    onClick={handleLinkClick}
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

                {/* Create Company Page */}
                <Link
                    href="/PageCreation"
                    onClick={handleLinkClick}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:border-[#8B1E1E] hover:text-[#8B1E1E] hover:shadow-sm rounded-xl transition-all duration-200 group"
                >
                    <div className="p-1.5 bg-gray-50 rounded-lg group-hover:bg-[#FFF5F5] transition-colors">
                        <PlusCircle className="w-4 h-4 text-gray-500 group-hover:text-[#8B1E1E]" />
                    </div>
                    <span>Create Company Page</span>
                </Link>

            </div>
            {/* Footer Links - Minimal */}
            <div className="pt-4 px-4 pb-2">
                <p className="text-[10px] text-gray-400 leading-tight text-center">© 2025 Kalinga Vriti</p>
            </div>
        </div>
    );
}

export default function UserSidebar({ pendingConnectionCount = 0 }: { pendingConnectionCount?: number }) {
    const { activeSidebar, closeSidebar } = useSidebar();
    const isOpen = activeSidebar === 'left';
    const badgeCounts: BadgeCounts = { pendingConnections: pendingConnectionCount };

    return (
        <>
            {/* Desktop: Static sidebar */}
            <aside className="hidden lg:flex flex-col w-64 bg-white p-5 h-[calc(100vh-80px)] sticky top-20 shrink-0 border-r border-gray-100 font-sans">
                <SidebarContent badgeCounts={badgeCounts} />
            </aside>

            {/* Mobile/Tablet: Slide-in drawer */}
            {/* Backdrop */}
            <div
                className={`
                    fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden
                    transition-opacity duration-300
                    ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
                `}
                onClick={closeSidebar}
                aria-hidden="true"
            />

            {/* Drawer panel */}
            <aside
                id="left-sidebar-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Navigation menu"
                className={`
                    fixed top-0 left-0 bottom-0 z-50
                    w-[280px] max-w-[85vw]
                    bg-white shadow-2xl
                    transform transition-transform duration-300 ease-out
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                    lg:hidden
                    flex flex-col p-5
                `}
            >
                <div className="flex justify-end mb-2">
                    <button onClick={closeSidebar} className="p-2 text-gray-400 hover:text-gray-600">
                        <span className="sr-only">Close sidebar</span>
                        <ChevronDown className="w-6 h-6 rotate-90" /> {/* Using chevron as close or navigate back icon style */}
                    </button>
                </div>
                <SidebarContent badgeCounts={badgeCounts} />
            </aside>
        </>
    );
}
