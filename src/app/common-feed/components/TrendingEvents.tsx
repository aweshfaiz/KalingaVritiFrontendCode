// src/app/commonFeed/components/TrendingEvents.tsx
import React from 'react';
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { getTrendingEvents } from '@/lib/data/opportunities';

// Helper to format event date range
function formatEventDate(startDate: string | null, endDate: string | null, location: string | null): string {
    if (!startDate) return location || 'TBA';

    const start = new Date(startDate);
    const monthDay = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    if (endDate) {
        const end = new Date(endDate);
        const endDay = end.toLocaleDateString('en-US', { day: 'numeric' });
        return `${monthDay}-${endDay}${location ? ` • ${location}` : ''}`;
    }

    return `${monthDay}${location ? ` • ${location}` : ''}`;
}

// Empty state
function EmptyEvents() {
    return (
        <div className="text-center py-4">
            <p className="text-xs text-gray-400">No upcoming events</p>
            <Link href="/events" className="text-xs text-[#8B1E1E] hover:underline mt-1 inline-block">
                Browse all events
            </Link>
        </div>
    );
}

export default async function TrendingEvents() {
    const { data: events } = await getTrendingEvents({ limit: 3 });

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                Trending Events
            </h3>

            {events.length === 0 ? (
                <EmptyEvents />
            ) : (
                <div className="space-y-4">
                    {events.map(event => (
                        <div key={event.id} className="group">
                            <Link href={`/events/${event.id}`} className="flex items-start gap-3 mb-2 hover:opacity-80">
                                <div className="w-10 h-10 bg-[#4A0E0E] rounded-full shrink-0 flex items-center justify-center text-white text-[10px] font-bold">
                                    {event.title.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-900 leading-tight line-clamp-1">
                                        {event.title}
                                    </h4>
                                    <p className="text-[10px] text-gray-500">
                                        {formatEventDate(event.startDate, event.endDate, event.location)}
                                    </p>
                                </div>
                            </Link>
                            <Link
                                href={`/events/${event.id}`}
                                className="block w-full text-xs py-1.5 rounded-full font-medium text-center transition-colors bg-gradient-to-r from-[#4A0E0E] to-[#8B1E1E] text-white hover:from-[#6D0E0E] hover:to-[#8B1E1E]"
                            >
                                View Details
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
