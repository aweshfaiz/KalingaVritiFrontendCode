'use client';
import React from 'react';
import { ArrowRight } from 'lucide-react';
import TreeNodeCard from './TreeNodeCard';

export default function LineageTreeView() {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative min-h-[800px]">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold text-gray-900">My Lineage Tree</h3>
                <button className="text-sm text-[#C62828] font-bold flex items-center gap-1 hover:underline">
                    View All <ArrowRight className="w-4 h-4" />
                </button>
            </div>

            <div className="pl-4 md:pl-10 py-4 relative">
                {/* Vertical Line connecting Root to Child */}
                <div className="absolute left-[70px] md:left-[94px] top-[140px] bottom-[150px] w-0.5 bg-[#FFCF87] z-0"></div>

                {/* Root Node: Madhavi Das */}
                <div className="mb-16 relative">
                    <TreeNodeCard
                        image="/images/guru_madhavi.jpg"
                        name="Madhavi Das"
                        role="Guru"
                        roleColor="bg-[#8B1E1E]"
                        timeline="Teaching Since : 2017"
                        description="Mentors 3 long term Shishyas"
                        subDescription="Teaches Advanced Classes"
                    />
                </div>

                {/* Generation Badge */}
                <div className="absolute left-[70px] md:left-[94px] top-[32%] transform -translate-x-1/2 z-10">
                    <span className="bg-[#FFB74D] text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm whitespace-nowrap">
                        2nd Generation
                    </span>
                </div>

                {/* Child Node 1: Amrita Tiwari (Mentor) */}
                <div className="mb-12 relative ml-0">
                    {/* Horizontal Connector */}
                    {/* <div className="absolute -left-6 top-10 w-6 h-0.5 bg-[#FFCF87]"></div> */}

                    <TreeNodeCard
                        image="/images/shishya2.jpg"
                        name="Amrita Tiwari"
                        role="Mentor"
                        roleColor="bg-[#81C784] text-white" // Light Green
                        tags={['1st Generation']}
                        timeline="Teaching Since : 2018"
                        description="Mentors 2 long term Shishyas"
                        subDescription="Teaches Advanced Classes"
                    />
                </div>

                {/* Generation Badge 2 */}
                <div className="absolute left-[70px] md:left-[94px] top-[60%] transform -translate-x-1/2 z-10">
                    <span className="bg-[#FFB74D] text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm whitespace-nowrap">
                        2nd Generation
                    </span>
                </div>


                {/* Sub-Branch Visualization (Nested) - Replicating screenshot structure */}
                <div className="ml-16 md:ml-24 space-y-6 border-l-2 border-[#FFCF87] pl-8 py-4 relative">
                    {/* Connector curve or logic could go here, simply grouping for now */}

                    <TreeNodeCard
                        image="/images/shishya3.jpg"
                        name="Amrita Tiwari"
                        role="Performer"
                        roleColor="bg-[#E57373]" // Red-ish/Orange
                        tags={['2nd Generation']}
                        timeline="Student Since : 2018"
                        description="Performer @ Kalinga Utsav"
                    />

                    <TreeNodeCard
                        image="/images/shishya4.jpg"
                        name="Amrita Tiwari"
                        role="Performer"
                        roleColor="bg-[#E57373]"
                        tags={['2nd Generation']}
                        timeline="Student Since : 2018"
                    />
                </div>

                {/* Bottom Node: Amrita Tiwari (Performer) - connecting back to main line */}
                <div className="mt-12 relative">
                    <TreeNodeCard
                        image="/images/shishya5.jpg"
                        name="Amrita Tiwari"
                        role="Performer"
                        roleColor="bg-[#E57373]"
                        tags={['1st Generation']}
                        timeline="Performing Since : 2019"
                        description="Performing @ Kalinga Academy"
                        subDescription="Teaches Advanced Classes"
                    />
                </div>

            </div>
        </div>
    );
}
