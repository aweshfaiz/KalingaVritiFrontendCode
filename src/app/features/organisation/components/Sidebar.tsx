// // src/app/organisation-module/components/Sidebar.tsx
// 'use client';
// import React from 'react';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { LayoutGrid, FileText, GraduationCap, Layers, MessageSquare, Activity, Calendar, Award, Settings } from 'lucide-react';

// const menuItems = [
//     { name: 'Dashboard', icon: LayoutGrid, href: '/organisation-module/dashboard' },
//     { name: 'Posts', icon: FileText, href: '/organisation-module/posts' },
//     { name: 'Events Hub', icon: GraduationCap, href: '/organisation-module/eventshub' },
//     { name: 'Messages', icon: MessageSquare, href: '/organisation-module/messages' },
//     { name: 'Activity', icon: Activity, href: '/organisation-module/activity' },
//      { name: 'Settings', icon: Settings, href: '/organisation-module/settings' },
// ];

// export default function Sidebar() {
//     const pathname = usePathname();

//     const isActive = (href: string) => {
//         if (href === '/organisation-module/dashboard') {
//             return pathname === href;
//         }
//         return pathname.startsWith(href);
//     };

//     return (
//         <aside className="hidden md:block w-48 lg:w-56 bg-white rounded-2xl lg:rounded-3xl p-3 lg:p-4 shadow-sm border border-gray-100 h-fit sticky top-8 shrink-0">
//             <nav className="space-y-0.5 lg:space-y-1">
//                 {menuItems.map((item) => {
//                     const active = isActive(item.href);
//                     return (
//                         <Link
//                             key={item.name}
//                             href={item.href}
//                             className={`w-full flex items-center space-x-2 lg:space-x-3 px-3 lg:px-4 py-2.5 lg:py-3 rounded-lg lg:rounded-xl text-xs lg:text-sm font-medium transition-colors ${active
//                                 ? 'bg-[#8B1E1E] text-white shadow-md shadow-red-900/10'
//                                 : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
//                                 }`}
//                         >
//                             <item.icon className={`w-4 h-4 lg:w-5 lg:h-5 ${active ? 'text-white' : 'text-gray-400'}`} />
//                             <span>{item.name}</span>
//                         </Link>
//                     );
//                 })}
//             </nav>
//         </aside>
//     );
// }


'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid,
  FileText,
  GraduationCap,
  MessageSquare,
  Activity,
  Settings,
  Layers,
  Calendar,
  Users,
} from 'lucide-react';

interface SidebarProps {
  org: {
    id: string;
    slug: string;
  };
}

export default function Sidebar({ org }: SidebarProps) {
  const pathname = usePathname();

  const basePath = `/o/${org.slug}-${org.id}`;

  const menuItems = [
    { name: 'Dashboard', icon: LayoutGrid, href: `${basePath}/dashboard` },
    { name: 'Followers', icon: Users, href: `${basePath}/followers` },
    { name: 'Posts', icon: FileText, href: `${basePath}/posts` },
    { name: 'Events Hub', icon: GraduationCap, href: `${basePath}/events` },
    { name: 'Messages', icon: MessageSquare, href: `${basePath}/messages` },
    { name: 'Activity', icon: Activity, href: `${basePath}/activity` },
    {name: 'Performer Call', icon: Layers, href: `${basePath}/performer-call`},
    { name: 'Settings', icon: Settings, href: `${basePath}/settings` },
     
  ];

  return (
    <aside className="hidden md:block w-48 lg:w-56 bg-white rounded-2xl p-4 shadow-sm border border-gray-100 h-fit sticky top-8">
      <nav className="space-y-1">
        {menuItems.map((item) => {
          const active = pathname.startsWith(item.href);

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? 'bg-[#8B1E1E] text-white'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
