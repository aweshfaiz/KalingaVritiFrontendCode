// src/app/dancer/settings/components/SettingsClient.tsx
'use client';

import React, { useState } from 'react';
import SettingsSidebar from './SettingsSidebar';
import AccountSettings from './AccountSettings';
import ProfileSettings from './ProfileSettings';
import PrivacySettings from './PrivacySettings';
import NotificationSettings from './NotificationSettings';
import AccountManagement from './AccountManagement';
import type { PrivateProfileDTO } from '@/types/dtos';

interface SettingsClientProps {
    profile: PrivateProfileDTO;
}

export default function SettingsClient({ profile }: SettingsClientProps) {
    const [activeTab, setActiveTab] = useState('account');

    const renderContent = () => {
        switch (activeTab) {
            case 'account':
                return <AccountSettings profile={profile} />;
            case 'profile':
                return <ProfileSettings />;
            case 'privacy':
                return <PrivacySettings />;
            case 'notifications':
                return <NotificationSettings />;
            case 'management':
                return <AccountManagement />;
            default:
                return <AccountSettings profile={profile} />;
        }
    };

    return (
        <div className="max-w-[1600px] mx-auto p-6 md:p-8">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
                <p className="text-sm text-gray-500 mt-1">Manage your account, profile, privacy, and notification preferences.</p>
                <div className="flex gap-2 mt-4 justify-center">
                    <div className="h-1 w-16 bg-red-100 rounded-full"></div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                <SettingsSidebar activeTab={activeTab} onTabChange={setActiveTab} />
                <div className="flex-1">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
}
