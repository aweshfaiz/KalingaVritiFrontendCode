'use client';
import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle, MoreVertical, XCircle, User, Trash2, ChevronRight, ChevronDown } from 'lucide-react';

const disciples = [
    { id: 1, name: 'Priya Sharma', location: 'Mumbai', training: 'Since 2023', status: 'Active', image: '/images/shishya1.jpg', highlight: true }, // Highlight for demo
    { id: 2, name: 'Dr. Kavita Iyer', location: 'Pune', training: '2017 - 2022', status: 'Active', image: '/images/shishya2.jpg' },
    { id: 3, name: 'Meera Patel', location: 'Jaipur', training: 'Since 2019', status: 'Active', image: '/images/shishya3.jpg' },
    { id: 4, name: 'Anjal Deo', location: 'Bhopal', training: 'Active', status: 'Inactive', image: '/images/shishya4.jpg' },
    { id: 5, name: 'Priya Sharma', location: 'Mumbai', training: 'Since 2023', status: 'Active', image: '/images/shishya1.jpg' }, // Duplicate for list length
    { id: 6, name: 'Dr. Kavita Iyer', location: 'Pune', training: '2017 - 2022', status: 'Active', image: '/images/shishya2.jpg' },
    { id: 7, name: 'Meera Patel', location: 'Jaipur', training: 'Since 2019', status: 'Active', image: '/images/shishya3.jpg' },
    { id: 8, name: 'Anjal Deo', location: 'Bhopal', training: 'Active', status: 'Inactive', image: '/images/shishya4.jpg' },
];

function ActionMenu({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
    if (!isOpen) return null;

    return (
        <div className="absolute right-0 top-full mt-2 w-48 bg-[#8B1E1E] rounded-xl shadow-lg z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-1">
                <button className="w-full text-left px-4 py-2 text-white hover:bg-white/10 rounded-lg flex items-center justify-between group transition-colors">
                    <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Active</span>
                    </div>
                    <ChevronRight className="w-4 h-4 opacity-50" />
                </button>
                <button className="w-full text-left px-4 py-2 text-white hover:bg-white/10 rounded-lg flex items-center gap-2 transition-colors">
                    <User className="w-4 h-4" />
                    <span className="text-sm font-medium">View Profile</span>
                </button>
                <button className="w-full text-left px-4 py-2 text-white hover:bg-white/10 rounded-lg flex items-center gap-2 transition-colors border-t border-white/10 mt-1 pt-2">
                    <Trash2 className="w-4 h-4" />
                    <span className="text-sm font-medium">Remove</span>
                </button>
            </div>
        </div>
    );
}

export default function ShishyasMainList() {
    const [openMenuId, setOpenMenuId] = useState<number | null>(1); // Default open for first item as per screenshot
    const menuRef = useRef<HTMLDivElement>(null);

    // Close menu when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenuId(null);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);


    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">My Shishyas</h3>
                <button className="text-sm text-[#C62828] font-bold flex items-center gap-1 hover:underline">
                    View All <ArrowRight className="w-4 h-4" />
                </button>
            </div>

            <div className="overflow-x-auto min-h-[400px]"> {/* Min height to allow menu overflow */}
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="pb-4 text-xs uppercase text-gray-500 font-bold pl-2">Name</th>
                            <th className="pb-4 text-xs uppercase text-gray-500 font-bold">Location</th>
                            <th className="pb-4 text-xs uppercase text-gray-500 font-bold">Training</th>
                            <th className="pb-4 text-xs uppercase text-gray-500 font-bold text-right pr-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {disciples.map((d) => (
                            <tr key={d.id} className="group hover:bg-gray-50 transition-colors">
                                <td className="py-4 pl-2">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
                                            {/* Ideally use Next.js Image, but simple map for now */}
                                            <img src={d.image} alt={d.name} className="w-full h-full object-cover opacity-80" onError={(e) => { (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=' + d.name + '&background=random' }} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-900">{d.name}</p>
                                            <p className="text-xs text-gray-500">{d.location}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-4 text-sm text-gray-700 font-medium">{d.location}</td>
                                <td className="py-4 text-xs text-gray-500 uppercase font-medium">{d.training}</td>
                                <td className="py-4 text-right pr-2 relative">
                                    {d.id === openMenuId ? (
                                        <div ref={menuRef} className="inline-block relative">
                                            <button
                                                onClick={() => setOpenMenuId(null)}
                                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-[#8B1E1E] text-white shadow-md ring-2 ring-red-100 ring-offset-1"
                                            >
                                                <CheckCircle className="w-3.5 h-3.5" />
                                                Active
                                                <ChevronDown className="w-3.5 h-3.5 ml-1" />
                                            </button>
                                            <ActionMenu isOpen={true} onClose={() => setOpenMenuId(null)} />
                                        </div>
                                    ) : (
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setOpenMenuId(d.id);
                                            }}
                                            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all ${d.status === 'Active'
                                                    ? 'bg-[#8B1E1E] text-white hover:bg-[#7a1a1a]'
                                                    : 'bg-gray-600 text-white hover:bg-gray-700'
                                                }`}
                                        >
                                            {d.status === 'Active' ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                                            {d.status}
                                            <ChevronDown className="w-3.5 h-3.5 ml-1 opacity-70" />
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Locked Overlay if specific to user type, but ignoring for general list unless specified. 
                The screenshot showed a lock on "My Shishyas Progress" chart, not necessarily the list.
                Wait, looking at the previous analysis... "My Shishyas Progress" chart had the lock. 
                The Shishyas LIST itself seems fully visible in the new screenshot provided by the user (Screenshot 3 - Action Menu).
                Yes, Screenshot 3 shows the Action Menu open on "Priya Sharma".
                So no lock overlay here.
            */}
        </div>
    );
}
