'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { DASHBOARD_TOKENS } from '../dashboard-design-tokens';

interface DashboardCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
    children: React.ReactNode;
    title?: string;
    action?: React.ReactNode;
    variant?: 'default' | 'glass' | 'elevated' | 'flat';
    delay?: number;
    staggerIndex?: number;
    className?: string; // Allow override for grid placement
}

export default function DashboardCard({
    children,
    title,
    action,
    variant = 'default',
    delay = 0,
    staggerIndex = 0,
    className = '',
    ...props
}: DashboardCardProps) {
    const getVariantStyles = () => {
        switch (variant) {
            case 'glass':
                return 'bg-white/80 backdrop-blur-md border border-white/20 shadow-lg';
            case 'elevated':
                return 'bg-white shadow-xl border-transparent';
            case 'flat':
                return 'bg-gray-50 border border-gray-100 shadow-none';
            default:
                return 'bg-white border border-gray-100 shadow-sm';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: DASHBOARD_TOKENS.motion.duration.normal,
                ease: DASHBOARD_TOKENS.motion.ease,
                delay: delay + (staggerIndex * DASHBOARD_TOKENS.motion.stagger),
            }}
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className={`
                rounded-2xl overflow-hidden
                ${getVariantStyles()}
                ${className}
            `}
            style={{
                borderRadius: DASHBOARD_TOKENS.radii.card,
            }}
            {...props}
        >
            {(title || action) && (
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-transparent">
                    {title && (
                        <h3 className="text-gray-900 font-semibold text-sm tracking-wide">
                            {title}
                        </h3>
                    )}
                    {action && <div>{action}</div>}
                </div>
            )}
            <div className="p-6">
                {children}
            </div>
        </motion.div>
    );
}
