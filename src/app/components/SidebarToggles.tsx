'use client';

import { Menu, LayoutGrid } from 'lucide-react';
import { useSidebar } from './SidebarContext';

export function LeftSidebarToggle() {
    const { toggleSidebar, activeSidebar } = useSidebar();

    return (
        <button
            onClick={() => toggleSidebar('left')}
            aria-expanded={activeSidebar === 'left'}
            aria-controls="left-sidebar-drawer"
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
            <Menu className="w-5 h-5 text-gray-600" />
        </button>
    );
}

export function RightSidebarToggle() {
    const { toggleSidebar, activeSidebar } = useSidebar();

    return (
        <button
            onClick={() => toggleSidebar('right')}
            aria-expanded={activeSidebar === 'right'}
            aria-controls="right-sidebar-drawer"
            aria-label="Toggle widgets panel"
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
            <LayoutGrid className="w-5 h-5 text-gray-600" />
        </button>
    );
}
