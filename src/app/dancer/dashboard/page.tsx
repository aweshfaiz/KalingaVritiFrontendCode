// src/app/User_module/dashboard/page.tsx
'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Plus, Video as VideoIcon, Image as ImageIcon, PenTool as PenToolIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { DASHBOARD_TOKENS } from './dashboard-design-tokens';
// Components
import StatsCards from './components/StatsCards';
import ReachChart from './components/ReachChart';
import ProfileViews from './components/ProfileViews';
import RecentContent from './components/RecentContent';
import ContentHealth from './components/ContentHealth';
import AudienceInsights from './components/AudienceInsights';
import InteractionOverview from './components/InteractionOverview';
import MessagesPreview from './components/MessagesPreview';
import EventsSnapshot from './components/EventsSnapshot';

export default function UserDashboardPage() {
    const [showTimeDropdown, setShowTimeDropdown] = useState(false);
    const [timeRange, setTimeRange] = useState('Last 30 Days');
    const [showCreateModal, setShowCreateModal] = useState(false);

    // Stagger start indices for sections
    // StatsCards uses 0-3 (4 items)
    // ReachChart: 4
    // ProfileViews: 5
    // RecentContent: 6
    // ContentHealth: 7
    // AudienceInsights: 8
    // InteractionOverview: 9
    // MessagesPreview: 10
    // EventsSnapshot: 11

    return (
        <div className="pb-12 max-w-7xl mx-auto">

            {/* Page Header */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
            >
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Performance Overview</h1>
                <div className="flex items-center gap-3">
                    {/* Time Range Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setShowTimeDropdown(!showTimeDropdown)}
                            className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center gap-2 shadow-sm"
                        >
                            {timeRange}
                            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showTimeDropdown ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                            {showTimeDropdown && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95, y: -5 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95, y: -5 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute right-0 top-12 bg-white border border-gray-100 rounded-xl shadow-xl py-1 z-20 min-w-[160px] overflow-hidden"
                                >
                                    {['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'This Year'].map(option => (
                                        <button
                                            key={option}
                                            onClick={() => { setTimeRange(option); setShowTimeDropdown(false); }}
                                            className={`w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 transition-colors ${timeRange === option ? 'text-rose-600 font-medium bg-rose-50/50' : 'text-gray-600'}`}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                    {/* Create Button */}
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="bg-rose-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-rose-700 transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95"
                    >
                        <Plus className="w-4 h-4" /> Create
                    </button>
                </div>
            </motion.div>

            {/* Create Modal */}
            <AnimatePresence>
                {showCreateModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                            onClick={() => setShowCreateModal(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl relative z-10"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-gray-900">Create Content</h2>
                                <button
                                    onClick={() => setShowCreateModal(false)}
                                    className="p-2 -mr-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="space-y-3">
                                <Link
                                    href="/dancer/create/photo"
                                    onClick={() => setShowCreateModal(false)}
                                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all group"
                                >
                                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <ImageIcon className="w-6 h-6 text-emerald-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Photo</h3>
                                        <p className="text-sm text-gray-500">Share images from your practice</p>
                                    </div>
                                </Link>
                                <Link
                                    href="/dancer/create/video"
                                    onClick={() => setShowCreateModal(false)}
                                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all group"
                                >
                                    <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <VideoIcon className="w-6 h-6 text-rose-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Video</h3>
                                        <p className="text-sm text-gray-500">Upload a performance video</p>
                                    </div>
                                </Link>
                                <Link
                                    href="/dancer/create/thought"
                                    onClick={() => setShowCreateModal(false)}
                                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all group"
                                >
                                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <PenToolIcon className="w-6 h-6 text-amber-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Thought</h3>
                                        <p className="text-sm text-gray-500">Share reflections or updates</p>
                                    </div>
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Metrics Grid */}
            <StatsCards />

            {/* Visualizations Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Main Reach Chart - Full Width */}
                <div className="lg:col-span-12">
                    <ReachChart staggerIndex={4} />
                </div>

                {/* Profile Views - Full Width or Large */}
                <div className="lg:col-span-12">
                    <ProfileViews staggerIndex={5} />
                </div>

                {/* Recent Content & Content Health */}
                <div className="lg:col-span-8">
                    <RecentContent staggerIndex={6} />
                </div>
                <div className="lg:col-span-4">
                    <ContentHealth staggerIndex={7} />
                </div>

                {/* Audience & Interactions */}
                <div className="lg:col-span-6">
                    <AudienceInsights staggerIndex={8} />
                </div>
                <div className="lg:col-span-6">
                    <InteractionOverview staggerIndex={9} />
                </div>

                {/* Footer Widgets */}
                <div className="lg:col-span-6">
                    <MessagesPreview staggerIndex={10} />
                </div>
                <div className="lg:col-span-6">
                    <EventsSnapshot staggerIndex={11} />
                </div>

            </div>
        </div>
    );
}
