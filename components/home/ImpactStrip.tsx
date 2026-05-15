"use client";

import { useRef, useEffect, useState } from "react";
import CountUp from "react-countup";

export default function ImpactStrip() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0.3 });

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => observer.disconnect();
    }, []);

    const stats = [
        { label: "Lives Empowered", end: 500, suffix: "+" },
        { label: "Mean Score Achieved", end: 7.0, decimals: 1, suffix: "" },
        { label: "Trees Planted", end: 50000, suffix: "+" },
        { label: "Girls Left Behind", end: 0, suffix: "" },
    ];

    return (
        <section ref={sectionRef} className="bg-ink w-full py-16 relative z-20 shadow-2xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 divide-x divide-white/10">
                    {stats.map((stat, idx) => (
                        <div key={idx} className={`flex flex-col items-center justify-center text-center ${idx % 2 !== 0 ? 'pl-4' : ''}`}>
                            <h4 className="text-4xl md:text-5xl font-display font-bold text-gold mb-2">
                                {isVisible ? (
                                    <CountUp
                                        start={0}
                                        end={stat.end}
                                        duration={2.5}
                                        decimals={stat.decimals || 0}
                                        separator=","
                                    />
                                ) : "0"}
                                {stat.suffix}
                            </h4>
                            <p className="text-white font-sans text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-center max-w-[150px]">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
