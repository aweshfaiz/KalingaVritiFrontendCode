import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#0b4d2a] via-[#0a5c30] to-[#063f21] text-white flex flex-col">
            {/* Header */}
            <header className="px-6 py-6 flex items-center justify-between max-w-7xl mx-auto w-full">
                <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition">
                    <Image
                        src="/images/signup-images/kvlogo.png"
                        alt="Kalinga Vriti logo"
                        width={50}
                        height={50}
                    />                    <h1 className="text-xl font-semibold">Kalinga Vriti</h1>
                </Link>

                <Link href="/auth/login" className="text-sm font-medium hover:text-yellow-400 transition">
                    Login
                </Link>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-yellow-400 font-serif">Get in Touch</h1>
                <p className="text-gray-200 mb-12 max-w-xl text-lg">
                    We’re here to bring people together and help you build meaningful connections.
                    Contact us anytime for guidance, support, or to get involved.
                </p>
                <div className="bg-white/10 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/20 max-w-2xl w-full shadow-2xl">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="flex flex-col items-center text-center p-4 rounded-2xl hover:bg-white/5 transition">
                            <div className="bg-yellow-400/20 p-4 rounded-full mb-4">
                                <Mail className="text-yellow-400 w-8 h-8" />
                            </div>
                            <p className="font-semibold text-xl mb-2">Email Us</p>
                            <a href="mailto:social@kalingavriti.in" className="text-gray-300 hover:text-white transition break-all leading-relaxed">
                                social@kalingavriti.in
                            </a>
                        </div>

                        <div className="flex flex-col items-center text-center p-4 rounded-2xl hover:bg-white/5 transition">
                            <div className="bg-yellow-400/20 p-4 rounded-full mb-4">
                                <MapPin className="text-yellow-400 w-8 h-8" />
                            </div>
                            <p className="font-semibold text-xl mb-2">Location</p>
                            <p className="text-gray-300 leading-relaxed">
                                Bhubaneswar, Odisha<br />India
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="py-8 text-center text-sm text-gray-400 border-t border-white/10">
                <p>© {new Date().getFullYear()} Kalinga Vriti (Qyrex Technologies Pvt Ltd). All rights reserved.</p>
            </footer>
        </div>
    );
}
