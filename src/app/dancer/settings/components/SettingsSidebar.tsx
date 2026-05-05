// src/app/User_module/settings/components/SettingsSidebar.tsx
import React from 'react';
import { User, Shield, Bell, Settings as SettingsIcon, UserCircle } from 'lucide-react';

interface SettingsSidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

const tabs = [
    { id: 'account', label: 'Account Settings', icon: User },
    { id: 'profile', label: 'Profile Settings', icon: UserCircle },
    { id: 'privacy', label: 'Privacy & Visibility', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'management', label: 'Account Management', icon: SettingsIcon },
];

export default function SettingsSidebar({ activeTab, onTabChange }: SettingsSidebarProps) {
    return (
        <div className="w-full md:w-64 space-y-2">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                            ? 'bg-[#C62828] text-white shadow-md shadow-red-900/10'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                >
                    <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-white' : 'text-gray-500'}`} />
                    {tab.label}
                </button>
            ))}
        </div>
    );
}
