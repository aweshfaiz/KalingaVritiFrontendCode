// src/app/dancer/profile/loading.tsx
// Instant skeleton shell shown during navigation to /dancer/profile.
// Matches the real layout: ProfileHeader, InfoSection, StatsRow, MediaGrid, Achievements, Experience.

export default function DancerProfileLoading() {
    return (
        <div className="max-w-5xl mx-auto pb-12">
            {/* ProfileHeader Skeleton */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-6 animate-pulse">
                {/* Banner */}
                <div className="h-48 w-full bg-gradient-to-r from-[#4A0E0E]/20 to-[#8B1E1E]/20" />

                {/* Profile Info */}
                <div className="px-6 md:px-8 pb-8 relative">
                    <div className="flex flex-col md:flex-row gap-6">
                        {/* Avatar placeholder */}
                        <div className="-mt-16 md:-mt-20 flex-shrink-0 w-32 mx-auto md:mx-0">
                            <div className="w-32 h-44 rounded-2xl border-4 border-white shadow-lg bg-gray-200" />
                        </div>

                        {/* Name and bio */}
                        <div className="flex-1 pt-2 md:pt-4 space-y-4">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                                <div className="space-y-2">
                                    <div className="h-6 w-48 bg-gray-200 rounded mx-auto md:mx-0" />
                                    <div className="h-3 w-32 bg-gray-100 rounded mx-auto md:mx-0" />
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className="w-8 h-8 bg-gray-100 rounded-full" />
                                    <div className="w-8 h-8 bg-gray-100 rounded-full" />
                                    <div className="w-8 h-8 bg-gray-100 rounded-full" />
                                </div>
                            </div>
                            <div className="space-y-2 mt-6 md:max-w-3xl">
                                <div className="h-3 w-full bg-gray-100 rounded" />
                                <div className="h-3 w-2/3 bg-gray-100 rounded" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* InfoSection Skeleton */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-6 animate-pulse">
                {/* General Information */}
                <div className="mb-8">
                    <div className="h-4 w-36 bg-gray-200 rounded mb-4 border-l-4 border-gray-200 pl-2" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="space-y-2">
                                <div className="h-2 w-24 bg-gray-100 rounded" />
                                <div className="h-4 w-32 bg-gray-200 rounded" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Artistic Background */}
                <div className="mb-8">
                    <div className="h-4 w-40 bg-gray-200 rounded mb-4 border-l-4 border-gray-200 pl-2" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="space-y-2">
                                <div className="h-2 w-20 bg-gray-100 rounded" />
                                <div className="h-4 w-28 bg-gray-200 rounded" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Specializations */}
                <div>
                    <div className="h-4 w-28 bg-gray-200 rounded mb-4 border-l-4 border-gray-200 pl-2" />
                    <div className="flex flex-wrap gap-2">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-7 w-20 bg-gray-100 rounded-lg" />
                        ))}
                    </div>
                </div>
            </div>

            {/* StatsRow Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 animate-pulse">
                        <div className="w-12 h-12 bg-gray-100 rounded-xl" />
                        <div className="space-y-2">
                            <div className="h-6 w-8 bg-gray-200 rounded" />
                            <div className="h-2 w-12 bg-gray-100 rounded" />
                        </div>
                    </div>
                ))}
            </div>

            {/* MediaGrid Skeleton */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 animate-pulse">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
                        <div className="h-8 w-20 bg-gray-200 rounded-lg" />
                        <div className="h-8 w-20 bg-transparent rounded-lg" />
                    </div>
                    <div className="h-7 w-24 bg-gray-100 rounded-lg" />
                </div>
                <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-4 p-3 rounded-xl border border-gray-100">
                            <div className="w-20 h-14 rounded-lg bg-gray-100" />
                            <div className="flex-1 space-y-2">
                                <div className="h-3 w-32 bg-gray-200 rounded" />
                                <div className="h-2 w-20 bg-gray-100 rounded" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="h-6" />

            {/* AchievementsList Skeleton */}
            <div className="relative overflow-hidden rounded-3xl mb-6">
                <div className="bg-gradient-to-br from-amber-50/80 via-white to-orange-50/40 border border-amber-100/80 rounded-3xl p-6 animate-pulse">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-amber-200/50 rounded-xl" />
                            <div className="space-y-1.5">
                                <div className="h-4 w-36 bg-gray-200 rounded" />
                                <div className="h-2 w-20 bg-gray-100 rounded" />
                            </div>
                        </div>
                        <div className="h-8 w-16 bg-gray-100 rounded-xl" />
                    </div>
                    <div className="space-y-3">
                        {[1, 2].map((i) => (
                            <div key={i} className="bg-white/70 border border-amber-100/60 rounded-2xl p-4">
                                <div className="flex items-start gap-3.5">
                                    <div className="w-11 h-11 bg-amber-50 rounded-xl" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-3 w-40 bg-gray-200 rounded" />
                                        <div className="h-2 w-24 bg-gray-100 rounded" />
                                        <div className="h-2 w-full bg-gray-100 rounded mt-2" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ExperienceTimeline Skeleton */}
            <div className="relative overflow-hidden rounded-3xl mb-6">
                <div className="bg-gradient-to-br from-indigo-50/60 via-white to-purple-50/30 border border-indigo-100/70 rounded-3xl p-6 animate-pulse">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-indigo-200/50 rounded-xl" />
                            <div className="space-y-1.5">
                                <div className="h-4 w-24 bg-gray-200 rounded" />
                                <div className="h-2 w-20 bg-gray-100 rounded" />
                            </div>
                        </div>
                        <div className="h-8 w-16 bg-gray-100 rounded-xl" />
                    </div>
                    <div className="relative">
                        <div className="absolute left-[19px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-indigo-200 via-purple-200 to-indigo-100 rounded-full" />
                        <div className="space-y-4">
                            {[1, 2].map((i) => (
                                <div key={i} className="relative pl-12">
                                    <div className="absolute left-[11px] top-4">
                                        <div className="w-[18px] h-[18px] bg-gray-200 rounded-full ring-4 ring-gray-100" />
                                    </div>
                                    <div className="bg-white/70 border border-gray-100 rounded-2xl p-4 space-y-2">
                                        <div className="h-3 w-36 bg-gray-200 rounded" />
                                        <div className="h-2 w-20 bg-gray-100 rounded" />
                                        <div className="h-2 w-full bg-gray-100 rounded mt-2" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
