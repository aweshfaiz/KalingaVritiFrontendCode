// src/app/Institution_Module/sponsorship/page.tsx
'use client';
import React, { useState } from 'react';
import Header from '../components/Header';
import { ChevronRight, X, Send, Heart, MessageCircle, Share2, Bookmark, Upload, TrendingUp, Users, Target } from 'lucide-react';

export default function SponsorshipPage() {
    const [isAdding, setIsAdding] = useState(false);

    return (
        <div className="pb-12">

            {/* Manage Sponsorships Header */}
            <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">Manage Sponsorships</h2>
                <p className="text-sm text-gray-500">Track partners, boost promotions, and receive sponsorship enquiries for your events and initiatives.</p>
            </div>

            {/* Add Sponsor Form */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8 transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-sm font-semibold text-gray-700">Add Sponsor / Partner</h3>
                    {isAdding && (
                        <button onClick={() => setIsAdding(false)} className="text-gray-400 hover:text-gray-600">
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                {!isAdding ? (
                    <div onClick={() => setIsAdding(true)} className="cursor-pointer">
                        <input
                            type="text"
                            placeholder="Enter sponsor details to associate with your event brand."
                            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-400 bg-gray-50/50 hover:bg-gray-50 pointer-events-none"
                            readOnly
                        />
                    </div>
                ) : (
                    <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Sponsor Name*</label>
                            <input type="text" placeholder="Enter sponsor/brand name" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Contribution Type*</label>
                            <input type="text" placeholder="e.g., Financial, In-kind, Media" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Amount/Support*</label>
                            <input type="text" placeholder="Enter contribution value" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Logo*</label>
                            <div className="border border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 bg-white">
                                <Upload className="w-6 h-6 mb-2" />
                                <span className="text-xs">Upload sponsor logo</span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Website Link <span className="text-gray-400 font-normal">(optional)</span></label>
                            <input type="text" placeholder="Enter website link" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-1 focus:ring-[#8B1E1E] placeholder:text-gray-400" />
                        </div>

                        <div className="flex gap-3 pt-2">
                            <button className="bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white px-8 py-2.5 rounded-xl text-sm font-medium hover:from-[#6D0E0E] hover:to-[#8B1E1E] transition-colors flex items-center gap-2">
                                <Send className="w-4 h-4" />
                                Save
                            </button>
                            <button onClick={() => setIsAdding(false)} className="bg-white border border-gray-200 text-gray-700 px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Current Sponsors */}
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-semibold text-gray-700">Current Sponsors</h3>
                <button className="text-xs text-red-600 font-medium flex items-center hover:underline">
                    View More <ChevronRight className="w-3 h-3 ml-1" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                    { name: 'Heritage India Pvt Ltd', type: 'Media Partner', website: 'www.heritageindia.com', color: 'bg-[#8B1E1E]', initials: 'HI' },
                    { name: 'Bharatiya Cultural Foundation', type: 'Event Sponsor', website: 'www.bcfoundation.org', color: 'bg-[#8B1E1E]', initials: 'BCF' },
                    { name: 'Odisha Tourism Board', type: 'Travel Support', website: 'www.odishatourism.gov.in', color: 'bg-[#8B1E1E]', initials: 'OTB' },
                ].map((sponsor, i) => (
                    <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
                        <div className="flex items-start gap-3 mb-4">
                            <div className={`w-10 h-10 ${sponsor.color} rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0`}>
                                {sponsor.initials}
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-gray-900 leading-tight mb-1">{sponsor.name}</h4>
                                <p className="text-[10px] text-gray-500 mb-1">{sponsor.type}</p>
                                <a href="#" className="text-[10px] text-blue-500 hover:underline flex items-center gap-1">
                                    🌐 {sponsor.website}
                                </a>
                            </div>
                        </div>

                        <div className="mt-auto flex items-center gap-4 text-gray-400 text-[10px] border-t border-gray-50 pt-3">
                            <span className="flex items-center gap-1 hover:text-red-500 cursor-pointer">
                                <Heart className="w-3 h-3" /> {142 + i * 14}
                            </span>
                            <span className="flex items-center gap-1 hover:text-blue-500 cursor-pointer">
                                <MessageCircle className="w-3 h-3" /> {18 + i * 6}
                            </span>
                            <span className="flex items-center gap-1 hover:text-gray-600 cursor-pointer">
                                <Share2 className="w-3 h-3" /> {12 + i * 4}
                            </span>
                            <span className="flex items-center gap-1 hover:text-gray-800 cursor-pointer ml-auto">
                                <Bookmark className="w-3 h-3" />
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* ROI Insights */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-8">
                <h3 className="text-sm font-semibold text-gray-700 mb-6">ROI Insights</h3>

                <div className="grid grid-cols-3 gap-6 mb-8">
                    <div className="bg-[#FFF8F6] p-4 rounded-xl">
                        <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
                            <TrendingUp className="w-3 h-3 text-red-500" /> Sponsored Reach
                        </p>
                        <h4 className="text-xl font-bold text-gray-900">3,200</h4>
                        <p className="text-[10px] text-green-600 font-medium">+33% this month</p>
                    </div>
                    <div className="bg-[#FFF8F6] p-4 rounded-xl">
                        <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
                            <Target className="w-3 h-3 text-green-600" /> Conversion Rate
                        </p>
                        <h4 className="text-xl font-bold text-gray-900">14.2%</h4>
                        <p className="text-[10px] text-green-600 font-medium">+2.8% increase</p>
                    </div>
                    <div className="bg-[#FFF8F6] p-4 rounded-xl">
                        <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
                            <Users className="w-3 h-3 text-orange-500" /> Audience Source
                        </p>
                        <h4 className="text-xl font-bold text-gray-900">62%</h4>
                        <p className="text-[10px] text-gray-500 font-medium">From sponsored posts</p>
                    </div>
                </div>

                {/* Simple Line Chart SVG Representation */}
                <div className="relative h-48 w-full">
                    {/* Y-Axis Labels */}
                    <div className="absolute left-0 top-0 bottom-6 flex flex-col justify-between text-[10px] text-gray-400 w-8">
                        <span>3200</span>
                        <span>2400</span>
                        <span>1600</span>
                        <span>800</span>
                        <span>0</span>
                    </div>
                    {/* Chart Area */}
                    <div className="absolute left-10 right-0 top-2 bottom-6 border-l border-b border-gray-100">
                        {/* Grid Lines */}
                        <div className="absolute top-0 w-full h-px bg-gray-50"></div>
                        <div className="absolute top-1/4 w-full h-px bg-gray-50"></div>
                        <div className="absolute top-2/4 w-full h-px bg-gray-50"></div>
                        <div className="absolute top-3/4 w-full h-px bg-gray-50"></div>

                        {/* Line Path */}
                        <svg className="w-full h-full overflow-visible">
                            <path d="M0,80 L150,60 L300,40 L450,20 L600,0" fill="none" stroke="#C62828" strokeWidth="2" />
                            <circle cx="0" cy="80" r="4" fill="#C62828" />
                            <circle cx="150" cy="60" r="4" fill="#C62828" />
                            <circle cx="300" cy="40" r="4" fill="#C62828" />
                            <circle cx="450" cy="20" r="4" fill="#C62828" />
                            <circle cx="600" cy="0" r="4" fill="#C62828" />
                        </svg>
                    </div>
                    {/* X-Axis Labels */}
                    <div className="absolute left-10 right-0 bottom-0 flex justify-between text-[10px] text-gray-400 px-0">
                        <span>Oct</span>
                        <span>Nov</span>
                        <span>Dec</span>
                        <span>Jan</span>
                    </div>
                </div>
            </div>

            {/* Sponsor Enquiries */}
            <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-4">Sponsor Enquiries</h3>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-50 overflow-hidden">
                    <div className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start mb-1">
                            <h4 className="text-xs font-semibold text-gray-900">New sponsorship request</h4>
                            <span className="text-[10px] text-gray-400">2 days ago</span>
                        </div>
                        <p className="text-[10px] text-gray-500">From: Tech Corp India</p>
                    </div>
                    <div className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start mb-1">
                            <h4 className="text-xs font-semibold text-gray-900">Partnership proposal</h4>
                            <span className="text-[10px] text-gray-400">6 days ago</span>
                        </div>
                        <p className="text-[10px] text-gray-500">From: Cultural Heritage Trust</p>
                    </div>
                    <div className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start mb-1">
                            <h4 className="text-xs font-semibold text-gray-900">Patron message</h4>
                            <span className="text-[10px] text-gray-400">1 week ago</span>
                        </div>
                        <p className="text-[10px] text-gray-500">From: Ravi Kumar</p>
                    </div>
                </div>
            </div>


        </div>
    );
}
