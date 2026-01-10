"use client";

import { useEffect } from 'react';

export default function ScrollReveal() {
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
            'footer'
        ];

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        // Observe all matching elements
        observeElements.forEach((selector) => {
            document.querySelectorAll(selector).forEach((el) => {
                observer.observe(el);
            });
        });

        // Cleanup
        return () => observer.disconnect();
    }, []);

    return null;
}
