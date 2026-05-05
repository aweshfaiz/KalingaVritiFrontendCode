'use client';
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Praveen', value: 15, color: '#8B1E1E' }, // Dark Red
    { name: 'Uttam', value: 25, color: '#C62828' }, // Red
    { name: 'Uttar-Madhyamik', value: 30, color: '#EF5350' }, // Light Red
    { name: 'Madhyamik', value: 20, color: '#EF9A9A' }, // Lighter Red
    { name: 'Prarambhik', value: 10, color: '#FFCDD2' }, // Pale Red
];

export default function ShishyaProgress() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-gray-900">My Shishyas Progress</h3>
                <button className="text-[10px] text-[#C62828] font-bold flex items-center gap-1 hover:underline">
                    View full analytics <ArrowRight className="w-3 h-3" />
                </button>
            </div>

            <div className="flex items-center relative z-10">
                <div className="h-40 w-40 relative flex-shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={45}
                                outerRadius={60}
                                startAngle={90}
                                endAngle={-270}
                                paddingAngle={2}
                                dataKey="value"
                                cornerRadius={4}
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-bold text-gray-900">15%</span>
                        <span className="text-[9px] text-gray-500 text-center leading-tight">of students are<br />on <strong className="text-gray-900">Praveen</strong> level</span>
                    </div>
                </div>

                <div className="ml-6 space-y-2 flex-1">
                    {data.map((item) => (
                        <div key={item.name} className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                            <span className="text-xs font-semibold text-gray-800">{item.name}</span>
                            <span className="text-[10px] text-gray-500">
                                {item.name === 'Praveen' ? '(Expert / Mastery)' :
                                    item.name === 'Uttam' ? '(Advanced)' :
                                        item.name === 'Uttar-Madhyamik' ? '(Intermediate)' :
                                            item.name === 'Madhyamik' ? '(Elementary / Improver)' :
                                                '(Foundation / Beginner)'}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Locked feature overlay simulation if needed, but clean design requested first. 
                Screenshot showed lock overlay in one version, but clean in another? 
                User said "current ones" for "mylineage" button.
                The second screenshot (My Shishyas Progress) has a lock overlay saying "This feature is locked. Upgrade to access it.".
                I should probably implement the locked state if that fits.
                Wait, the "Engagement Frequency" is also in the screenshot.
                The user provided TWO screenshots.
                One has "Engagement Frequency" and specific stats.
                The other has "My Shishyas Progress" with a Lock.
                Actually looking at 2nd screenshot (Engagement Frequency one), it seems to be the RIGHT column.
                The 1st screenshot shows the LEFT column (Lineage Growth, Shishyas Progress with LOCK).
                
                The user asks to "keep the current ones".
                I will implement the layout.
                The Shishya Progress chart in the screenshot HAS A LOCK.
                So I will add the lock overlay.
            */ }
            <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] flex flex-col items-center justify-center text-center z-20">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center mb-2 shadow-sm text-white">
                    🔒
                </div>
                <h4 className="text-sm font-bold text-[#8B1E1E] mb-1">This feature is locked. Upgrade to access it.</h4>
                <p className="text-xs text-gray-600 mb-3">Upgrade to access advanced content and tools.</p>
                <button className="bg-[#C62828] text-white text-xs font-bold px-4 py-1.5 rounded-full hover:bg-[#8B1E1E] transition-colors">
                    View Plans →
                </button>
            </div>
        </div>
    );
}
