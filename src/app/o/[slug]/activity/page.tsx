// src/app/Institution_Module/activity/page.tsx
import React from 'react';
import { BookOpen, Save,UserPlus, Heart, MessageCircle, Share2 } from 'lucide-react';

const activities = [
    {
        id: 1,
        initials: 'RM',
        name: 'Riya Mishra',
        action: 'liked your video',
        target: 'Festival Highlights',
        time: '1 hour ago',
        icon: Heart,
        color: 'bg-[#8B1E1E]',
        actionColor: 'text-red-600',
        type: 'enquiry'
    },
    {
        id: 2,
        initials: 'AD',
        name: 'Arjun Das',
        action: 'commented on your post',
        target: ' ',
        comment:'"Looking forward to this event!"',
        time: '2 hours ago',
        icon: MessageCircle,
        color: 'bg-[#8B1E1E]',
        actionColor: '',
        type: 'follow'
    },
    {
        id: 3,
        initials: 'PS',
        name: 'Priya Sharma',
        action: 'shared your announcement',
        target: 'Early bird discount',
        time: '4 hours ago',
        icon: Share2,
        color: 'bg-[#8B1E1E]',
        actionColor: 'text-red-600',
        type: 'like'
    },
    {
        id: 4,
        initials: 'VP',
        name: 'Vikram Patel',
        action: 'saved your event',
        target: 'Nritya Utsav 2026',
        comment: '',
        time: '6 hours ago',
        icon:  Save,
        color: 'bg-[#8B1E1E]',
        actionColor: '',
        type: 'comment'
    },
    {
        id: 5,
        initials: 'KN',
        name: 'Kavita Nair',
        action: 'started following your page',
        target: ' ',
        time: '8 hours ago',
        icon: UserPlus,
        color: 'bg-[#8B1E1E]',
        actionColor: 'text-red-600',
        type: 'share'
    },
    {
        id: 6,
        initials: 'DM',
        name: 'Deepak Mohanty',
        action: 'liked your photo',
        target: 'Behind the scenes',
        time: '12 hours ago',
        icon: Heart,
        color: 'bg-[#8B1E1E]',
        actionColor: 'text-red-600',
        type: 'enquiry'
    },
   
];

export default function ActivityPage() {
    return (
        <div className="pb-12">
            <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">Activity</h2>
                <p className="text-sm text-gray-500">Likes, comments, shares,saves and mentions</p>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <div className="space-y-8">
                    {activities.map((item) => (
                        <div key={item.id} className="flex items-start gap-4">
                            {/* Avatar */}
                            <div className={`w-10 h-10 ${item.color} rounded-full flex items-center justify-center text-white text-xs font-medium shrink-0`}>
                                {item.initials}
                            </div>

                            {/* Content */}
                            <div className="flex-1 mt-1">
                                <p className="text-sm text-gray-800">
                                    <span className="font-semibold">{item.name}</span>{' '}
                                    <span className="text-gray-500">{item.action}</span>{' '}
                                    {item.target && (
                                        <span className={item.actionColor}>{item.target}</span>
                                    )}
                                </p>

                                {/* Comment snippet if present */}
                                {item.comment && (
                                    <div className="mt-2 text-xs text-gray-500 bg-gray-50 p-2 rounded-lg italic">
                                        {item.comment}
                                    </div>
                                )}
                            </div>

                            {/* Icon & Time */}
                            <div className="flex items-center gap-2 text-gray-400 text-xs shrink-0 mt-1">
                                <item.icon className={`w-4 h-4 ${item.type === 'like' ? 'fill-transparent stroke-current' : ''}`} />
                                <span>{item.time}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
