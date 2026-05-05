// src/app/Organisation_Module/events/page.tsx
'use client';

import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  ChevronRight,
  X,
  Send,
} from 'lucide-react';

/* ===================== DUMMY DATA ===================== */

const upcomingEvents = [
  {
    id: 1,
    title: 'Nritya Utsav 2026',
    date: 'March 15–17, 2026',
    time: '6:00 PM onwards',
    location: 'Rabindra Mandap, Bhubaneswar',
    description:
      'Annual classical dance festival featuring renowned artists from across India.',
    likes: 842,
    comments: 124,
    shares: 96,
  },
  {
    id: 2,
    title: 'Guru-Shishya Parampara Workshop',
    date: 'February 20–22, 2026',
    time: '10:00 AM – 4:00 PM',
    location: 'Utkal Sangeet Mahavidyalaya',
    description:
      'Three-day intensive workshop on traditional teaching methodologies.',
    likes: 524,
    comments: 78,
    shares: 58,
  },
];

const pastEvents = [
  {
    id: 1,
    title: 'Winter Dance Festival 2025',
    date: 'December 15–17, 2025',
    time: '6:00 PM',
    location: 'Konark',
    description:
      'Concluded successfully with performances by 50+ artists.',
    likes: 1240,
    comments: 186,
    shares: 142,
  },
];

/* ===================== EVENT CARD ===================== */

function EventCard({ event }: any) {
  return (
    <div className="border border-gray-100 rounded-2xl p-5 hover:bg-gray-50 transition-colors">
      <h4 className="text-sm font-semibold text-gray-900 mb-3">
        {event.title}
      </h4>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Calendar className="w-3.5 h-3.5" />
          {event.date}
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Clock className="w-3.5 h-3.5" />
          {event.time}
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <MapPin className="w-3.5 h-3.5" />
          {event.location}
        </div>
      </div>

      <p className="text-xs text-gray-500 leading-relaxed mb-4">
        {event.description}
      </p>

      <div className="flex items-center gap-5 text-gray-400 text-[11px] border-t border-gray-100 pt-3">
        <span className="flex items-center gap-1 hover:text-red-500 cursor-pointer">
          <Heart className="w-3.5 h-3.5" /> {event.likes}
        </span>
        <span className="flex items-center gap-1 hover:text-blue-500 cursor-pointer">
          <MessageCircle className="w-3.5 h-3.5" /> {event.comments}
        </span>
        <span className="flex items-center gap-1 hover:text-gray-600 cursor-pointer">
          <Share2 className="w-3.5 h-3.5" /> {event.shares}
        </span>
        <span className="flex items-center gap-1 hover:text-gray-800 cursor-pointer ml-auto">
          <Bookmark className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );
}

/* ===================== PAGE ===================== */

export default function EventsPage() {
  const [isCreating, setIsCreating] = useState(false);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  return (
    <div className="pb-12">
      <main className="px-8 mt-1 relative z-0">

        {/* ================= CREATE EVENT ================= */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-sm font-semibold text-gray-700">Create Event</h3>
            {isCreating && (
              <button onClick={() => setIsCreating(false)}>
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>

          {!isCreating ? (
            <input
              onClick={() => setIsCreating(true)}
              readOnly
              placeholder="Create a new event for your audience"
              className="w-full     rounded-xl px-4 py-3 text-sm bg-gray-50 cursor-pointer"
            />
          ) : (
        <div className="space-y-6">

  {/* Event Name */}
  <div>
    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
      Event Name*
    </label>
    <input
      className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm
                 outline-none focus:outline-none focus:ring-0 focus:border-gray-200"
      placeholder="Enter event name"
    />
  </div>

  {/* Date & Time */}
  <div className="grid grid-cols-2 gap-4">

    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
        Date*
      </label>
      <input
        className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm
                   outline-none focus:outline-none focus:ring-0 focus:border-gray-200"
        placeholder="e.g. March 15–17, 2026"
      />
    </div>

    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
        Time*
      </label>
      <input
        className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm
                   outline-none focus:outline-none focus:ring-0 focus:border-gray-200"
        placeholder="e.g. 6:00 PM onwards"
      />
    </div>

  </div>

  {/* Location */}
  <div>
    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
      Location*
    </label>
    <input
      className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm
                 outline-none focus:outline-none focus:ring-0 focus:border-gray-200"
      placeholder="Enter venue name"
    />
  </div>

  {/* Description */}
  <div>
    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
      Description*
    </label>
    <textarea
      className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm
                 min-h-[100px] resize-none
                 outline-none focus:outline-none focus:ring-0 focus:border-gray-200"
      placeholder="Brief event description"
    />
  </div>

  {/* Buttons */}
  <div className="flex gap-3 pt-2">
    <button
      className="bg-[#8B1E1E] text-white px-6 py-2.5 rounded-xl text-sm
                 flex items-center gap-2 hover:bg-[#6D0E0E] transition-colors"
    >
      <Send className="w-4 h-4" />
      Create Event
    </button>

    <button
      onClick={() => setIsCreating(false)}
      className="border-2 border-gray-200 text-gray-700 px-6 py-2.5 rounded-xl text-sm
                 hover:bg-gray-50 transition-colors"
    >
      Cancel
    </button>
  </div>

</div>

          )}
        </div>

        {/* ================= EVENTS ================= */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">Events</h2>
          <p className="text-sm text-gray-500">
            Upcoming performances, workshops, and academy events
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border-2 border-gray-200 border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`px-4 py-3 rounded-lg text-md font-medium ${
                  activeTab === 'upcoming'
                    ? 'bg-[#8B1E1E] text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                Upcoming
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={`px-4 py-3 rounded-lg text-md font-medium ${
                  activeTab === 'past'
                    ? 'bg-[#8B1E1E] text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                Past
              </button>
            </div>

            <button className="text-xs text-red-600 flex items-center">
              View More <ChevronRight className="w-3 h-3 ml-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(activeTab === 'upcoming' ? upcomingEvents : pastEvents).map(
              (event) => (
                <EventCard key={event.id} event={event} />
              )
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
