'use client';
import React from 'react';
import { ArrowRight, CheckCircle, XCircle } from 'lucide-react';

const disciples = [
    { id: 1, name: 'Priya Sharma', location: 'Mumbai', training: 'Since 2022', status: 'Active', initials: 'PS' },
    { id: 2, name: 'Dr. Kavita Iyer', location: 'Pune', training: '2017 - 2022', status: 'Active', initials: 'DKI' },
    { id: 3, name: 'Meera Patel', location: 'Jaipur', training: 'Since 2019', status: 'Active', image: true },
    { id: 4, name: 'Anjal Deo', location: 'Bhopal', training: 'Active', status: 'Inactive', initials: 'AD' },
];

export default function ShishyasTable() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6 col-span-2">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-gray-900">My Shishyas</h3>
                <button className="text-[10px] text-[#C62828] font-bold flex items-center gap-1 hover:underline">
                    View All <ArrowRight className="w-3 h-3" />
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="pb-2 text-[10px] uppercase text-gray-500 font-semibold pl-2">Name</th>
                            <th className="pb-2 text-[10px] uppercase text-gray-500 font-semibold">Location</th>
                            <th className="pb-2 text-[10px] uppercase text-gray-500 font-semibold">Training</th>
                            <th className="pb-2 text-[10px] uppercase text-gray-500 font-semibold text-right pr-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {disciples.map((d) => (
                            <tr key={d.id} className="group hover:bg-gray-50 transition-colors">
                                <td className="py-3 pl-2">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${d.image ? 'bg-orange-100 text-orange-600' : 'bg-gray-200 text-gray-500'}`}>
                                            {d.initials || 'MP'}
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-gray-900">{d.name}</p>
                                            <p className="text-[9px] text-gray-500">{d.location}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-3 text-xs text-gray-700">{d.location}</td>
                                <td className="py-3 text-[10px] text-gray-500 uppercase font-medium">{d.training}</td>
                                <td className="py-3 text-right pr-2">
                                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold ${d.status === 'Active'
                                            ? 'bg-[#8B1E1E] text-white'
                                            : 'bg-gray-600 text-white'
                                        }`}>
                                        {d.status === 'Active' ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                                        {d.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
