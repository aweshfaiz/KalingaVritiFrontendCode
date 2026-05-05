// src/app/User_module/dashboard/components/EventsSnapshot.tsx
import React from 'react';
import Link from 'next/link';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import DashboardCard from './DashboardCard';

const events = [
    { id: '1', name: 'Odissi Workshop', location: 'Bhubaneswar', date: '13 Oct 2026' },
    { id: '2', name: 'Annual Nritya Utsav', location: 'Puri', date: '28 Jan 2026' },
];

interface EventsSnapshotProps {
    staggerIndex?: number;
    className?: string;
}

export default function EventsSnapshot({ staggerIndex = 0, className = '' }: EventsSnapshotProps) {
    return (
        <DashboardCard
            title="Events Snapshot"
            staggerIndex={staggerIndex}
            className={`h-full ${className}`}
            action={
                <Link href="/dancer/opportunities" className="flex items-center text-xs text-red-600 font-medium hover:underline">
                    View all <ArrowRight className="w-3 h-3 ml-1" />
                </Link>
            }
        >

            <div className="flex gap-4 overflow-x-auto pb-2">
                {events.map((event) => (
                    <Link
                        key={event.id}
                        href={`/opportunities/${event.id}`}
                        className="min-w-[140px] border border-gray-100 rounded-xl p-3 bg-gray-50/50 hover:border-red-200 hover:shadow-sm transition-all"
                    >
                        <h4 className="text-xs font-bold text-gray-900 mb-2 truncate">{event.name}</h4>
                        <div className="space-y-1.5">
                            <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                                <MapPin className="w-3 h-3" /> {event.location}
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                                <Calendar className="w-3 h-3" /> {event.date}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </DashboardCard>
    );
}
