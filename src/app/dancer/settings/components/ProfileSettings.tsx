// src/app/User_module/settings/components/ProfileSettings.tsx
import React from 'react';
import { Save, Upload, Plus } from 'lucide-react';

export default function ProfileSettings() {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
            <div className="mb-8">
                <h2 className="text-lg font-bold text-gray-900">Profile Settings</h2>
                <p className="text-xs text-gray-500 mt-1">Customize how you appear to organisers, institutions, and fellow dancers.</p>
            </div>

            {/* Dance Profile Details */}
            <div className="mb-8 border-l-2 border-[#C62828] pl-4">
                <h3 className="text-sm font-bold text-gray-800 mb-6">Dance Profile Details</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">Expertise Level</label>
                        <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C62828] transition-colors">
                            <option>Professional</option>
                            <option>Mid-Level</option>
                            <option>Beginner</option>
                        </select>
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">Years of Training</label>
                        <input type="number" defaultValue="12" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C62828] transition-colors" />
                    </div>
                    <div className="md:col-span-1 space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">Guru / School Name</label>
                        <input type="text" defaultValue="Guru Meera Patel" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#C62828] transition-colors" />
                    </div>
                    <div className="md:col-span-1 space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500">Performance Styles</label>
                        <div className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-sm h-[42px]"></div>
                    </div>
                </div>

                {/* Availability */}
                <div className="mb-6">
                    <label className="text-xs font-semibold text-gray-500 block mb-2">Weekly Availability</label>
                    <div className="flex flex-wrap gap-2 mb-6">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                            <button key={day} className={`px-4 py-2 rounded-lg text-xs font-medium bg-white border ${day === 'Sat' || day === 'Sun' ? 'border-[#C62828] text-[#C62828]' : 'border-gray-200 text-gray-500'}`}>
                                {day}
                            </button>
                        ))}
                    </div>
                </div>

                <button className="flex items-center gap-2 px-6 py-2.5 bg-[#C62828] text-white text-xs font-bold rounded-lg hover:bg-[#B71C1C] transition-colors shadow-sm shadow-red-900/10">
                    <Save className="w-3.5 h-3.5" /> Save Changes
                </button>
            </div>

            {/* Media Management */}
            <div className="border-l-2 border-[#C62828] pl-4">
                <h3 className="text-sm font-bold text-gray-800 mb-6">Media Management</h3>

                <div className="space-y-6">
                    <div>
                        <label className="text-xs font-semibold text-gray-500 block mb-3">Dance Videos</label>
                        <div className="grid grid-cols-4 gap-4">
                            <div className="aspect-video bg-black rounded-lg"></div>
                            <div className="aspect-video bg-black rounded-lg"></div>
                            <div className="aspect-video bg-black rounded-lg"></div>
                            <button className="aspect-video border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:border-gray-300 hover:bg-gray-50 transition-colors">
                                <Upload className="w-5 h-5 mb-1" />
                                <span className="text-[10px]">Upload</span>
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-semibold text-gray-500 block mb-3">Photos</label>
                        <div className="grid grid-cols-4 gap-4">
                            <div className="aspect-square bg-black rounded-lg"></div>
                            <div className="aspect-square bg-black rounded-lg"></div>
                            <div className="aspect-square bg-black rounded-lg"></div>
                            <button className="aspect-square border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:border-gray-300 hover:bg-gray-50 transition-colors">
                                <Upload className="w-5 h-5 mb-1" />
                                <span className="text-[10px]">Upload</span>
                            </button>
                        </div>
                    </div>

                    <div className="space-y-3 pt-2">
                        <p className="text-xs font-semibold text-gray-500">Organize Portfolio Sections</p>

                        <div className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 cursor-move">
                            <span className="text-xs font-medium text-gray-700">Performances</span>
                            <Plus className="w-4 h-4 text-[#C62828]" />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 cursor-move">
                            <span className="text-xs font-medium text-gray-700">Rehearsals</span>
                            <Plus className="w-4 h-4 text-[#C62828]" />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 cursor-move">
                            <span className="text-xs font-medium text-gray-700">Photoshoots</span>
                            <Plus className="w-4 h-4 text-[#C62828]" />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 cursor-move">
                            <span className="text-xs font-medium text-gray-700">Behind the Scenes</span>
                            <Plus className="w-4 h-4 text-[#C62828]" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
