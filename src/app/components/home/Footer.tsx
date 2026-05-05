"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
  ArrowRight,
  MapPin,
  Send,
} from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com", label: "Instagram", color: "hover:bg-gradient-to-br hover:from-purple-500 hover:via-pink-500 hover:to-orange-400" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube", color: "hover:bg-red-600" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn", color: "hover:bg-blue-600" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter", color: "hover:bg-sky-500" },
];

const footerLinks = {
  general: [
    { label: "About Us", href: "/about" },
    { label: "Community", href: "/community" },
    { label: "Merchandise", href: "/merchandise" },
    { label: "Support", href: "/contact" },
  ],
  legal: [
    { label: "Terms & Conditions", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Community Guidelines", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
  resources: [
    { label: "FAQs", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Events", href: "#" },
  ],
};

// Decorative animated line divider
const AnimatedDivider: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative w-full h-px overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#f4c430] to-transparent"
        initial={{ x: "-100%" }}
        animate={{ x: shouldReduceMotion ? "50%" : "100%" }}
        transition={{
          duration: shouldReduceMotion ? 6 : 3,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </div>
  );
};

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    // <footer className="fixed bottom-0 left-0 w-full bg-gradient-to-br from-[#1a0005] via-[#2d000c] to-[#1a0005] text-white overflow-hidden z-0 pointer-events-auto">
     <footer className="w-full bg-gradient-to-br from-[#1a0005] via-[#2d000c] to-[#1a0005] text-white overflow-hidden">

    {/* Animated decorative top border */}
      
      <div className="absolute top-0 left-0 right-0 z-10">
        <AnimatedDivider />
      </div>
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#f4c430]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl" />
      </div>

      {/* Newsletter Section */}
      <div className="relative z-10 border-b border-white/10">
        {/* Animated curvy decoration */}
        <div className="absolute top-0 left-0 right-0 overflow-hidden h-1">
          <motion.div
            className="h-full w-full"
            style={{
              background: "linear-gradient(90deg, transparent 0%, #f4c430 25%, #fcd34d 50%, #f4c430 75%, transparent 100%)",
              backgroundSize: "200% 100%",
            }}
            animate={{
              backgroundPosition: shouldReduceMotion ? ["0% 0%", "120% 0%"] : ["0% 0%", "200% 0%"],
            }}
            transition={{
              duration: shouldReduceMotion ? 8 : 4,
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear",
            }}
          />
        </div>
        <motion.div
          className="max-w-7xl mx-auto px-6 md:px-16 py-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <motion.div variants={fadeInUp} className="text-center lg:text-left">
              <h3 className="font-heading text-2xl md:text-3xl font-bold mb-2">
                Stay Connected with{" "}
                <span className="bg-gradient-to-r from-[#f4c430] to-amber-400 bg-clip-text text-transparent">
                  Kalinga Vriti
                </span>
              </h3>
              <p className="text-gray-400 max-w-md">
                Get the latest updates on events, featured artists, and community news.
              </p>
            </motion.div>

            <motion.form
              variants={fadeInUp}
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
            >
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full sm:w-80 pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:border-[#f4c430]/50 focus:ring-2 focus:ring-[#f4c430]/20 transition-all"
                />
              </div>
              <motion.button
                type="submit"
                className="relative px-8 py-4 rounded-xl bg-gradient-to-r from-[#f4c430] to-amber-500 text-[#1a0005] font-semibold shadow-lg shadow-[#f4c430]/20 overflow-hidden group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isSubscribed ? "Subscribed!" : "Subscribe"}
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </motion.button>
            </motion.form>
          </div>
        </motion.div>
      </div>

      {/* Main Footer Content */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 pt-16 pb-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Info */}
          <motion.div variants={fadeInUp} className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Image
                  src="/images/signup-images/kvlogo.png"
                  alt="Kalinga Vriti Logo"
                  width={50}
                  height={50}
                  className="object-contain"
                />
              </motion.div>
              <h2 className="font-heading text-2xl font-bold group-hover:text-[#f4c430] transition-colors">
                Kalinga Vriti
              </h2>
            </Link>

            <p className="text-gray-400 leading-relaxed mb-8 max-w-md">
              The premier platform connecting artists, gurus, event organizers,
              and institutions worldwide. Preserving tradition, embracing the
              future.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 ${social.color} hover:border-transparent hover:text-white transition-all duration-300`}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* General Links */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-[#f4c430] font-semibold mb-6 text-lg">General</h3>
            <ul className="space-y-4">
              {footerLinks.general.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white flex items-center gap-2 group transition-colors"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Legal Links */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-[#f4c430] font-semibold mb-6 text-lg">Legal</h3>
            <ul className="space-y-4">
              {footerLinks.legal.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white flex items-center gap-2 group transition-colors"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-[#f4c430] font-semibold mb-6 text-lg">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:social@kalingavriti.in"
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#f4c430]/10 flex items-center justify-center group-hover:bg-[#f4c430]/20 transition-colors shrink-0">
                    <Mail className="w-5 h-5 text-[#f4c430]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-white">social@kalingavriti.in</p>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400">
                  <div className="w-10 h-10 rounded-lg bg-[#f4c430]/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#f4c430]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="text-white">Odisha, India</p>
                  </div>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          variants={fadeInUp}
          className="mt-16 pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Kalinga Vriti (Qyrex Technologies Pvt
              Ltd). All rights reserved.
            </p>

          </div>
        </motion.div>
      </motion.div>

      {/* Back to top button (decorative) */}
      <motion.button
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-r from-[#f4c430] to-amber-500 text-[#1a0005] shadow-lg shadow-[#f4c430]/30 flex items-center justify-center z-50 opacity-0 pointer-events-none"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0 }}
      >
        <ArrowRight className="w-5 h-5 -rotate-90" />
      </motion.button>

      {/* Animated bottom curvy border */}
      <div className="absolute bottom-0 left-0 right-0 h-2 overflow-hidden">
        <svg
          viewBox="0 0 1440 20"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="footerWaveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <motion.stop
                offset="0%"
                animate={{
                  stopColor: shouldReduceMotion
                    ? ["#f4c430", "#f7d86b", "#f4c430"]
                    : ["#f4c430", "#fcd34d", "#f4c430"],
                }}
                transition={{ duration: shouldReduceMotion ? 6 : 3, repeat: Infinity, repeatType: "mirror" }}
              />
              <motion.stop
                offset="50%"
                animate={{
                  stopColor: shouldReduceMotion
                    ? ["#f7d86b", "#f4c430", "#f7d86b"]
                    : ["#fcd34d", "#f4c430", "#fcd34d"],
                }}
                transition={{ duration: shouldReduceMotion ? 6 : 3, repeat: Infinity, repeatType: "mirror" }}
              />
              <motion.stop
                offset="100%"
                animate={{
                  stopColor: shouldReduceMotion
                    ? ["#f4c430", "#f7d86b", "#f4c430"]
                    : ["#f4c430", "#fcd34d", "#f4c430"],
                }}
                transition={{ duration: shouldReduceMotion ? 6 : 3, repeat: Infinity, repeatType: "mirror" }}
              />
            </linearGradient>
          </defs>
          <motion.path
            fill="url(#footerWaveGradient)"
            d="M0,10 Q360,0 720,10 T1440,10 L1440,20 L0,20 Z"
            animate={{
              d: shouldReduceMotion
                ? [
                  "M0,10 Q360,4 720,10 T1440,10 L1440,20 L0,20 Z",
                  "M0,10 Q360,16 720,10 T1440,10 L1440,20 L0,20 Z",
                  "M0,10 Q360,4 720,10 T1440,10 L1440,20 L0,20 Z",
                ]
                : [
                  "M0,10 Q360,0 720,10 T1440,10 L1440,20 L0,20 Z",
                  "M0,10 Q360,20 720,10 T1440,10 L1440,20 L0,20 Z",
                  "M0,10 Q360,0 720,10 T1440,10 L1440,20 L0,20 Z",
                ],
            }}
            transition={{
              duration: shouldReduceMotion ? 6 : 3.5,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
              times: [0, 0.5, 1],
            }}
          />
        </svg>
      </div>
    </footer>
  );
};

export default Footer;
