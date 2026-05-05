// src/app/common-feed/loading.tsx
// Instant skeleton shell shown during navigation to /common-feed.
// Matches the 3-column layout: left sidebar, center feed, right sidebar.

export default function CommonFeedLoading() {
    return (
        <div className="min-h-screen bg-[#FDF8F5] pt-20 pb-12">
            {/* Header skeleton */}
            <div className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
                    <div className="h-8 w-32 bg-gray-200 rounded-lg animate-pulse" />
                    <div className="flex items-center gap-4">
                        <div className="h-8 w-48 bg-gray-100 rounded-full animate-pulse hidden md:block" />
                        <div className="h-8 w-8 bg-gray-200 rounded-full animate-pulse" />
                        <div className="h-8 w-8 bg-gray-200 rounded-full animate-pulse" />
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 mt-4">
                {/* Left Sidebar Skeleton */}
                <div className="hidden lg:block lg:col-span-3 space-y-6">
                    {/* Profile Card */}
                    <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 animate-pulse">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-gray-200 rounded-full" />
                            <div className="space-y-2 flex-1">
                                <div className="h-3 w-24 bg-gray-200 rounded" />
                                <div className="h-2 w-16 bg-gray-100 rounded" />
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-100">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="text-center space-y-1">
                                    <div className="h-4 w-6 bg-gray-200 rounded mx-auto" />
                                    <div className="h-2 w-10 bg-gray-100 rounded mx-auto" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Menu */}
                    <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 animate-pulse space-y-3">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="w-5 h-5 bg-gray-200 rounded" />
                                <div className="h-3 w-20 bg-gray-100 rounded" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Center Feed Skeleton */}
                <div className="col-span-1 lg:col-span-6 space-y-6">
                    {/* Create Post Widget */}
                    <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 animate-pulse">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-200 rounded-full" />
                            <div className="flex-1 h-10 bg-gray-100 rounded-full" />
                        </div>
                    </div>

                    {/* Post Cards */}
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 animate-pulse">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-gray-200 rounded-full" />
                                <div className="space-y-2">
                                    <div className="h-3 w-24 bg-gray-200 rounded" />
                                    <div className="h-2 w-16 bg-gray-100 rounded" />
                                </div>
                            </div>
                            <div className="space-y-2 mb-4">
                                <div className="h-3 w-full bg-gray-100 rounded" />
                                <div className="h-3 w-3/4 bg-gray-100 rounded" />
                            </div>
                            <div className="h-48 bg-gray-100 rounded-2xl" />
                            <div className="flex items-center gap-6 mt-4 pt-3 border-t border-gray-100">
                                <div className="h-3 w-12 bg-gray-100 rounded" />
                                <div className="h-3 w-12 bg-gray-100 rounded" />
                                <div className="h-3 w-12 bg-gray-100 rounded" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right Sidebar Skeleton */}
                <div className="hidden lg:block lg:col-span-3 space-y-6">
                    {/* Trending Events */}
                    <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 animate-pulse">
                        <div className="h-4 w-28 bg-gray-200 rounded mb-4" />
                        <div className="space-y-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gray-100 rounded-lg" />
                                    <div className="space-y-1.5 flex-1">
                                        <div className="h-3 w-full bg-gray-100 rounded" />
                                        <div className="h-2 w-16 bg-gray-100 rounded" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Connect With */}
                    <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 animate-pulse">
                        <div className="h-4 w-24 bg-gray-200 rounded mb-4" />
                        <div className="space-y-3">
                            {[1, 2].map((i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gray-200 rounded-full" />
                                    <div className="space-y-1.5 flex-1">
                                        <div className="h-3 w-20 bg-gray-100 rounded" />
                                        <div className="h-2 w-14 bg-gray-100 rounded" />
                                    </div>
                                    <div className="h-7 w-16 bg-gray-100 rounded-full" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sponsored Ad */}
                    <div className="bg-[#F8E1E1] rounded-2xl p-5 border border-red-100 animate-pulse">
                        <div className="h-2 w-16 bg-red-200/50 rounded mx-auto mb-3" />
                        <div className="h-4 w-32 bg-red-200/50 rounded mx-auto mb-2" />
                        <div className="h-3 w-40 bg-red-200/30 rounded mx-auto mb-4" />
                        <div className="h-8 w-full bg-white/50 rounded-full" />
                    </div>
                </div>
            </main>
        </div>
    );
}
