"use client";

import { CheckCircle, Globe, GraduationCap, Link2, MapPin, Music, Star, Users, Clock, Briefcase, Phone, Mail, ExternalLink } from "lucide-react";
import PersonCard from "./PersonCard";

interface SocialLink {
    key: string;
    url: string;
    label?: string;
}

export interface SuggestedUser {
    id: string;
    displayName: string;
    avatarUrl?: string | null;
    bio?: string | null; // using bio as designation fallback
}

interface UserSidebarProps {
    expertiseLevel?: string | null;
    yearsOfExperience?: number | null;
    specializations?: string[];
    danceForm?: string | null;
    guruName?: string | null;
    lineage?: string | null;
    socialLinks?: SocialLink[];
    artCategory?: string | null;
    artForm?: string | null;
    specialization?: string | null;

    // Connections only fields
    isConnected?: boolean;
    isOwner?: boolean;
    organization?: string | null;
    workExperience?: string | null;
    phone?: string | null;
    email?: string | null;

    // New prop
    suggestedProfiles?: SuggestedUser[];
}

export default function UserSidebar({
    expertiseLevel,
    yearsOfExperience,
    specializations,
    danceForm,
    guruName,
    lineage,
    socialLinks,
    artCategory,
    artForm,
    specialization,
    isConnected,
    isOwner,
    organization,
    workExperience,
    phone,
    email,
    suggestedProfiles = []
}: UserSidebarProps) {

    const hasQuickFacts = expertiseLevel || yearsOfExperience;
    const hasSpecializations = specializations && specializations.length > 0;
    const hasLineage = (isConnected || isOwner) && (artCategory || guruName || lineage);
    const hasWork = (isConnected || isOwner) && (organization || workExperience);
    const hasContact = (isConnected || isOwner) && (phone || email);
    const hasLinks = socialLinks && socialLinks.length > 0;
    const hasSuggestions = suggestedProfiles.length > 0;

    // Allow displaying just suggestions if nothing else exists
    if (!hasQuickFacts && !hasSpecializations && !hasLineage && !hasWork && !hasContact && !hasLinks && !hasSuggestions) {
        return null;
    }

    return (
        <div className="space-y-5 w-full">

            {/* Quick Facts */}
            {hasQuickFacts && (
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold mb-4 text-gray-900 flex items-center gap-2">
                        <Star className="w-4 h-4 text-[#7a0f12]" />
                        Quick Facts
                    </h3>
                    <div className="space-y-3">
                        {expertiseLevel && (
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-500">Expertise</span>
                                <span className="font-medium text-gray-800 capitalize">{expertiseLevel}</span>
                            </div>
                        )}
                        {yearsOfExperience && (
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-500">Experience</span>
                                <span className="font-medium text-gray-800">{yearsOfExperience} Years</span>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Specializations */}
            {hasSpecializations && (
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold mb-4 text-gray-900 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-[#7a0f12]" />
                        Specializations
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {specializations?.map((spec) => (
                            <span
                                key={spec}
                                className="px-3 py-1 bg-gray-50 text-gray-700 rounded-lg text-xs font-medium border border-gray-200"
                            >
                                {spec}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Lineage (Connections Only) */}
            {hasLineage && (
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
                    {/* Badge */}
                    <div className="absolute top-3 right-3">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full text-emerald-700 bg-emerald-50 border border-emerald-200">
                            Connections
                        </span>
                    </div>

                    <h3 className="font-semibold mb-4 text-gray-900 flex items-center gap-2">
                        <Music className="w-4 h-4 text-[#7a0f12]" />
                        Lineage
                    </h3>
                    <div className="space-y-3">
                        {artCategory && (
                            <SidebarRow
                                label="Art Form"
                                value={[artCategory, artForm].filter(Boolean).join(' — ')}
                                icon={<Music size={14} />}
                            />
                        )}
                        {specialization && <SidebarRow label="Specialization" value={specialization} icon={<Music size={14} />} />}
                        {artCategory === 'Dance' && guruName && <SidebarRow label="Guru" value={guruName} icon={<GraduationCap size={14} />} />}
                        {artCategory === 'Dance' && lineage && <SidebarRow label="Lineage" value={lineage} icon={<Users size={14} />} />}
                    </div>
                </div>
            )}

            {/* Work (Connections Only) */}
            {hasWork && (
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 relative">
                    <div className="absolute top-3 right-3">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full text-emerald-700 bg-emerald-50 border border-emerald-200">
                            Connections
                        </span>
                    </div>
                    <h3 className="font-semibold mb-4 text-gray-900 flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-[#7a0f12]" />
                        Work
                    </h3>
                    <div className="space-y-3">
                        {organization && <SidebarRow label="Organization" value={organization} icon={<Briefcase size={14} />} />}
                        {workExperience && <SidebarRow label="Role" value={workExperience} icon={<Clock size={14} />} />}
                    </div>
                </div>
            )}

            {/* Contact (Connections Only) */}
            {hasContact && (
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 relative">
                    <div className="absolute top-3 right-3">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full text-emerald-700 bg-emerald-50 border border-emerald-200">
                            Connections
                        </span>
                    </div>
                    <h3 className="font-semibold mb-4 text-gray-900 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-[#7a0f12]" />
                        Contact
                    </h3>
                    <div className="space-y-3">
                        {phone && <SidebarRow label="Phone" value={phone} icon={<Phone size={14} />} />}
                        {email && <SidebarRow label="Email" value={email} icon={<Mail size={14} />} />}
                    </div>
                </div>
            )}

            {/* Social Links */}
            {hasLinks && (
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold mb-4 text-gray-900 flex items-center gap-2">
                        <Globe className="w-4 h-4 text-[#7a0f12]" />
                        Links
                    </h3>
                    <div className="space-y-2">
                        {socialLinks?.map(({ key, url, label }) => (
                            <a
                                key={key}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors group"
                            >
                                <div className="flex items-center gap-2 text-sm text-gray-600 font-medium group-hover:text-[#7a0f12]">
                                    <Link2 size={14} />
                                    <span className="capitalize">{label || key}</span>
                                </div>
                                <ExternalLink size={12} className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </a>
                        ))}
                    </div>
                </div>
            )}

            {/* Suggested Connections */}
            {hasSuggestions && (
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold mb-4 text-gray-900 flex items-center gap-2">
                        <Users className="w-4 h-4 text-[#7a0f12]" />
                        Connect With
                    </h3>
                    <div>
                        {suggestedProfiles.map(profile => (
                            <PersonCard
                                key={profile.id}
                                id={profile.id}
                                name={profile.displayName}
                                avatarUrl={profile.avatarUrl}
                                designation={profile.bio}
                            />
                        ))}
                    </div>
                </div>
            )}

        </div>
    );
}

function SidebarRow({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
    return (
        <div>
            <p className="text-xs text-gray-400 flex items-center gap-1.5 mb-0.5">
                {icon} {label}
            </p>
            <p className="text-sm font-medium text-gray-800 line-clamp-2">{value}</p>
        </div>
    );
}
