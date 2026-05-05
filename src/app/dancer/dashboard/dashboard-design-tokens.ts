export const DASHBOARD_TOKENS = {
    colors: {
        primary: '#9F1239', // Rose-800
        primaryLight: '#BE123C', // Rose-700
        accent: '#F43F5E', // Rose-500
        bg: '#FFF1F2', // Rose-50 (page bg)
        surface: '#FFFFFF',
        text: {
            primary: '#111827', // Gray-900
            secondary: '#6B7280', // Gray-500
            muted: '#9CA3AF', // Gray-400
        },
        border: '#E5E7EB', // Gray-200
        chart: {
            gradientStart: '#9F1239',
            gradientEnd: '#E11D48',
            stroke: '#881337',
        }
    },
    elevation: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        glass: '0 4px 30px rgba(0, 0, 0, 0.1)',
    },
    radii: {
        card: '1rem', // 16px
        button: '0.5rem', // 8px
        badge: '9999px',
    },
    padding: {
        card: '1.5rem', // 24px
    },
    motion: {
        duration: {
            fast: 0.2,
            normal: 0.3,
            slow: 0.5,
        },
        ease: [0.25, 0.1, 0.25, 1.0] as const, // cubic-bezier
        stagger: 0.05,
    }
} as const;
