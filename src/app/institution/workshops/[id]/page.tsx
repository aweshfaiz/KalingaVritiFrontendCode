// src/app/Institution_Module/workshops/[id]/page.tsx
'use client';
import React, { useState } from 'react';
import Header from '../../components/Header';
import { ArrowLeft, Calendar, MapPin, Clock, Edit2, PauseCircle, Download, FileText, Send, Eye, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function WorkshopDetailsPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('Overview');
    const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
    const [showPauseConfirm, setShowPauseConfirm] = useState(false);

    const tabs = ['Overview', 'Registrations', 'Messages', 'Settings'];

    const registrations = [
        { name: 'Ananya Das', email: 'ananya@mail.com', phone: '9XXXXXXXXX', experience: 'Intermediate', location: 'Kolkata', status: 'Pending' },
        { name: 'Ravi Kumar', email: 'ravi@mail.com', phone: '9XXXXXXXXX', experience: 'Beginner', location: 'Delhi', status: 'Confirmed' },
        { name: 'Priya Sharma', email: 'priya@mail.com', phone: '9XXXXXXXXX', experience: 'Advanced', location: 'Mumbai', status: 'Pending' },
    ];

    return (
        <div className="pb-12 min-h-screen bg-[#FFFBF7]">


            <main className="px-8 -mt-8 relative z-0">
                {/* Back Link */}
                <button onClick={() => router.back()} className="flex items-center gap-2 text-xs text-gray-500 mb-6 hover:text-gray-900 transition-colors">
                    <ArrowLeft className="w-3 h-3" />
                    Back to Workshops
                </button>

                {/* Workshop Header Info */}
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">Abhinaya Masterclass</h2>
                    <div className="flex items-center gap-4 mb-4">
                        <span className="bg-green-100 text-green-700 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-600"></div>
                            Open
                        </span>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span>18 Aug 2026</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span>Offline</span>
                        </div>
                        <div className="text-green-600 font-medium">₹1,500</div>
                    </div>
                </div>

                {/* Tabs Navigation */}
                <div className="flex gap-8 border-b border-gray-200 mb-8">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-3 text-sm font-medium transition-all relative ${activeTab === tab
                                ? 'text-[#8B1E1E]'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab}
                            {activeTab === tab && (
                                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#8B1E1E] rounded-t-full"></div>
                            )}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 min-h-[400px]">

                    {/* OVERVIEW TAB */}
                    {activeTab === 'Overview' && (
                        <div className="max-w-3xl animate-in fade-in duration-300">
                            <div className="mb-8">
                                <h3 className="text-sm font-semibold text-gray-900 mb-3">Workshop Description</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Intensive masterclass on facial expressions and storytelling in Odissi dance.
                                </p>
                            </div>

                            <div className="mb-8">
                                <h3 className="text-sm font-semibold text-gray-900 mb-3">Schedule Details</h3>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Clock className="w-4 h-4 text-gray-400" />
                                    <span>10:00 AM - 4:00 PM <span className="text-gray-400 ml-1">(6 hours)</span></span>
                                </div>
                            </div>

                            <div className="mb-10">
                                <h3 className="text-sm font-semibold text-gray-900 mb-3">Capacity</h3>
                                <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                                    <div className="bg-green-700 h-2 rounded-full w-[60%]"></div>
                                </div>
                                <div className="flex justify-end text-xs text-gray-500">24 / 40</div>
                            </div>

                            <div className="flex gap-4">
                                {!showPauseConfirm ? (
                                    <>
                                        <button
                                            onClick={() => setShowPauseConfirm(true)}
                                            className="bg-[#B45309] text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-[#92400E] transition-colors shadow-sm shadow-yellow-900/10"
                                        >
                                            Pause Registration
                                        </button>
                                        <button className="bg-white border border-gray-200 text-gray-700 px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
                                            Edit Workshop
                                        </button>
                                    </>
                                ) : (
                                    <div className="w-full border border-yellow-200 bg-yellow-50 rounded-xl p-6 animate-in slide-in-from-bottom-2 duration-300">
                                        <h4 className="text-sm font-bold text-[#B45309] mb-2">Pause Registration</h4>
                                        <p className="text-xs text-gray-600 mb-6">Pausing will stop new registrations temporarily.</p>
                                        <div className="flex gap-3">
                                            <button className="bg-[#B45309] text-white px-6 py-2 rounded-lg text-xs font-medium hover:bg-[#92400E] transition-colors shadow-sm">
                                                Confirm Pause
                                            </button>
                                            <button
                                                onClick={() => setShowPauseConfirm(false)}
                                                className="bg-white border border-gray-200 text-gray-700 px-6 py-2 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* REGISTRATIONS TAB */}
                    {activeTab === 'Registrations' && (
                        <div className="animate-in fade-in duration-300">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-sm font-semibold text-gray-900">Registrations ({registrations.length})</h3>
                                <div className="flex gap-3">
                                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-50">
                                        <Download className="w-3.5 h-3.5" /> Export CSV
                                    </button>
                                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-50">
                                        <FileText className="w-3.5 h-3.5" /> Download PDF
                                    </button>
                                    <button
                                        onClick={() => setShowSubmitConfirm(true)}
                                        className="bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white px-4 py-2 rounded-lg text-xs font-medium hover:from-[#6D0E0E] hover:to-[#8B1E1E] flex items-center gap-2 transition-colors shadow-sm"
                                    >
                                        <Send className="w-3.5 h-3.5" /> Submit Final List
                                    </button>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-gray-100">
                                            <th className="py-4 px-2 text-xs font-medium text-gray-500">Name</th>
                                            <th className="py-4 px-2 text-xs font-medium text-gray-500">Email</th>
                                            <th className="py-4 px-2 text-xs font-medium text-gray-500">Phone</th>
                                            <th className="py-4 px-2 text-xs font-medium text-gray-500">Experience</th>
                                            <th className="py-4 px-2 text-xs font-medium text-gray-500">Location</th>
                                            <th className="py-4 px-2 text-xs font-medium text-gray-500">Status</th>
                                            <th className="py-4 px-2 text-xs font-medium text-gray-500 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {registrations.map((reg, idx) => (
                                            <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                                <td className="py-4 px-2 text-sm text-gray-900 font-medium">{reg.name}</td>
                                                <td className="py-4 px-2 text-sm text-gray-600">{reg.email}</td>
                                                <td className="py-4 px-2 text-sm text-gray-600">{reg.phone}</td>
                                                <td className="py-4 px-2 text-sm text-gray-600">{reg.experience}</td>
                                                <td className="py-4 px-2 text-sm text-gray-600">{reg.location}</td>
                                                <td className="py-4 px-2">
                                                    <span className={`text-[10px] px-2 py-1 rounded font-medium ${reg.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                                        }`}>
                                                        {reg.status}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-2 text-right">
                                                    <div className="flex justify-end gap-2 text-gray-400">
                                                        <button className="hover:text-gray-600"><Eye className="w-4 h-4" /></button>
                                                        <button className="hover:text-blue-600"><Send className="w-4 h-4" /></button>
                                                        <button className="hover:text-green-600"><Check className="w-4 h-4" /></button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Submit Confirmation Box */}
                            {showSubmitConfirm && (
                                <div className="mt-8 border border-[#8B1E1E]/20 bg-[#FFF5F5] rounded-xl p-6 animate-in slide-in-from-bottom-2 duration-300">
                                    <h4 className="text-sm font-bold text-[#8B1E1E] mb-2">Submit Final List</h4>
                                    <p className="text-xs text-gray-600 mb-6">Submitting will lock registrations permanently and mark this workshop as completed.</p>
                                    <div className="flex gap-3">
                                        <button className="bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white px-6 py-2 rounded-lg text-xs font-medium hover:from-[#6D0E0E] hover:to-[#8B1E1E] transition-colors shadow-sm">
                                            Submit
                                        </button>
                                        <button
                                            onClick={() => setShowSubmitConfirm(false)}
                                            className="bg-white border border-gray-200 text-gray-700 px-6 py-2 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* MESSAGES TAB */}
                    {activeTab === 'Messages' && (
                        <div className="h-64 flex flex-col items-center justify-center text-gray-400 animate-in fade-in duration-300">
                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                                <Send className="w-5 h-5 text-gray-400" />
                            </div>
                            <p className="text-sm">Message participants feature coming soon</p>
                        </div>
                    )}

                    {/* SETTINGS TAB */}
                    {activeTab === 'Settings' && (
                        <div className="h-64 flex flex-col items-center justify-center text-gray-400 animate-in fade-in duration-300">
                            <p className="text-sm">Workshop settings coming soon</p>
                        </div>
                    )}

                </div>
            </main>
        </div>
    );
}
