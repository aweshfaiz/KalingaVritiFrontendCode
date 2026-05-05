// src/app/User_module/opportunities/page.tsx
'use client';
import React, { useState } from 'react';
import OpportunitiesHeader from './components/OpportunitiesHeader';
import OpportunityFilters from './components/OpportunityFilters';
import OpportunityCard from './components/OpportunityCard';
import RecommendedSection from './components/RecommendedSection';
import SavedAppliedLists from './components/SavedAppliedLists';
import { LayoutGrid, List } from 'lucide-react';

export default function OpportunitiesPage() {
    const [activeCategory, setActiveCategory] = useState<string>('All Opportunities');

    const opportunities = [
        {
            type: 'Performance' as const,
            title: 'National Odissi Festival 2024',
            organizer: 'Sangeet Natak Akademi',
            date: 'December 15-17, 2024',
            time: '6:00 PM - 9:00 PM',
            location: 'New Delhi',
            description: "Join India's premier Odissi festival featuring renowned dancers from across the country. Solo and group performances welcome.",
            level: 'Advanced',
            skills: ['Classical Odissi', 'Stage Performance'],
            tag: 'Stipend • ₹25,000',
            price: 'Stipend • ₹25,000',
            image: '/api/placeholder/400/300'
        },
        {
            type: 'Workshop' as const,
            title: 'Intensive Abhinaya Workshop',
            organizer: 'Nrityagram Dance Ensemble',
            date: 'January 10-20, 2025',
            time: '10:00 AM - 4:00 PM',
            location: 'Bangalore',
            description: 'A 10-day intensive workshop focusing on facial expressions, hand gestures, and storytelling through dance.',
            level: 'Intermediate',
            skills: ['Abhinaya', 'Classical Expression'],
            tag: 'Paid • ₹15,000',
            price: 'Paid • ₹15,000',
            image: '/api/placeholder/400/300'
        },
        {
            type: 'Performance' as const,
            title: 'Cultural Heritage Festival Performance',
            organizer: 'Ministry of Culture',
            date: 'February 5, 2025',
            time: '7:00 PM',
            location: 'Mumbai',
            description: "Showcase traditional Odissi repertoire at a high-profile cultural event celebrating India's classical arts.",
            level: 'Professional',
            skills: ['Traditional Repertoire', 'Solo Performance'],
            tag: 'Paid • ₹35,000',
            price: 'Paid • ₹35,000',
            image: '/api/placeholder/400/300'
        },
        {
            type: 'Audition' as const,
            title: 'Contemporary Fusion Audition',
            organizer: 'Kolkata Dance Foundation',
            date: 'December 28, 2024',
            time: '2:00 PM - 6:00 PM',
            location: 'Kolkata',
            description: 'Open auditions for a contemporary fusion production blending Odissi with modern dance forms.',
            level: 'Advanced',
            skills: ['Odissi', 'Contemporary Dance', 'Improvisation'],
            tag: 'Stipend • ₹20,000',
            price: 'Stipend • ₹20,000',
            image: '/api/placeholder/400/300'
        },
        {
            type: 'Collaboration' as const,
            title: 'Cross-Cultural Dance Collaboration',
            organizer: 'International Arts Collective',
            date: 'March 1-15, 2025',
            time: 'Flexible',
            location: 'Online & Mumbai',
            description: 'Collaborate with dancers from various classical forms to create a unique performance piece celebrating diversity.',
            level: 'Intermediate',
            skills: ['Collaboration', 'Choreography', 'Cultural Sensitivity'],
            tag: 'Flexible',
            price: '',
            image: '/api/placeholder/400/300'
        },
        {
            type: 'Performance' as const,
            title: 'Theatre Production - Lead Dancer',
            organizer: 'Ranga Shankara Theatre',
            date: 'January 25 - February 10, 2025',
            time: 'Evening Performances',
            location: 'Bangalore',
            description: 'Lead dancer role in a theatrical production that combines classical dance with dramatic storytelling.',
            level: 'Advanced',
            skills: ['Stage Performance', 'Acting', 'Classical Dance'],
            tag: 'Paid • ₹40,000',
            price: 'Paid • ₹40,000',
            image: '/api/placeholder/400/300'
        }
    ];

    const filteredOpportunities = opportunities.filter(opp => {
        if (activeCategory === 'All Opportunities') return true;
        if (activeCategory === 'Stage Performances') return opp.type === 'Performance' || opp.type === 'Audition';
        if (activeCategory === 'Workshops & Learning') return opp.type === 'Workshop';
        if (activeCategory === 'Collaborations') return opp.type === 'Collaboration';
        return true;
    });

    return (
        <div className="max-w-7xl mx-auto p-6 md:p-8 space-y-8">
            <OpportunitiesHeader />

            <OpportunityFilters />

            {/* List Header */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="flex items-center gap-6">
                    <button
                        onClick={() => setActiveCategory('All Opportunities')}
                        className={`text-sm font-bold pb-4 -mb-4 flex items-center gap-2 transition-colors ${activeCategory === 'All Opportunities' ? 'text-[#C62828] border-b-2 border-[#C62828]' : 'text-gray-500 hover:text-gray-800'}`}
                    >
                        <LayoutGrid className="w-4 h-4" /> All Opportunities
                    </button>
                    <button
                        onClick={() => setActiveCategory('Stage Performances')}
                        className={`text-sm font-medium pb-4 -mb-4 transition-colors ${activeCategory === 'Stage Performances' ? 'text-[#C62828] border-b-2 border-[#C62828] font-bold' : 'text-gray-500 hover:text-gray-800'}`}
                    >
                        Stage Performances
                    </button>
                    <button
                        onClick={() => setActiveCategory('Workshops & Learning')}
                        className={`text-sm font-medium pb-4 -mb-4 transition-colors ${activeCategory === 'Workshops & Learning' ? 'text-[#C62828] border-b-2 border-[#C62828] font-bold' : 'text-gray-500 hover:text-gray-800'}`}
                    >
                        Workshops & Learning
                    </button>
                    <button
                        onClick={() => setActiveCategory('Collaborations')}
                        className={`text-sm font-medium pb-4 -mb-4 transition-colors ${activeCategory === 'Collaborations' ? 'text-[#C62828] border-b-2 border-[#C62828] font-bold' : 'text-gray-500 hover:text-gray-800'}`}
                    >
                        Collaborations
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
                {filteredOpportunities.map((opp, index) => (
                    <OpportunityCard key={index} {...opp} />
                ))}
            </div>

            {/* Decorative Separator */}
            <div className="flex justify-center py-4 opacity-30">
                <div className="h-px bg-gradient-to-r from-transparent via-[#C62828] to-transparent w-full max-w-sm"></div>
            </div>

            <RecommendedSection />

            <SavedAppliedLists />
        </div>
    );
}
