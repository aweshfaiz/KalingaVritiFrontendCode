// src/app/User_module/opportunities/components/SavedAppliedLists.tsx
import React from 'react';
import { Bookmark, Send, ChevronRight } from 'lucide-react';

export default function SavedAppliedLists() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Saved Opportunities */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <div className="flex items-center gap-2 mb-6">
                    <Bookmark className="w-5 h-5 text-[#C62828]" />
                    <h3 className="text-lg font-bold text-gray-900">Saved Opportunities</h3>
                </div>

                <div className="space-y-4">
                    {[
                        { title: 'Odissi Summer Intensive 2025', org: 'Srjan Dance Academy', status: 'Deadline: Dec 30, 2024' },
                        { title: 'Classical Dance Festival - Chennai', org: 'Kalakshetra Foundation', status: 'Deadline: Jan 15, 2025' },
                        { title: 'Contemporary Fusion Collaboration', org: 'Attakkalari Centre', status: 'Deadline: Jan 5, 2025' },
                        { title: 'Teaching Opportunity - Odissi Basics', org: 'Mumbai Dance Institute', status: 'Deadline: Dec 28, 2024' },
                    ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-xl transition-colors group cursor-pointer border border-transparent hover:border-gray-100">
                            <div>
                                <h4 className="text-sm font-bold text-gray-900 mb-0.5">{item.title}</h4>
                                <p className="text-[10px] text-gray-500 mb-1">{item.org}</p>
                                <div className="flex items-center gap-1 text-[10px] text-[#C62828]">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#C62828]"></span>
                                    {item.status}
                                </div>
                            </div>
                            <button className="text-xs text-[#C62828] font-bold flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                View <ChevronRight className="w-3 h-3" />
                            </button>
                        </div>
                    ))}
                </div>

                <button className="w-full mt-6 py-2.5 border border-gray-200 text-gray-600 text-xs font-bold rounded-lg hover:bg-gray-50 transition-colors">
                    View All Saved
                </button>
            </div>

            {/* Applied Opportunities */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <div className="flex items-center gap-2 mb-6">
                    <Send className="w-5 h-5 text-[#C62828]" />
                    <h3 className="text-lg font-bold text-gray-900">Applied Opportunities</h3>
                </div>

                <div className="space-y-4">
                    {[
                        { title: 'National Odissi Festival 2024', org: 'Sangeet Natak Akademi', date: 'Nov 20, 2024', status: 'Shortlisted', color: 'bg-green-100 text-green-700' },
                        { title: 'Intensive Abhinaya Workshop', org: 'Nrityagram Dance Ensemble', date: 'Nov 18, 2024', status: 'Pending', color: 'bg-orange-100 text-orange-700' },
                        { title: 'Contemporary Fusion Audition', org: 'Kolkata Dance Foundation', date: 'Nov 10, 2024', status: 'Finalized', color: 'bg-blue-100 text-blue-700' },
                        { title: 'Theatre Production - Lead Dancer', org: 'Ranga Shankara Theatre', date: 'Nov 5, 2024', status: 'Pending', color: 'bg-orange-100 text-orange-700' },
                    ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-xl transition-colors group cursor-pointer border border-transparent hover:border-gray-100">
                            <div>
                                <h4 className="text-sm font-bold text-gray-900 mb-0.5">{item.title}</h4>
                                <p className="text-[10px] text-gray-500 mb-1">{item.org}</p>
                                <p className="text-[10px] text-gray-400">Applied: {item.date}</p>
                            </div>
                            <div className="text-right">
                                <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide ${item.color}`}>
                                    {item.status}
                                </span>
                                <button className="text-xs text-[#C62828] font-bold flex items-center justify-end gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity mt-1 w-full">
                                    Details <ChevronRight className="w-3 h-3" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="w-full mt-6 py-2.5 border border-gray-200 text-gray-600 text-xs font-bold rounded-lg hover:bg-gray-50 transition-colors">
                    View All Applications
                </button>
            </div>
        </div>
    );
}
