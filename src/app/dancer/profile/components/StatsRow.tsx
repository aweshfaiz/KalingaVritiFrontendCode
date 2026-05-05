// src/app/dancer/profile/components/StatsRow.tsx
import { Video, Image, LayoutGrid } from 'lucide-react';

interface StatsRowProps {
    videoCount: number;
    photoCount: number;
}

export default function StatsRow({ videoCount, photoCount }: StatsRowProps) {
    const totalPosts = videoCount + photoCount;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                    <Video className="w-6 h-6" />
                </div>
                <div>
                    <h4 className="text-2xl font-bold text-gray-900">{videoCount}</h4>
                    <p className="text-xs text-gray-500">Videos</p>
                </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                    <Image className="w-6 h-6" />
                </div>
                <div>
                    <h4 className="text-2xl font-bold text-gray-900">{photoCount}</h4>
                    <p className="text-xs text-gray-500">Photos</p>
                </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                    <LayoutGrid className="w-6 h-6" />
                </div>
                <div>
                    <h4 className="text-2xl font-bold text-gray-900">{totalPosts}</h4>
                    <p className="text-xs text-gray-500">Total Posts</p>
                </div>
            </div>
        </div>
    );
}
