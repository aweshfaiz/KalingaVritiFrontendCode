import React from 'react';
import LineageHeader from '../lineage/components/LineageHeader';
import StatsOverview from '../lineage/components/StatsOverview';
import BroadcastWidget from '../lineage/components/BroadcastWidget';
import RequestsList from '../lineage/components/RequestsList';
import ActivityFeed from '../lineage/components/ActivityFeed';
import ShishyaProgress from '../lineage/components/ShishyaProgress';
import EngagementTrendChart from './components/EngagementTrendChart';
import RetentionCard from './components/RetentionCard';
import DemographicsCard from './components/DemographicsCard';

export default function AnalyticsPage() {
    return (
        <div className="min-h-screen bg-[#FFFBF7] p-8">
            <LineageHeader />

            <StatsOverview />

            <div className="grid grid-cols-12 gap-6">
                {/* Left Column (Main Content) */}
                <div className="col-span-12 lg:col-span-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ShishyaProgress />
                        {/* 
                          Actually screenshot 4 shows "My Shishyas Progress" on left
                          And "Engagement Frequency" (Trend Line) below it filling the width? 
                          Wait, let's look at Screenshot 4 (Analytics Page).
                          Top: Header, Stats.
                          Bottom Left Block: Shishyas Progress Circle (Donut).
                          Bottom Right Block: ?
                          Below that: Wide chart "Engagement Frequency" (Line chart 2021-2025).
                          Below that: 2 cols -> Left: "Engagement & Retention", Right: "Long-term & Next-gen".
                          
                          So layout is:
                          Row 1: ShishyaProgress Card (Left?) 
                          Actually, looking at the crop 4, "Engagement Frequency" spans full width of the main content column maybe?
                          
                          Let's try this layout based on visual hierarchy:
                          1. Shishya Progress (Half width)
                          2. Engagement Trend (Full width)
                          3. Retention + Demographics (Half width each)
                        */}
                    </div>

                    {/* Full Width Engagement Trend */}
                    <EngagementTrendChart />

                    {/* Bottom Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <RetentionCard />
                        <DemographicsCard />
                    </div>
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
