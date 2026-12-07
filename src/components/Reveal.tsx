'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';

interface RevealProps {
    children: ReactNode;
    className?: string;
    direction?: RevealDirection;
    delay?: number;
    duration?: number;
    distance?: number;
    once?: boolean;
}

const getInitialTransform = (direction: RevealDirection, distance: number): string => {
    switch (direction) {
        case 'up':
            return `translate3d(0, ${distance}px, 0)`;
        case 'down':
            return `translate3d(0, -${distance}px, 0)`;
        case 'left':
            return `translate3d(${distance}px, 0, 0)`;
        case 'right':
            return `translate3d(-${distance}px, 0, 0)`;
        case 'none':
            return 'translate3d(0, 0, 0)';
    }
};

export default function Reveal({
    children,
    className = '',
    direction = 'up',
    delay = 0,
    duration = 700,
    distance = 24,
    once = true,
}: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
            const frame = requestAnimationFrame(() => setVisible(true));
            return () => cancelAnimationFrame(frame);
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setVisible(true);
                        if (once) observer.unobserve(entry.target);
                    } else if (!once) {
                        setVisible(false);
                    }
                }
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -30px 0px',
            }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, [once]);

    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translate3d(0, 0, 0)' : getInitialTransform(direction, distance),
                transitionProperty: 'opacity, transform',
                transitionDuration: `${duration}ms`,
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                transitionDelay: `${delay}ms`,
                willChange: visible ? 'auto' : 'opacity, transform',
            }}
        >
            {children}
        </div>
    );
}
