'use client';
import React from 'react';
import { Users, MapPin, Calendar, ChevronDown } from 'lucide-react';

export default function FilterBar() {
    return (
        <div className="flex flex-wrap gap-4 mb-6">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-lg text-sm text-gray-600 hover:bg-gray-50 shadow-sm">
                <Users className="w-4 h-4 text-gray-500" />
                <span>Active</span>
                <ChevronDown className="w-4 h-4 text-gray-400 ml-2" />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-lg text-sm text-gray-600 hover:bg-gray-50 shadow-sm">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span>Location</span>
                <ChevronDown className="w-4 h-4 text-gray-400 ml-2" />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-lg text-sm text-gray-600 hover:bg-gray-50 shadow-sm">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span>Year</span>
                <ChevronDown className="w-4 h-4 text-gray-400 ml-2" />
            </button>
        </div>
    );
}
