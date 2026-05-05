// src/app/common-feed/layout.tsx
import { SidebarProvider } from '@/app/components/SidebarContext';
import { ReactNode } from 'react';

export default function CommonFeedLayout({ children }: { children: ReactNode }) {
    return (
        <SidebarProvider>
            {children}
        </SidebarProvider>
    );
}
