// src/app/dancer/settings/page.tsx
import React from 'react';
import { redirect } from 'next/navigation';
import { getPrivateProfile } from '@/lib/data/profile';
import SettingsClient from './components/SettingsClient';

export default async function SettingsPage() {
    // Fetch the current user's private profile
    const profile = await getPrivateProfile();

    if (!profile) {
        // Not authenticated - redirect to login
        redirect('/login');
    }

    return <SettingsClient profile={profile} />;
}
