// src/app/dancer/settings/components/AccountSettings.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Save, Lock, Smartphone, Laptop, Shield, Loader2, Check, X } from 'lucide-react';
import { updateAccountSettings } from '@/lib/actions/profile';
import type { PrivateProfileDTO } from '@/types/dtos';
import LogoutButton from '@/app/components/LogoutButton';

interface AccountSettingsProps {
    profile: PrivateProfileDTO;
}

export default function AccountSettings({ profile }: AccountSettingsProps) {
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);

    const [formData, setFormData] = useState({
        display_name: profile.displayName,
        designation: profile.designation ?? '',
        phone: profile.phone ?? '',
        location: profile.location ?? '',
        organization_name: profile.organizationName ?? '',
        work_experience: profile.workExperience ?? '',
        city: profile.city ?? '',
        state: profile.state ?? '',
        country: profile.country ?? '',
    });

    // Sync form data when profile changes
    useEffect(() => {
        setFormData({
            display_name: profile.displayName,
            designation: profile.designation ?? '',
            phone: profile.phone ?? '',
            location: profile.location ?? '',
            organization_name: profile.organizationName ?? '',
            work_experience: profile.workExperience ?? '',
            city: profile.city ?? '',
            state: profile.state ?? '',
            country: profile.country ?? '',
        });
    }, [profile]);

    const handleSave = async () => {
        setSaving(true);
        setError(null);

        try {
            const result = await updateAccountSettings({
                displayName: formData.display_name,
                designation: formData.designation,
                phone: formData.phone,
                location: formData.location,
                organizationName: formData.organization_name,
                workExperience: formData.work_experience,
                city: formData.city,
                state: formData.state,
                country: formData.country,
            });

            if (result.success) {
                setSaved(true);
                setTimeout(() => setSaved(false), 2000);
            } else {
                setError(result.error || 'Failed to save changes');
            }
        } catch (err) {
            console.error('[AccountSettings.handleSave]', err);
            setError('Failed to save changes');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
            <div className="mb-8">
                <h2 className="text-lg font-bold text-gray-900">Account Settings</h2>
                <p className="text-xs text-gray-500 mt-1">Manage your basic account details and security.</p>
            </div>

            {/* Error Message */}
            {error && (
                <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                </div>
            )}

            {/* Personal Information */}
            <div className="mb-8 border-l-2 border-[#C62828] pl-4">
                <h3 className="text-sm font-bold text-gray-800 mb-6">Personal Information</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">Full Name</label>
                        <input
                            type="text"
                            value={formData.display_name}
                            onChange={(e) => setFormData(prev => ({ ...prev, display_name: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C62828] transition-colors"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">Position / Designation</label>
                        <input
                            type="text"
                            value={formData.designation}
                            onChange={(e) => setFormData(prev => ({ ...prev, designation: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C62828] transition-colors"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">Organization / Department</label>
                        <input
                            type="text"
                            value={formData.organization_name}
                            onChange={(e) => setFormData(prev => ({ ...prev, organization_name: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C62828] transition-colors"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">Work Experience</label>
                        <input
                            type="text"
                            value={formData.work_experience}
                            onChange={(e) => setFormData(prev => ({ ...prev, work_experience: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C62828] transition-colors"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">Phone Number</label>
                        <input
                            type="text"
                            value={formData.phone}
                            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C62828] transition-colors"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">Email Address</label>
                        <input
                            type="email"
                            value={profile.email ?? ''}
                            disabled
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-400 cursor-not-allowed"
                        />
                        <p className="text-[10px] text-gray-400">Email cannot be changed</p>
                    </div>
                    <div className="md:col-span-1 space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">City / Location</label>
                        <input
                            type="text"
                            value={formData.location}
                            onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C62828] transition-colors"
                        />
                    </div>
                    <div className="md:col-span-1 space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">City</label>
                        <input
                            type="text"
                            value={formData.city}
                            onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C62828] transition-colors"
                        />
                    </div>
                    <div className="md:col-span-1 space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">State</label>
                        <input
                            type="text"
                            value={formData.state}
                            onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C62828] transition-colors"
                        />
                    </div>
                    <div className="md:col-span-1 space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">Country</label>
                        <input
                            type="text"
                            value={formData.country}
                            onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C62828] transition-colors"
                        />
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
                        <><Save className="w-3.5 h-3.5" /> Save Changes</>
                    )}
                </button>
            </div>

            {/* Security */}
            <div className="mb-8 border-l-2 border-[#C62828] pl-4">
                <h3 className="text-sm font-bold text-gray-800 mb-6">Security</h3>

                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-white hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-[#C62828]">
                                <Lock className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-gray-900">Change Password</h4>
                                <p className="text-xs text-gray-500">Update your account password</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setShowPasswordModal(true)}
                            className="px-4 py-1.5 border border-[#C62828] text-[#C62828] text-xs font-semibold rounded hover:bg-red-50 transition-colors"
                        >
                            Change
                        </button>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl bg-white hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                                <Shield className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-gray-900">Two-Factor Authentication</h4>
                                <p className="text-xs text-gray-500">Add extra security to your account</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${twoFactorEnabled ? 'bg-[#C62828]' : 'bg-gray-200'}`}
                        >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${twoFactorEnabled ? 'translate-x-4' : 'translate-x-0.5'}`} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Login Activity */}
            <div className="border-l-2 border-[#C62828] pl-4">
                <h3 className="text-sm font-bold text-gray-800 mb-6">Login Activity</h3>
                <p className="text-xs text-gray-500 mb-4">Devices where you&apos;re currently logged in</p>

                <div className="bg-gray-50 rounded-xl p-4 space-y-4">
                    <div className="bg-white p-3 rounded-lg border border-gray-100 flex items-start gap-3">
                        <Laptop className="w-5 h-5 text-gray-400 mt-1" />
                        <div>
                            <div className="flex items-center gap-2">
                                <h4 className="text-xs font-bold text-gray-900">Current Session</h4>
                                <span className="bg-green-100 text-green-700 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase">Current</span>
                            </div>
                            <p className="text-[10px] text-gray-500">{profile.location ?? 'Unknown location'} • Active now</p>
                        </div>
                    </div>

                    <LogoutButton variant="all-devices" className="w-full justify-center" />
                </div>
            </div>

            {/* Password Modal */}
            {showPasswordModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold">Change Password</h2>
                            <button onClick={() => setShowPasswordModal(false)}>
                                <X className="w-5 h-5 text-gray-400" />
                            </button>
                        </div>
                        <div className="space-y-4">
                            <input type="password" placeholder="Current password" className="w-full px-4 py-2.5 border rounded-lg text-sm placeholder:text-gray-400" />
                            <input type="password" placeholder="New password" className="w-full px-4 py-2.5 border rounded-lg text-sm placeholder:text-gray-400" />
                            <input type="password" placeholder="Confirm new password" className="w-full px-4 py-2.5 border rounded-lg text-sm placeholder:text-gray-400" />
                            <button className="w-full py-2.5 bg-[#C62828] text-white rounded-lg font-semibold text-sm">
                                Update Password
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
