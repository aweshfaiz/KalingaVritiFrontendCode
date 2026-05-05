'use client';

import { ReactNode, useEffect, useRef } from 'react';
import { useSidebar } from './SidebarContext';

interface SidebarDrawerProps {
    side: 'left' | 'right';
    children: ReactNode;
    className?: string;
}

export default function SidebarDrawer({ side, children, className = '' }: SidebarDrawerProps) {
    const { activeSidebar, closeSidebar } = useSidebar();
    const drawerRef = useRef<HTMLDivElement>(null);
    const isOpen = activeSidebar === side;

    // Focus trap - focus first focusable element when opened
    useEffect(() => {
        if (isOpen && drawerRef.current) {
            const focusable = drawerRef.current.querySelector<HTMLElement>(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            focusable?.focus();
        }
    }, [isOpen]);

    const slideClass = side === 'left'
        ? isOpen ? 'translate-x-0' : '-translate-x-full'
        : isOpen ? 'translate-x-0' : 'translate-x-full';

    const positionClass = side === 'left' ? 'left-0' : 'right-0';

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={closeSidebar}
                    aria-hidden="true"
                />
            )}

            {/* Drawer */}
            <div
                ref={drawerRef}
                role="dialog"
                aria-modal="true"
                aria-expanded={isOpen}
                className={`
                    fixed top-16 ${positionClass} bottom-0 z-50
                    w-[300px] max-w-[85vw]
                    bg-[#FDF8F5] shadow-xl
                    transform transition-transform duration-300 ease-in-out
                    ${slideClass}
                    lg:hidden
                    overflow-y-auto scrollbar-hide
                    ${className}
                `}
            >
                <div className="p-4 space-y-4">
                    {children}
                </div>
            </div>
        </>
    );
}
