import React from 'react';

export default function CreateWorkshopPage() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Create Workshop</h1>
            <div className="bg-white p-12 rounded-xl border border-gray-100 text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                    🛠️
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Coming Soon</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                    This feature is currently under development. Soon you'll be able to host and manage your own workshops here.
                </p>
            </div>
        </div>
    );
}
