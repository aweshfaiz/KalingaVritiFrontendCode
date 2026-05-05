// src/app/commonFeed/components/SuggestedInstitutions.tsx
import React from 'react';
import { Building2 } from 'lucide-react';
import { getSuggestedOrganizations } from '@/lib/data/organizations';
import SuggestedInstitutionsClient from './SuggestedInstitutionsClient';

// Empty state
function EmptyInstitutions() {
    return (
        <div className="text-center py-4">
            <p className="text-xs text-gray-400">No institutions to suggest</p>
        </div>
    );
}

export default async function SuggestedInstitutions() {
    const { data: orgs } = await getSuggestedOrganizations({ limit: 3 });

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-gray-400" />
                Suggested Institutions
            </h3>

            {orgs.length === 0 ? (
                <EmptyInstitutions />
            ) : (
                <SuggestedInstitutionsClient organizations={orgs} />
            )}
        </div>
    );
}
