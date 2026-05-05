import React from 'react';
import ConnectionStats from './components/ConnectionStats';
import PendingRequests from './components/PendingRequests';
import YourConnections from './components/YourConnections';
import SuggestedConnections from './components/SuggestedConnections';
import PastCollaborators from './components/PastCollaborators';
import InstitutesList from './components/InstitutesList';

export default function MyNetworkPage() {
    return (
        <div className="max-w-[1600px] mx-auto p-6 md:p-8 space-y-6">
            <ConnectionStats />
            <PendingRequests />
            <YourConnections />
            <SuggestedConnections />
            <PastCollaborators />
            <InstitutesList />
        </div>
    );
}
