"use client";

import { useEffect, useRef, ReactNode } from 'react';

interface RevealProps {
    children: ReactNode;
    animation?: 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'scaleIn' | 'rotateIn';
    delay?: number;
    duration?: number;
    threshold?: number;
    className?: string;
}

export function Reveal({ 
    children, 
    animation = 'fadeUp', 
    delay = 0, 
    duration = 800,
    threshold = 0.2,
    className = ''
}: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [threshold]);

    return (
        <div
            ref={ref}
            className={`reveal-element reveal-${animation} ${className}`}
            style={{ 
                transitionDelay: `${delay}ms`,
                transitionDuration: `${duration}ms`
            }}
        >
            {children}
        </div>
    );
}

// Section wrapper with reveal animation
interface RevealSectionProps {
    children: ReactNode;
    className?: string;
    id?: string;
    style?: React.CSSProperties;
    animation?: 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'scaleIn';
    delay?: number;
}

export function RevealSection({ 
    children, 
    className = '', 
    id,
    style,
    animation = 'fadeUp',
    delay = 0
}: RevealSectionProps) {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('section-revealed');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={ref}
            id={id}
            className={`reveal-section reveal-${animation} ${className}`}
            style={{ 
                ...style,
                transitionDelay: `${delay}ms`
            }}
        >
            {children}
        </section>
    );
}

// Staggered children animation
interface StaggerContainerProps {
    children: ReactNode;
    className?: string;
    staggerDelay?: number;
}

export function StaggerContainer({ 
    children, 
    className = '',
    staggerDelay = 100
}: StaggerContainerProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const items = entry.target.querySelectorAll('.stagger-child');
                        items.forEach((item, index) => {
                            setTimeout(() => {
                                item.classList.add('stagger-revealed');
                            }, index * staggerDelay);
                        });
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [staggerDelay]);

    return (
        <div ref={ref} className={`stagger-container ${className}`}>
            {children}
        </div>
    );
}

export function StaggerChild({ children, className = '' }: { children: ReactNode; className?: string }) {
    return (
        <div className={`stagger-child ${className}`}>
            {children}
        </div>
    );
}
