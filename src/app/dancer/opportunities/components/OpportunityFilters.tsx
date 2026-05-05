// src/app/User_module/opportunities/components/OpportunityFilters.tsx
import React from 'react';
import { MapPin, Calendar, Briefcase, GraduationCap, DollarSign, ArrowUpDown } from 'lucide-react';

export default function OpportunityFilters() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 bg-white p-3 rounded-xl border border-gray-100 shadow-sm mb-6">
            <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                </div>
                <select className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 focus:outline-none focus:border-[#C62828] appearance-none cursor-pointer hover:bg-gray-50 transition-colors">
                    <option>Location</option>
                    <option>Mumbai</option>
                    <option>Delhi</option>
                    <option>Bhubaneswar</option>
                </select>
            </div>

            <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                </div>
                <select className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 focus:outline-none focus:border-[#C62828] appearance-none cursor-pointer hover:bg-gray-50 transition-colors">
                    <option>Date Range</option>
                    <option>This Week</option>
                    <option>Next Month</option>
                </select>
            </div>

            <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Briefcase className="w-3.5 h-3.5 text-gray-400" />
                </div>
                <select className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 focus:outline-none focus:border-[#C62828] appearance-none cursor-pointer hover:bg-gray-50 transition-colors">
                    <option>Type</option>
                    <option>Performance</option>
                    <option>Workshop</option>
                    <option>Audition</option>
                </select>
            </div>

            <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <GraduationCap className="w-3.5 h-3.5 text-gray-400" />
                </div>
                <select className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 focus:outline-none focus:border-[#C62828] appearance-none cursor-pointer hover:bg-gray-50 transition-colors">
                    <option>Experience</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                </select>
            </div>

            <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <DollarSign className="w-3.5 h-3.5 text-gray-400" />
                </div>
                <select className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 focus:outline-none focus:border-[#C62828] appearance-none cursor-pointer hover:bg-gray-50 transition-colors">
                    <option>Payment</option>
                    <option>Paid</option>
                    <option>Unpaid</option>
                    <option>Stipend</option>
                </select>
            </div>

            <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
                </div>
                <select className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600 focus:outline-none focus:border-[#C62828] appearance-none cursor-pointer hover:bg-gray-50 transition-colors">
                    <option>Sort By</option>
                    <option>Newest</option>
                    <option>Deadline</option>
                </select>
            </div>
        </div>
    );
}
