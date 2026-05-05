import React from 'react';
import LineageHeader from '../lineage/components/LineageHeader';
import StatsOverview from '../lineage/components/StatsOverview';
import BroadcastWidget from '../lineage/components/BroadcastWidget';
import RequestsList from '../lineage/components/RequestsList';
import ActivityFeed from '../lineage/components/ActivityFeed';
import LineageTreeView from './components/LineageTreeView';

export default function LineageTreePage() {
    return (
        <div className="min-h-screen bg-[#FFFBF7] p-8">
            <LineageHeader />

            <StatsOverview />

            <div className="grid grid-cols-12 gap-6">
                {/* Left Column (Main Content) */}
                <div className="col-span-12 lg:col-span-8 space-y-6">
                    <LineageTreeView />
                </div>

                {/* Right Column (Sidebar Widgets) */}
                <div className="col-span-12 lg:col-span-4 space-y-6">
                    <BroadcastWidget />
                    <RequestsList />
                    <ActivityFeed />
                </div>
            </div>
        </div>
    );
}
