import { useEffect, useRef } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

const HighTechBackground = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleMouseMove = (e: MouseEvent) => {
            const x = e.clientX;
            const y = e.clientY;
            container.style.setProperty('--mouse-x', `${x}px`);
            container.style.setProperty('--mouse-y', `${y}px`);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
            style={{ '--mouse-x': '50%', '--mouse-y': '50%' } as React.CSSProperties}
        >
            {/* Base Background */}
            <div className="absolute inset-0 bg-background transition-colors duration-500" />

            {/* Primary Spotlight (Teal) */}
            <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                    background: `radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), ${isDark ? 'rgba(124, 58, 237, 0.15)' : 'rgba(20, 184, 166, 0.1)'
                        }, transparent 40%)`
                }}
            />

            {/* Secondary Highlight (Cyan) */}
            <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                    background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), ${isDark ? 'rgba(56, 189, 248, 0.1)' : 'rgba(6, 182, 212, 0.08)'
                        }, transparent 40%)`
                }}
            />

            {/* Noise Texture for Luxury Feel */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay" />
        </div>
    );
};

export default HighTechBackground;
