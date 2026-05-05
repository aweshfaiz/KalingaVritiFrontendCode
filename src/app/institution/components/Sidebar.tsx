// src/app/institution/components/Sidebar.tsx
'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutGrid, FileText, GraduationCap, Layers, MessageSquare, Activity, Calendar, Award, Settings } from 'lucide-react';

const menuItems = [
    { name: 'Dashboard', icon: LayoutGrid, href: '/institution/dashboard' },
    { name: 'Posts', icon: FileText, href: '/institution/posts' },
    { name: 'Courses', icon: GraduationCap, href: '/institution/courses' },
    { name: 'Workshops', icon: Layers, href: '/institution/workshops' },
    { name: 'Messages', icon: MessageSquare, href: '/institution/messages' },
    { name: 'Activity', icon: Activity, href: '/institution/activity' },
    { name: 'Events', icon: Calendar, href: '/institution/events' },
    { name: 'Sponsorship', icon: Award, href: '/institution/sponsorship' },
    { name: 'Settings', icon: Settings, href: '/institution/settings' },
];

export default function Sidebar() {
    const pathname = usePathname();

    const isActive = (href: string) => {
        if (href === '/institution/dashboard') {
            return pathname === href;
        }
        return pathname.startsWith(href);
    };

    return (
        <aside className="hidden md:block w-48 lg:w-56 bg-white rounded-2xl lg:rounded-3xl p-3 lg:p-4 shadow-sm border border-gray-100 h-fit sticky top-8 shrink-0">
            <nav className="space-y-0.5 lg:space-y-1">
                {menuItems.map((item) => {
                    const active = isActive(item.href);
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`w-full flex items-center space-x-2 lg:space-x-3 px-3 lg:px-4 py-2.5 lg:py-3 rounded-lg lg:rounded-xl text-xs lg:text-sm font-medium transition-colors ${active
                                ? 'bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white shadow-md shadow-red-900/10'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <item.icon className={`w-4 h-4 lg:w-5 lg:h-5 ${active ? 'text-white' : 'text-gray-400'}`} />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
