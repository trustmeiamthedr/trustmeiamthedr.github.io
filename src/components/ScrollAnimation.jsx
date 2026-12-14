import React, { useEffect, useRef, useState } from 'react';

const ScrollAnimation = ({ children, className = '', animationClass = 'fade-in-up', style = {} }) => {
    const [isVisible, setIsVisible] = useState(() => typeof window !== 'undefined' && !('IntersectionObserver' in window));
    const domRef = useRef();

    useEffect(() => {
        if (!('IntersectionObserver' in window)) return;
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

        const { current } = domRef;
        if (current) {
            observer.observe(current);
        }

        return () => {
            if (current) {
                observer.unobserve(current);
            }
        };
    }, []);

    return (
        <div
            ref={domRef}
            className={`${className} ${isVisible ? animationClass : ''} `}
            style={{ ...style, opacity: isVisible ? 1 : 0 }}
        >
            {children}
        </div>
    );
};

export default ScrollAnimation;
