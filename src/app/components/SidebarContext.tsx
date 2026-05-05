'use client';

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';

type SidebarSide = 'left' | 'right' | null;

interface SidebarContextType {
    activeSidebar: SidebarSide;
    openSidebar: (side: 'left' | 'right') => void;
    closeSidebar: () => void;
    toggleSidebar: (side: 'left' | 'right') => void;
}

const SidebarContext = createContext<SidebarContextType | null>(null);

export function useSidebar() {
    const context = useContext(SidebarContext);
    if (!context) {
        throw new Error('useSidebar must be used within SidebarProvider');
    }
    return context;
}

interface SidebarProviderProps {
    children: ReactNode;
}

export function SidebarProvider({ children }: SidebarProviderProps) {
    const [activeSidebar, setActiveSidebar] = useState<SidebarSide>(null);

    const openSidebar = useCallback((side: 'left' | 'right') => {
        setActiveSidebar(side);
    }, []);

    const closeSidebar = useCallback(() => {
        setActiveSidebar(null);
    }, []);

    const toggleSidebar = useCallback((side: 'left' | 'right') => {
        setActiveSidebar(prev => prev === side ? null : side);
    }, []);

    // Close on escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && activeSidebar) {
                closeSidebar();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [activeSidebar, closeSidebar]);

    // Disable body scroll when sidebar is open
    useEffect(() => {
        if (activeSidebar) {
            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
        };
    }, [activeSidebar]);

    // Close sidebar on window resize to lg+
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setActiveSidebar(null);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <SidebarContext.Provider value={{ activeSidebar, openSidebar, closeSidebar, toggleSidebar }}>
            {children}
        </SidebarContext.Provider>
    );
}
