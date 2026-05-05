// src/app/User_module/messages/components/EmptyChatState.tsx
import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function EmptyChatState() {
    return (
        <div className="flex-1 hidden md:flex flex-col items-center justify-center p-8 bg-[#FAFAF8] text-center h-full">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 mb-6 animate-in zoom-in duration-300">
                <MessageCircle className="w-10 h-10 text-[#C62828]" />
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-2">Start a Conversation</h3>
            <p className="text-sm text-gray-500 max-w-md leading-relaxed">
                Connect with dancers to explore collaborations and opportunities.
            </p>

            <p className="text-xs text-gray-400 mt-12 max-w-sm">
                From here, you can navigate to Portfolio, Opportunities, Network, or Settings.
            </p>
        </div>
    );
}
