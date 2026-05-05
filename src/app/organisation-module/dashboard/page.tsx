// src/app/Institution_Module/dashboard/page.tsx
import React from 'react';
import StatsGrid from '../components/StatsGrid';
import Charts from '../components/Charts';
import AudienceChart from '../components/AudienceChart';
import Highlights from '../components/Highlights';

export default function DashboardPage() {
    return (
        <div className="pb-12">
            <StatsGrid />
            <Charts />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <AudienceChart />
                <Highlights />
            </div>
        </div>
    );
}
