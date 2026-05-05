'use client';

import React from 'react';

interface ExperienceItem {
  year: string;
  title: string;
  role: string;
  description: string;
}

const experienceData: ExperienceItem[] = [
  {
    year: '2024',
    title: 'National Odissi Festival',
    role: 'Lead Performer',
    description:
      'Featured performance in the opening ceremony, presenting Pallavi and Abhinaya pieces to an audience of 2000+ classical art enthusiasts.',
  },
  {
    year: '2023',
    title: 'International Dance Collaboration',
    role: 'Choreographer',
    description:
      'Developed fusion choreography combining traditional Odissi with contemporary elements for a cross-cultural dance project.',
  },
  {
    year: '2023',
    title: 'Nrityagram Summer Workshop',
    role: 'Teaching Assistant',
    description:
      'Assisted in conducting intensive 3-week Odissi workshop for intermediate-level dancers, focusing on repertoire and technique.',
  },
  {
    year: '2022',
    title: 'Regional Classical Dance Competition',
    role: 'Performer',
    description:
      'Secured first prize in senior solo category with a traditional Mangalacharan and Pallavi presentation.',
  },
];

export default function Experience() {
  return (
    <div className="bg-[#f3efe9] rounded-2xl p-8 border border-gray-200 shadow-sm">
      
      <h2 className="text-lg font-semibold text-gray-800 mb-12">
        Experience Timeline
      </h2>

      <div className="relative">
        
        {/* Vertical Line */}
        <div className="absolute left-[28px] top-0 bottom-0 w-[2px] bg-gray-300" />

        <div className="space-y-14">
          {experienceData.map((item, index) => (
            <div key={index} className="relative pl-20">

              {/* Dot */}
              <div className="absolute left-[20px] top-2 w-5 h-5 
                              bg-[#8B1E1E] rounded-full 
                              border-4 border-[#f3efe9] 
                              shadow-md z-10" />

              {/* Year */}
              <div className="absolute left-0 top-1 text-sm text-gray-600 font-medium w-14 text-right pr-2">
                {item.year}
              </div>

              {/* Card */}
              <div className="bg-[#f6f3ee] rounded-2xl border border-gray-200 
                              p-6 shadow-sm hover:shadow-md transition">
                
                <h3 className="text-gray-800 font-semibold text-base">
                  {item.title}
                </h3>

                <span className="inline-block mt-3 mb-4 px-4 py-1.5 
                                 text-xs font-medium text-white 
                                 bg-[#8B1E1E] rounded-full">
                  {item.role}
                </span>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
