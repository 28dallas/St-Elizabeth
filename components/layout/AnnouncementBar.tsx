"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import Link from "next/link";

const ANNOUNCEMENTS = [
    "🔥 URGENT: Feb 2026 Fire — Dormitory Destroyed. 132 Students Need Shelter. [Support Reconstruction →]",
    "📚 Grade 10 (Form 1) Admissions Open — 2025/2026 Academic Year",
    "🌿 St. Elizabeth Goes Green — 50,000 Trees and Counting",
    "🏆 Mean Score 8.2 — Outperforming National Schools in the Region"
];

export default function AnnouncementBar() {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        // Check session storage
        if (typeof window !== "undefined") {
            const dismissed = sessionStorage.getItem("announcementDismissed");
            if (!dismissed) {
                setIsVisible(true);
            }
        }
    }, []);

    const handleDismiss = () => {
        setIsVisible(false);
        if (typeof window !== "undefined") {
            sessionStorage.setItem("announcementDismissed", "true");
        }
    };

    if (!isVisible) return null;

    return (
        <div className="bg-crisis-red text-white py-2 relative overflow-hidden flex items-center z-50">
            <div
                className="flex-1 overflow-hidden"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <motion.div
                    animate={{ x: ["100%", "-100%"] }}
                    transition={{
                        repeat: Infinity,
                        duration: 40,
                        ease: "linear",
                        // Wait, Framer motion might pause differently. We can use animationPlayState but we will use CSS classes instead, or just pass `isHovered` to a key instead?
                        // Actually it's simpler to CSS animate it if we need pause. But with framer motion you can do:
                    }}
                    className="whitespace-nowrap font-sans font-medium text-sm tracking-wide px-4"
                    style={{
                        // we will use CSS inline for animation play state for simpler pausing in modern framer-motion if using animation, but motion.div animation doesn't pause with CSS easily.
                        // Let's use simple CSS animation via Tailwind for the ticker to support pausing on hover seamlessly.
                        animationName: "tickerTicker",
                        animationDuration: "40s",
                        animationTimingFunction: "linear",
                        animationIterationCount: "infinite",
                        animationPlayState: isHovered ? "paused" : "running",
                    }}
                >
                    {/* using inline style to not clutter tailwind.config for now */}
                    <style dangerouslySetInnerHTML={{
                        __html: `
            @keyframes tickerTicker {
              0% { transform: translateX(100%); }
              100% { transform: translateX(-100%); }
            }
          `}} />
                    {ANNOUNCEMENTS.map((msg, idx) => (
                        <span key={idx} className="mx-8">
                            {msg.includes("[Support") ? (
                                <Link href="/rebuild" className="underline decoration-white/50 underline-offset-4 hover:decoration-white hover:text-gold-light transition-colors">
                                    {msg}
                                </Link>
                            ) : (
                                msg
                            )}
                        </span>
                    ))}
                </motion.div>
            </div>
            <button
                onClick={handleDismiss}
                className="absolute right-4 bg-black/20 hover:bg-black/40 rounded-full p-1 transition-colors"
                aria-label="Dismiss Announcement"
            >
                <FiX className="w-4 h-4 text-white" />
            </button>
        </div>
    );
}
