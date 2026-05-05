// src/app/User_module/opportunities/components/OpportunitiesHeader.tsx
import React from 'react';
import { Search, Sparkles, TrendingUp, Clock, Star } from 'lucide-react';

export default function OpportunitiesHeader() {
    return (
        <div className="space-y-6">
            {/* Banner Section */}
            <div className="bg-gradient-to-r from-[#8B1E1E] to-[#A52A2A] rounded-2xl p-8 text-white flex flex-col md:flex-row gap-8 items-center relative overflow-hidden shadow-lg">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16"></div>

                <div className="flex-1 space-y-6 z-10 w-full">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                                <Sparkles className="w-4 h-4 text-white" />
                            </div>
                            <h1 className="text-xl font-bold">Opportunities</h1>
                        </div>
                        <p className="text-sm text-red-100 max-w-lg">
                            Discover events, performances, workshops, and collaborations curated for your Odissi journey.
                        </p>
                    </div>

                    <div className="relative max-w-xl">
                        <input
                            type="text"
                            placeholder="Search opportunities by title, organizer, or location..."
                            className="w-full pl-10 pr-4 py-3.5 bg-white text-gray-900 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-300 shadow-sm"
                        />
                        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="flex gap-3 z-10 shrink-0">
                    <div className="bg-white rounded-xl p-4 w-28 shadow-sm flex flex-col justify-between h-28">
                        <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mb-2">
                            <Sparkles className="w-4 h-4" />
                        </div>
                        <div>
                            <span className="text-2xl font-bold text-gray-900 block">42</span>
                            <span className="text-[10px] text-gray-500 font-medium">New This Week</span>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-4 w-28 shadow-sm flex flex-col justify-between h-28">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-2">
                            <TrendingUp className="w-4 h-4" />
                        </div>
                        <div>
                            <span className="text-2xl font-bold text-gray-900 block">156</span>
                            <span className="text-[10px] text-gray-500 font-medium">Total Active</span>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-4 w-28 shadow-sm flex flex-col justify-between h-28">
                        <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 mb-2">
                            <Clock className="w-4 h-4" />
                        </div>
                        <div>
                            <span className="text-2xl font-bold text-gray-900 block">8</span>
                            <span className="text-[10px] text-gray-500 font-medium">Ending Soon</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Filters */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                <span className="text-xs font-semibold text-gray-500 shrink-0">Quick Filters:</span>

                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#C62828] text-[#C62828] rounded-full text-xs font-semibold shadow-sm shadow-red-900/5 hover:bg-red-50 transition-colors shrink-0">
                    <Star className="w-3 h-3 fill-current" /> Featured
                </button>

                {['This Weekend', 'Paid Opportunities', 'Advanced Level', 'Near Me'].map((filter) => (
                    <button key={filter} className="px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-full text-xs font-medium hover:border-gray-300 hover:bg-gray-50 transition-colors shrink-0">
                        {filter}
                    </button>
                ))}
            </div>
        </div>
    );
}
