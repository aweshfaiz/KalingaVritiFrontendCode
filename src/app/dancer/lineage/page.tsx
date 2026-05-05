import React from 'react';
import LineageHeader from './components/LineageHeader';
import StatsOverview from './components/StatsOverview';
import BroadcastWidget from './components/BroadcastWidget';
import GrowthChart from './components/GrowthChart';
import EngagementChart from './components/EngagementChart';
import ShishyaProgress from './components/ShishyaProgress';
import RequestsList from './components/RequestsList';
import ShishyasTable from './components/ShishyasTable';
import ActivityFeed from './components/ActivityFeed';

export default function LineagePage() {
    return (
        <div className="min-h-screen bg-[#FFFBF7] p-8">
            <LineageHeader />

            <StatsOverview />

            <div className="grid grid-cols-12 gap-6">
                {/* Left Column (Main Content) */}
                <div className="col-span-12 lg:col-span-8 space-y-6">
                    <GrowthChart />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ShishyaProgress />
                        {/* 
                            The screenshot shows "Engagement Frequency" next to "Lineage Growth" or in the right column? 
                            In the 2 screenshots:
                            1. Left: Lineage Growth. Below it: My Shishyas Progress.
                            2. Right: Engagement Frequency. Below it: Requests. Below that: Recent Activity.
                            
                            Wait, let's look closer at the layout in the screenshot.
                            Screenshot 1:
                            - Header
                            - Stats Row
                            - Lineage Growth (Full width of left col?)
                            - My Shishyas Progress (Left half?) 
                            
                            Screenshot 2 (Right Sidebar area?):
                            - Broadcast Widget (Top right)
                            - Engagement Frequency
                            - Requests
                            - Recent Activity
                            
                            It looks like a 2-column layout.
                            Left Column (Wide):
                            - Lineage Growth
                            - My Shishyas Progress
                            - My Shishyas Table
                            
                            Right Column (Narrower):
                            - Broadcast Widget
                            - Engagement Frequency
                            - Requests
                            - Recent Activity
                        */}
                    </div>

                    <ShishyasTable />
                </div>

                {/* Right Column (Sidebar Widgets) */}
                <div className="col-span-12 lg:col-span-4 space-y-6">
                    <BroadcastWidget />
                    <EngagementChart />
                    <RequestsList />
                    <ActivityFeed />
                </div>
            </div>
        </div>
    );
}
