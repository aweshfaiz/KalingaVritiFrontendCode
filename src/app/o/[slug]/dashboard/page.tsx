// src/app/Institution_Module/dashboard/page.tsx
// import React from 'react';
// import StatsGrid from '../../../features/organisation/components/StatsGrid';
// import Charts from '../../../features/organisation/components/Charts';
// import AudienceChart from '../../../features/organisation/components/AudienceChart';
// import Highlights from '../../../features/organisation/components/Highlights';

// export default function DashboardPage() {
//     return (
//         <div className="pb-12">
//             <StatsGrid />
//             <Charts />
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <AudienceChart />
//                 <Highlights />
//             </div>
//         </div>
//     );
// }

import React from 'react';
import StatsGrid from '@/app/features/organisation/components/StatsGrid';
import Charts from '@/app/features/organisation/components/Charts';
import AudienceChart from '@/app/features/organisation/components/AudienceChart';
import Highlights from '@/app/features/organisation/components/Highlights';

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