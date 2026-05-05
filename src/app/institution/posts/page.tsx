// src/app/Institution_Module/posts/page.tsx
import React from 'react';
import Header from '../components/Header';
import CreatePostPanel from './components/CreatePostPanel';
import PhotosSection from './components/PhotosSection';
import VideosSection from './components/VideosSection';
import UpdatesSection from './components/UpdatesSection';
import AnnouncementsSection from './components/AnnouncementsSection';

export default function PostsPage() {
    return (
        <div className="pb-12">


            <main className="px-8 -mt-8 relative z-0">
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Posts</h2>
                    <p className="text-sm text-gray-500">Content shared from this feature page</p>
                </div>

                <CreatePostPanel />
                <PhotosSection />
                <VideosSection />
                <UpdatesSection />
                <AnnouncementsSection />
            </main>
        </div>
    );
}
