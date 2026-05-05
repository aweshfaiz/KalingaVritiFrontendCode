'use client';

import Link from 'next/link';

const languages = [
    { code: 'en', label: 'English (UK)', active: true },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'bn', label: 'বাংলা' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'te', label: 'తెలుగు' },
    { code: 'mr', label: 'मराठी' },
    { code: 'gu', label: 'ગુજરાતી' },
    { code: 'ml', label: 'മലയാളം' },
    { code: 'kn', label: 'ಕನ್ನಡ' },
];

const footerLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Term & Conditions' },
    { href: '/legal', label: 'Legal' },
    { href: '/community', label: 'Community Guidelines' },
    { href: '/cookie', label: 'Cookie Policy' },
];

export function AuthFooter() {
    return (
        <div className="py-6 text-center space-y-4 footer-text">
            {/* Language Selector */}
            <div className="flex justify-center gap-3 flex-wrap">
                {languages.map((lang) => (
                    <button
                        key={lang.code}
                        className={`text-xs ${lang.active ? 'font-medium text-[#A0522D]' : 'hover:text-[#A0522D]'}`}
                    >
                        {lang.label}
                    </button>
                ))}
                <button className="text-[10px] border border-[#D7CCC8] px-1.5 py-0.5 rounded">
                    More +
                </button>
            </div>

            {/* Footer Links */}
            <div className="flex justify-center gap-4 md:gap-6 flex-wrap opacity-80">
                {footerLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="footer-link text-xs">
                        {link.label}
                    </Link>
                ))}
            </div>

            {/* Copyright */}
            <div className="opacity-60 text-xs">
                © {new Date().getFullYear()} Kalinga Vriti (Qyrex Technologies Pvt Ltd). All rights reserved
            </div>
        </div>
    );
}
