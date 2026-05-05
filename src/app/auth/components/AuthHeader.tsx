'use client';

import Link from 'next/link';
import Image from 'next/image';
interface AuthHeaderProps {
    className?: string;
}

export function AuthHeader({ className = '' }: AuthHeaderProps) {
    return (
        <div className={`absolute top-6 left-6 flex items-center gap-3 ${className}`}>
            <Link href="/" className="flex items-center gap-3">
                          <Image src="/images/signup-images/kvlogo.png" alt="Kalinga Vriti Logo" width={46} height={46} />
                    
                 <span className="text-xl font-sans font-bold text-[#3E2723]">Kalinga Vriti</span>
            </Link>
        </div>
    );
}
