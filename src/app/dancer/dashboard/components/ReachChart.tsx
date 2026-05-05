// src/app/User_module/dashboard/components/ReachChart.tsx
'use client';

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import DashboardCard from './DashboardCard';
import { DASHBOARD_TOKENS } from '../dashboard-design-tokens';

const data = [
    { day: 'Day 1', reach: 8000 },
    { day: 'Day 5', reach: 8200 },
    { day: 'Day 10', reach: 8500 },
    { day: 'Day 15', reach: 8800 },
    { day: 'Day 20', reach: 9000 },
    { day: 'Day 25', reach: 9500 },
    { day: 'Day 30', reach: 11000 },
];

interface ReachChartProps {
    staggerIndex?: number;
    className?: string;
}

export default function ReachChart({ staggerIndex = 0, className = '' }: ReachChartProps) {
    return (
        <DashboardCard title="Performance Trends" className={`mb-6 ${className}`} staggerIndex={staggerIndex}>
            <h3 className="text-sm text-gray-500 mb-6 sr-only">Reach — Last 30 Days</h3>
            <div className="w-full">
                <ResponsiveContainer width="100%" height={300} minWidth={0}>
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={DASHBOARD_TOKENS.colors.chart.gradientStart} stopOpacity={0.2} />
                                <stop offset="95%" stopColor={DASHBOARD_TOKENS.colors.chart.gradientStart} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} stroke={DASHBOARD_TOKENS.colors.border} strokeDasharray="3 3" />
                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fill: DASHBOARD_TOKENS.colors.text.muted }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fill: DASHBOARD_TOKENS.colors.text.muted }}
                            domain={[5000, 15000]}
                            tickCount={5}
                            tickFormatter={(value) => `${(value / 1000).toFixed(1)}k`}
                        />
                        <Tooltip
                            contentStyle={{
                                borderRadius: DASHBOARD_TOKENS.radii.card,
                                border: 'none',
                                boxShadow: DASHBOARD_TOKENS.elevation.md,
                                fontSize: '12px',
                                color: DASHBOARD_TOKENS.colors.text.primary,
                            }}
                            cursor={{ stroke: DASHBOARD_TOKENS.colors.border, strokeWidth: 1, strokeDasharray: '4 4' }}
                            formatter={(value: number) => [value.toLocaleString(), 'Reach']}
                        />
                        <Area
                            type="monotone"
                            dataKey="reach"
                            stroke={DASHBOARD_TOKENS.colors.chart.stroke}
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorReach)"
                            animationDuration={1500}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </DashboardCard>
    );
}
