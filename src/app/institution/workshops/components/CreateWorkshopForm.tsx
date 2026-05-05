// src/app/Institution_Module/workshops/components/CreateWorkshopForm.tsx
'use client';
import React from 'react';
import { Share2, X } from 'lucide-react';

interface CreateWorkshopFormProps {
    onCancel: () => void;
}

export default function CreateWorkshopForm({ onCancel }: CreateWorkshopFormProps) {
    return (
        <div className="animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">Create Workshop</h3>
                    <p className="text-sm text-gray-500">Set up a new paid workshop or masterclass</p>
                </div>
                <button onClick={onCancel} className="text-gray-400 hover:text-gray-600 p-1">
                    <X className="w-5 h-5" />
                </button>
            </div>

            <div className="mt-8 space-y-8">
                {/* Basic Info */}
                <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-4">Basic Info</h4>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Workshop Title*</label>
                            <input type="text" placeholder="e.g., Abhinaya Masterclass" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Dance Form*</label>
                                <input type="text" placeholder="e.g., Odissi" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Instructor / Guru Name*</label>
                                <input type="text" placeholder="e.g., Guru Meera Patel" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Description*</label>
                            <textarea placeholder="Brief description of the workshop" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] min-h-[100px] resize-none placeholder:text-gray-400" />
                        </div>
                    </div>
                </div>

                {/* Schedule */}
                <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-4">Schedule</h4>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Date*</label>
                            <input type="text" placeholder="18 Aug 2026" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Time*</label>
                            <input type="text" placeholder="10:00 AM - 4:00 PM" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Duration*</label>
                            <input type="text" placeholder="6 hours" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Mode*</label>
                            <input type="text" placeholder="Offline" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Location*</label>
                            <input type="text" placeholder="e.g., Main Studio, Bhubaneswar" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                        </div>
                    </div>
                </div>

                {/* Pricing */}
                <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-4">Pricing</h4>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Fee (₹)*</label>
                            <input type="text" placeholder="e.g., ₹1,500" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Seats Available*</label>
                            <input type="text" placeholder="e.g., 40" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                        </div>
                    </div>
                </div>

                {/* Media */}
                <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-4">Media</h4>
                    <div className="border border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 bg-white">
                        <Share2 className="w-6 h-6 mb-2 rotate-90" />
                        <span className="text-xs font-medium text-gray-600">Upload Workshop Banner</span>
                        <span className="text-[10px] text-gray-400 mt-1">PNG, JPG up to 5MB</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-gray-50">
                    <button className="bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white px-8 py-2.5 rounded-xl text-sm font-medium hover:from-[#6D0E0E] hover:to-[#8B1E1E] transition-colors shadow-sm">
                        Publish Workshop
                    </button>
                    <button className="bg-white border border-gray-200 text-gray-700 px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
                        Save as Draft
                    </button>
                    <button onClick={onCancel} className="text-gray-500 text-sm font-medium hover:text-gray-700 px-4">
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}
