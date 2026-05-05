"use client";

import Link from "next/link";
import Image from "next/image";
import { UserPlus } from "lucide-react";

interface PersonCardProps {
    id: string;
    name: string;
    avatarUrl?: string | null;
    designation?: string | null;
}

export default function PersonCard({ id, name, avatarUrl, designation }: PersonCardProps) {
    return (
        <div className="flex justify-between items-center mb-4">
            <Link href={`/u/${id}`} className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden relative border border-gray-100">
                    {avatarUrl ? (
                        <Image src={avatarUrl} alt={name} fill className="object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#7a0f12] text-white text-xs font-bold">
                            {name.charAt(0)}
                        </div>
                    )}
                </div>
                <div>
                    <span className="text-sm font-medium text-gray-800 group-hover:text-[#7a0f12] transition-colors line-clamp-1">
                        {name}
                    </span>
                    {designation && (
                        <p className="text-xs text-gray-500 line-clamp-1">{designation}</p>
                    )}
                </div>
            </Link>

            <Link href={`/u/${id}`}>
                <button className="bg-gray-50 hover:bg-[#7a0f12] hover:text-white text-gray-600 border border-gray-200 p-2 rounded-lg transition-colors" aria-label="Connect">
                    <UserPlus size={16} />
                </button>
            </Link>
        </div>
    );
}
