'use client';

import { useState, useEffect } from 'react';

export default function BackToTop() {
    const [isVisible, setIsVisible] = useState(false);

    // Show button when page is scrolled upto given distance
    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    // Set the top cordinate to 0
    // make scrolling smooth
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => {
            window.removeEventListener('scroll', toggleVisibility);
        };
    }, []);

    return (
        <div 
            onClick={scrollToTop}
            className={`back-to-top-btn ${isVisible ? 'visible' : ''}`}
            title="العودة للأعلى"
        >
            <i className="fas fa-arrow-up"></i>
            
            <style jsx>{`
                .back-to-top-btn {
                    position: fixed;
                    bottom: 30px;
                    left: auto;
                    right: 30px; /* Moves to right */
                    z-index: 1000;
                    cursor: pointer;
                    background-color: var(--main-color, #008695);
                    color: white;
                    width: 45px;
                    height: 45px;
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    box-shadow: 0 4px 10px rgba(0, 134, 149, 0.3);
                    
                    /* Smooth Transition */
                    opacity: 0;
                    visibility: hidden;
                    transform: translateY(20px);
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .back-to-top-btn.visible {
                    opacity: 1;
                    visibility: visible;
                    transform: translateY(0);
                }

                .back-to-top-btn:hover {
                    transform: translateY(-5px);
                    background-color: #016f7c; /* Slightly darker shade manually if variable fails */
                    box-shadow: 0 6px 15px rgba(0, 134, 149, 0.4);
                }

                /* Ensure icon is centered */
                .back-to-top-btn i {
                    font-size: 1.2rem;
                    line-height: 1;
                }
            `}</style>
        </div>
    );
}
