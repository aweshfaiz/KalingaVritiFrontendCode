// src/app/User_module/settings/components/NotificationSettings.tsx
'use client';

import React, { useState } from 'react';
import { Save, Loader2, Check } from 'lucide-react';

interface NotificationToggle {
    id: string;
    label: string;
    description: string;
    color: string;
    enabled: boolean;
}

export default function NotificationSettings() {
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const [pushNotifications, setPushNotifications] = useState<NotificationToggle[]>([
        { id: 'messages', label: 'Messages', description: 'New messages from organisers and dancers', color: 'bg-[#C62828]', enabled: true },
        { id: 'opportunities', label: 'New Opportunities', description: 'Performances, workshops, and collaborations', color: 'bg-purple-500', enabled: true },
        { id: 'likes', label: 'Portfolio Likes', description: 'When someone appreciates your performances', color: 'bg-blue-500', enabled: true },
        { id: 'connections', label: 'Connection Requests', description: 'New followers or collaboration requests', color: 'bg-green-500', enabled: true },
        { id: 'events', label: 'Event Updates', description: "Changes to events you've registered for", color: 'bg-orange-500', enabled: true },
    ]);

    const [emailNotifications, setEmailNotifications] = useState<NotificationToggle[]>([
        { id: 'weekly', label: 'Weekly opportunity digest', description: 'Curated opportunities matching your profile', color: 'bg-[#C62828]', enabled: true },
        { id: 'reminders', label: 'Event reminders', description: 'Upcoming performances and workshops', color: 'bg-purple-500', enabled: true },
    ]);

    const togglePush = (id: string) => {
        setPushNotifications(prev => prev.map(n => n.id === id ? { ...n, enabled: !n.enabled } : n));
    };

    const toggleEmail = (id: string) => {
        setEmailNotifications(prev => prev.map(n => n.id === id ? { ...n, enabled: !n.enabled } : n));
    };

    const handleSave = async () => {
        setSaving(true);
        // TODO: API call to save notification settings
        await new Promise(resolve => setTimeout(resolve, 800));
        setSaving(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const renderToggle = (item: NotificationToggle, onToggle: (id: string) => void) => (
        <div key={item.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-white hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg ${item.color} flex items-center justify-center text-white`}>
                    <div className="w-3 h-3 bg-white rounded-sm"></div>
                </div>
                <div>
                    <h4 className="text-sm font-bold text-gray-900">{item.label}</h4>
                    <p className="text-xs text-gray-500">{item.description}</p>
                </div>
            </div>
            <button
                onClick={() => onToggle(item.id)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${item.enabled ? 'bg-[#C62828]' : 'bg-gray-200'}`}
            >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${item.enabled ? 'translate-x-4' : 'translate-x-0.5'}`} />
            </button>
        </div>
    );

    return (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
            <div className="mb-8">
                <h2 className="text-lg font-bold text-gray-900">Notifications</h2>
                <p className="text-xs text-gray-500 mt-1">Choose what updates you want to receive.</p>
            </div>

            {/* Push Notifications */}
            <div className="mb-8 border-l-2 border-[#C62828] pl-4">
                <h3 className="text-sm font-bold text-gray-800 mb-6">Push Notifications</h3>
                <div className="space-y-4 mb-6">
                    {pushNotifications.map(item => renderToggle(item, togglePush))}
                </div>
            </div>

            {/* Email Notifications */}
            <div className="border-l-2 border-[#C62828] pl-4 mb-6">
                <h3 className="text-sm font-bold text-gray-800 mb-6">Email Notifications</h3>
                <div className="space-y-4">
                    {emailNotifications.map(item => renderToggle(item, toggleEmail))}
                </div>
            </div>

            <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#C62828] text-white text-xs font-bold rounded-lg hover:bg-[#B71C1C] transition-colors shadow-sm disabled:opacity-50"
            >
                {saving ? (
                    <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving...</>
                ) : saved ? (
                    <><Check className="w-3.5 h-3.5" /> Saved!</>
                ) : (
                    <><Save className="w-3.5 h-3.5" /> Save Notification Settings</>
                )}
            </button>
        </div>
    );
}
