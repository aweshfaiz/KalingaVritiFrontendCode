import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ReactNode } from 'react';

export default async function PageCreationLayout({ children }: { children: ReactNode }) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect('/auth/login?redirect=/PageCreation');
    }

    return <>{children}</>;
}

