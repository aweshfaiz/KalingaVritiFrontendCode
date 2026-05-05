'use client';

import { ReactNode } from 'react';
import { useSidebar } from '@/app/components/SidebarContext';

interface ResponsiveSidebarProps {
    side: 'left' | 'right';
    children: ReactNode;
    className?: string;
}

export default function ResponsiveSidebar({ side, children, className = '' }: ResponsiveSidebarProps) {
    const { activeSidebar, closeSidebar } = useSidebar();
    const isOpen = activeSidebar === side;

    const slideClass = side === 'left'
        ? isOpen ? 'translate-x-0' : '-translate-x-full'
        : isOpen ? 'translate-x-0' : 'translate-x-full';

    const positionClass = side === 'left' ? 'left-0' : 'right-0';

    return (
        <>
            {/* Desktop: Static sidebar */}
            <aside className={`hidden lg:block ${className}`}>
                {children}
            </aside>

            {/* Mobile/Tablet: Slide-in drawer */}
            {/* Backdrop */}
            <div
                className={`
                    fixed inset-0 bg-black/50 z-40 lg:hidden
                    transition-opacity duration-300
                    ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
                `}
                onClick={closeSidebar}
                aria-hidden="true"
            />

            {/* Drawer panel */}
            <aside
                id={`${side}-sidebar-drawer`}
                role="dialog"
                aria-modal="true"
                aria-label={side === 'left' ? 'Navigation menu' : 'Widgets panel'}
                className={`
                    fixed top-16 ${positionClass} bottom-0 z-50
                    w-[300px] max-w-[85vw]
                    bg-[#FDF8F5] shadow-xl
                    transform transition-transform duration-300 ease-out
                    ${slideClass}
                    lg:hidden
                    overflow-y-auto scrollbar-hide
                `}
            >
                <div className="p-4 space-y-4">
                    {children}
                </div>
            </aside>
        </>
    );
}
