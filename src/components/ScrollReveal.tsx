"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollReveal() {
    const pathname = usePathname();

    useEffect(() => {
        // Elements to observe
        const observeElements = [
            'section',
            '.main-head',
            '.card',
            '.why-card',
            '.tip-card',
            '.testimonial-card',
            '.step-card',
            '.accordion',
            '.img-content',
            '.coach-section',
            '.info .content',
            '.latest-podcasts',
            'footer',
            '.expert', // Added expert card class
            '.service-box' // Added for services if needed
        ];

        // Small timeout to ensure DOM is ready after navigation
        const timer = setTimeout(() => {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('in-view');
                            // Optional: Stop observing once revealed
                            observer.unobserve(entry.target);
                        }
                    });
                },
                {
                    threshold: 0.1, // Reduced threshold for better mobile triggers
                    rootMargin: '0px 0px -50px 0px'
                }
            );

            // Observe all matching elements
            observeElements.forEach((selector) => {
                document.querySelectorAll(selector).forEach((el) => {
                    observer.observe(el);
                    // Also check immediately if already in view (e.g. top of page)
                    const rect = el.getBoundingClientRect();
                    if (rect.top < window.innerHeight) {
                        el.classList.add('in-view');
                    }
                });
            });

            // Cleanup function
            return () => {
                observer.disconnect();
            };
        }, 100);

        return () => clearTimeout(timer);
    }, [pathname]); // Re-run on route change

    return null;
}
