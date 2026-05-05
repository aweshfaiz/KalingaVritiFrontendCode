// src/app/institution/workshops/page.tsx
'use client';
import React, { useState } from 'react';
import CreateWorkshopForm from './components/CreateWorkshopForm';
import { useRouter } from 'next/navigation';
import { Plus, Calendar, MapPin, Users, Heart, MessageCircle, Share2, Eye, CheckCircle2, PauseCircle, PlayCircle, Edit2, Trash2, StopCircle } from 'lucide-react';

const tabs = ['Upcoming', 'Ongoing', 'Completed', 'Paused', 'Cancelled', 'Draft'];

const workshops = [
    // UPCOMING (Existing)
    {
        id: 1,
        title: 'Abhinaya Masterclass',
        type: 'Masterclass',
        guru: 'Guru Meera Patel',
        date: '18 Aug 2026',
        location: 'Offline',
        price: '₹1,500',
        registered: '24 / 40 registered',
        status: 'Upcoming',
        likes: 64,
        comments: 12,
        shares: 21,
        views: 820
    },
    {
        id: 2,
        title: 'Tribhanga Workshop',
        type: 'Workshop',
        guru: 'Guru Anjali Nair',
        date: '25 Sep 2026',
        location: 'Hybrid',
        price: '₹1,200',
        registered: '18 / 30 registered',
        status: 'Upcoming',
        likes: 42,
        comments: 8,
        shares: 15,
        views: 560
    },
    // ONGOING
    {
        id: 3,
        title: 'Rhythm & Footwork Intensive',
        type: 'Workshop',
        guru: 'Guru Ramesh Rao',
        date: '12 Oct 2026',
        location: 'Offline',
        price: '₹1,000',
        registered: '32 / 35 registered',
        status: 'Ongoing',
        likes: 58,
        comments: 14,
        shares: 19,
        views: 720
    },
    // PAUSED
    {
        id: 4,
        title: 'Summer Dance Retreat 2025',
        type: 'Retreat',
        guru: 'Guru Lakshmi Iyer',
        date: '15 Jun 2025',
        location: 'Offline',
        price: '₹2,500',
        registered: '38 / 40 registered',
        status: 'Paused',
        likes: 156,
        comments: 42,
        shares: 68,
        views: 2400
    },
    // COMPLETED
    {
        id: 5,
        title: 'Classical Basics',
        type: 'Workshop',
        guru: 'Guru Dev',
        date: '10 Jan 2025',
        location: 'Online',
        price: '₹500',
        registered: '50 / 50 registered',
        status: 'Completed',
        likes: 200,
        comments: 45,
        shares: 30,
        views: 1200
    },
    // DRAFT
    {
        id: 6,
        title: 'Mudra Basics',
        type: 'Workshop',
        guru: 'Guru Kavita Sen',
        date: 'TBD',
        location: 'Online',
        price: '₹800',
        registered: null,
        status: 'Draft',
        likes: null,
        comments: null,
        shares: null,
        views: null
    }
];

export default function WorkshopsPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('Upcoming');
    const [isCreating, setIsCreating] = useState(false);

    const filteredWorkshops = workshops.filter(w => w.status === activeTab);

    return (
        <div className="pb-12">
            {/* Create Workshop Section */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8 transition-all duration-300">
                {!isCreating ? (
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setIsCreating(true)}>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">Workshops</h2>
                            <p className="text-sm text-gray-500 mt-1">Create, manage, and track paid workshops and masterclasses.</p>
                        </div>
                        <button className="bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:from-[#6D0E0E] hover:to-[#8B1E1E] transition-colors flex items-center gap-2 shadow-sm shadow-red-900/10">
                            <Plus className="w-4 h-4" />
                            Create Workshop
                        </button>
                    </div>
                ) : (
                    <CreateWorkshopForm onCancel={() => setIsCreating(false)} />
                )}
            </div>

            {/* Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-4 mb-2 no-scrollbar">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${activeTab === tab
                            ? 'bg-[#8B1E1E] text-white border-[#8B1E1E]'
                            : 'bg-white text-gray-600 border-gray-100 hover:bg-gray-50'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Grid */}
            {filteredWorkshops.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredWorkshops.map((workshop) => (
                        <div
                            key={workshop.id}
                            onClick={() => workshop.status === 'Upcoming' ? router.push(`/institution/workshops/${workshop.id}`) : null}
                            className={`bg-white rounded-3xl p-6 shadow-sm border border-gray-100 group hover:border-gray-200 transition-colors ${workshop.status === 'Upcoming' ? 'cursor-pointer' : ''}`}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-sm font-bold text-gray-900 mb-1">{workshop.title}</h3>
                                    <p className="text-xs text-gray-500 mb-1">
                                        {workshop.type && workshop.type}
                                    </p>
                                    <p className="text-xs text-gray-400">{workshop.guru}</p>
                                </div>

                                {/* Action Icons based on Status */}
                                <div className="flex gap-3 text-gray-400">
                                    {workshop.status === 'Draft' ? (
                                        <>
                                            <button className="hover:text-blue-600 transition-colors"><Edit2 className="w-4 h-4" /></button>
                                            <button className="hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                                        </>
                                    ) : workshop.status === 'Ongoing' ? (
                                        <>
                                            <button className="hover:text-[#8B1E1E] transition-colors"><CheckCircle2 className="w-4 h-4" /></button>
                                            <button className="hover:text-gray-600 transition-colors"><PauseCircle className="w-4 h-4" /></button>
                                        </>
                                    ) : workshop.status === 'Paused' ? (
                                        <>
                                            <button className="hover:text-[#8B1E1E] transition-colors"><PlayCircle className="w-4 h-4" /></button>
                                            <button className="hover:text-gray-600 transition-colors"><CheckCircle2 className="w-4 h-4" /></button>
                                        </>
                                    ) : (
                                        <>
                                            <button className="hover:text-[#8B1E1E] transition-colors"><CheckCircle2 className="w-4 h-4" /></button>
                                            {/* Vertical Dots */}
                                            <div className="flex gap-0.5 mt-1 cursor-pointer hover:opacity-70">
                                                <div className="w-1 h-3.5 bg-gray-300 rounded-full"></div>
                                                <div className="w-1 h-3.5 bg-gray-300 rounded-full"></div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2 mb-6 border-t border-dashed border-gray-100 pt-4">
                                <div className="flex items-center gap-2 text-xs text-gray-600">
                                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                                    <span>{workshop.date}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-gray-600">
                                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                                    <span>{workshop.location}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-green-600 font-medium">
                                    <span>{workshop.price}</span>
                                </div>
                                {workshop.registered && (
                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                        <Users className="w-3.5 h-3.5 text-gray-400" />
                                        <span>{workshop.registered}</span>
                                    </div>
                                )}
                            </div>

                            {workshop.status === 'Draft' ? (
                                <div className="pt-4 border-t border-gray-50">
                                    <button className="w-full bg-[#8B1E1E] text-white py-2 rounded-xl text-xs font-medium hover:bg-[#6D0E0E] transition-colors shadow-sm">
                                        Post
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                    <div className="flex items-center gap-4 text-gray-400 text-[10px]">
                                        <span className="flex items-center gap-1 hover:text-red-500 cursor-pointer">
                                            <Heart className="w-3.5 h-3.5" /> {workshop.likes}
                                        </span>
                                        <span className="flex items-center gap-1 hover:text-blue-500 cursor-pointer">
                                            <MessageCircle className="w-3.5 h-3.5" /> {workshop.comments}
                                        </span>
                                        <span className="flex items-center gap-1 hover:text-gray-600 cursor-pointer">
                                            <Share2 className="w-3.5 h-3.5" /> {workshop.shares}
                                        </span>
                                    </div>
                                    <span className="flex items-center gap-1 text-gray-400 text-[10px]">
                                        <Eye className="w-3.5 h-3.5" /> {workshop.views}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
                    <p className="text-sm text-gray-400">No workshops in this category.</p>
                </div>
            )
            }
        </div >
    );
}
