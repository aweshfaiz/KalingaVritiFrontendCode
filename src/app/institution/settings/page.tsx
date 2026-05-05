// src/app/Institution_Module/settings/page.tsx
'use client';
import React, { useState } from 'react';
import Header from '../components/Header';
import { Plus, Trash2, AlertTriangle, Check } from 'lucide-react';

export default function SettingsPage() {
    const [notifications, setNotifications] = useState({
        messages: true,
        enquiries: true,
        comments: false,
        follows: false
    });

    const toggleNotification = (key: keyof typeof notifications) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="pb-12">

            <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">Settings</h2>
                <p className="text-sm text-gray-500">Manage your institute page configuration</p>
            </div>

            <div className="space-y-8 max-w-4xl">

                {/* Institute Information */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-700 mb-6">Institute Information</h3>

                    <div className="space-y-5">
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Institute Name</label>
                            <input
                                type="text"
                                defaultValue="Nritya Kala Academy"
                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Description</label>
                            <textarea
                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] min-h-[100px] resize-none"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Contact Email</label>
                                <input
                                    type="text"
                                    defaultValue="info@nrityakala.org"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Contact Phone</label>
                                <input
                                    type="text"
                                    defaultValue="+91 98765 43210"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E]"
                                />
                            </div>
                        </div>

                        <div className="pt-2">
                            <button className="bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:from-[#6D0E0E] hover:to-[#8B1E1E] transition-colors shadow-sm shadow-red-900/10">
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>

                {/* Page Roles */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-sm font-semibold text-gray-700">Page Roles</h3>
                        <button className="text-xs text-[#8B1E1E] border border-[#8B1E1E]/20 bg-[#FFF5F5] px-3 py-1.5 rounded-lg font-medium hover:bg-[#FFE0E0] transition-colors flex items-center gap-1">
                            <Plus className="w-3 h-3" /> Add Admin
                        </button>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#8B1E1E] rounded-full flex items-center justify-center text-white text-xs font-medium">
                                    MP
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-900">Dr. Madhavi Patnaik</h4>
                                    <p className="text-[10px] text-gray-400">madhavi@nrityakala.org</p>
                                </div>
                            </div>
                            <span className="text-[10px] text-[#8B1E1E] bg-[#FFF5F5] px-2 py-1 rounded font-medium">Owner</span>
                        </div>

                        <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#C62828] rounded-full flex items-center justify-center text-white text-xs font-medium">
                                    SM
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-900">Guru Sanjay Mishra</h4>
                                    <p className="text-[10px] text-gray-400">sanjay@nrityakala.org</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-[10px] text-orange-600 bg-orange-50 px-2 py-1 rounded font-medium">Admin</span>
                                <button className="text-gray-400 hover:text-red-500">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Notifications */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-700 mb-6">Notifications</h3>
                    <div className="space-y-4">
                        {Object.entries(notifications).map(([key, value]) => (
                            <div key={key} className="flex items-center justify-between">
                                <span className="text-sm text-gray-600 capitalize">{key}</span>
                                {/* Toggle Switch */}
                                <button
                                    onClick={() => toggleNotification(key as keyof typeof notifications)}
                                    className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${value ? 'bg-[#8B1E1E]' : 'bg-gray-200'
                                        }`}
                                >
                                    <div
                                        className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${value ? 'translate-x-5' : 'translate-x-0'
                                            }`}
                                    />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Privacy & Visibility */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-700 mb-6">Privacy & Visibility</h3>

                    <div className="space-y-5">
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Page Visibility</label>
                            <input
                                type="text"
                                disabled
                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none bg-gray-50"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Who can send messages</label>
                            <input
                                type="text"
                                disabled
                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none bg-gray-50"
                            />
                        </div>
                    </div>
                </div>

                {/* Danger Zone */}
                <div className="border border-red-200 bg-red-50/30 rounded-3xl p-8 shadow-sm">
                    <div className="flex items-start gap-4">
                        <div className="p-2 bg-red-100 rounded-full shrink-0">
                            <AlertTriangle className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-red-600 mb-1">Danger Zone</h3>
                            <p className="text-xs text-gray-500 mb-4 leading-relaxed max-w-lg">
                                Once you delete this page, there is no going back. All courses, posts, followers, and data will be permanently removed.
                            </p>
                            <button className="bg-[#C62828] text-white px-6 py-2.5 rounded-xl text-xs font-medium hover:bg-[#8B1E1E] transition-colors shadow-sm">
                                Delete Page
                            </button>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}
