"use client";

import Link from "next/link";
import NextImage from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiTrendingUp, FiAward, FiBook, FiBriefcase } from "react-icons/fi";

const ACHIEVEMENTS = [
    {
        title: "Consistent Upward Trend",
        desc: "Five consecutive years of positive deviation in KSCE results, showing resilience and determination.",
        icon: <FiTrendingUp className="w-6 h-6 text-gold" />
    },
    {
        title: "Outperforming National Schools",
        desc: "Our C3 status does not limit us; our performance competes with top-tier extra-county schools.",
        icon: <FiAward className="w-6 h-6 text-emerald-primary" />
    },
    {
        title: "CBC-Ready Curriculum",
        desc: "Fully equipped to handle the Competency Based Curriculum with practical, learner-centered approaches.",
        icon: <FiBook className="w-6 h-6 text-gold" />
    },
    {
        title: "University Pipeline",
        desc: "Over 80% of our recent graduating class secured direct entry into public universities.",
        icon: <FiBriefcase className="w-6 h-6 text-emerald-primary" />
    }
];

const CHART_DATA = [
    { year: "Year 1", score: 4.7, color: "bg-emerald-primary/60" },
    { year: "Year 2", score: 5.2, color: "bg-emerald-primary/70" },
    { year: "Year 3", score: 5.9, color: "bg-emerald-primary/80" },
    { year: "Year 4", score: 6.5, color: "bg-gold/80" },
    { year: "Latest", score: 8.2, color: "bg-gold", highlight: true },
];

export default function AcademicTeaser() {
    const chartRef = useRef(null);
    const isInView = useInView(chartRef, { once: true, margin: "-100px" });

    const maxScore = 9.0; // scale for chart height

    return (
        <section className="py-24 bg-white w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex flex-col-reverse lg:flex-row gap-16 items-center">

                    {/* Left: Animated Bar Chart */}
                    <div className="w-full lg:w-1/2 flex justify-center">
                        <div
                            ref={chartRef}
                            className="w-full max-w-lg bg-offwhite rounded-[2rem] p-8 shadow-sm border border-gray-100 flex flex-col h-[450px]"
                        >
                            <div className="mb-8">
                                <h3 className="font-display font-bold text-2xl text-ink">KCSE Mean Score Progression</h3>
                                <p className="text-sm font-sans text-gray-500">Academic years mapped to KSCE results</p>
                            </div>

                            <div className="flex-1 flex items-end justify-between gap-2 sm:gap-4 relative pt-10">
                                {/* Y-axis faint lines */}
                                <div className="absolute inset-x-0 bottom-0 top-10 flex flex-col justify-between pointer-events-none">
                                    {[2, 4, 6, 8].reverse().map(val => (
                                        <div key={val} className="w-full border-t border-gray-200 flex -mt-3">
                                            <span className="text-xs text-gray-400 -mt-2 bg-offwhite pr-2 ml-[-30px]">{val}.0</span>
                                        </div>
                                    ))}
                                    <div className="w-full border-t border-gray-400"></div>
                                </div>

                                {/* Bars */}
                                {CHART_DATA.map((data, idx) => {
                                    const heightPercent = (data.score / maxScore) * 100;
                                    return (
                                        <div key={idx} className="relative flex flex-col items-center flex-1 z-10 group">
                                            {data.highlight && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                                    transition={{ delay: 1.5 }}
                                                    className="absolute -top-10 bg-ink text-white text-xs font-bold py-1 px-3 rounded-full whitespace-nowrap mb-2 shadow-lg"
                                                >
                                                    🏆 Best Yet
                                                </motion.div>
                                            )}
                                            <div className="w-full h-full flex items-end justify-center">
                                                <motion.div
                                                    initial={{ height: 0 }}
                                                    animate={isInView ? { height: `${heightPercent}%` } : {}}
                                                    transition={{ duration: 1, ease: "easeOut", delay: idx * 0.15 }}
                                                    className={`w-full sm:w-12 rounded-t-md mx-1 ${data.color} transition-colors group-hover:brightness-110 shadow-sm relative`}
                                                >
                                                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-sm font-bold text-ink opacity-0 group-hover:opacity-100 transition-opacity">
                                                        {data.score}
                                                    </span>
                                                </motion.div>
                                            </div>
                                            <span className="text-xs font-sans font-medium text-gray-600 mt-3">{data.year}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="w-full lg:w-1/2 flex flex-col gap-8">
                        <div className="space-y-4">
                            <span className="text-emerald-primary font-sans font-bold tracking-widest uppercase text-sm">Academic Journey</span>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-ink">
                                Defying the Odds in Education
                            </h2>
                            <p className="text-gray-600 font-sans text-lg leading-relaxed">
                                We believe that excellence is not a status, but a habit. Despite being situated in an area prone to harsh climates and socio-economic hurdles, our girls consistently rise above, proving their academic mettle countrywide.
                            </p>
                        </div>

                        {/* Photo grid */}
                        <div className="grid grid-cols-2 gap-3 h-48">
                            {['/img/DSC_6593.JPG', '/img/DSC_6598.JPG', '/img/DSC_6602.JPG', '/img/DSC_6607.JPG'].map((src, i) => (
                                <div key={i} className="relative rounded-xl overflow-hidden">
                                    <NextImage src={src} alt="Students" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8 mt-4">
                            {ACHIEVEMENTS.map((ach, idx) => (
                                <div key={idx} className="flex flex-col gap-3">
                                    <div className="w-10 h-10 rounded-full bg-emerald-primary/10 flex items-center justify-center">
                                        {ach.icon}
                                    </div>
                                    <h4 className="font-display font-bold text-lg text-ink">{ach.title}</h4>
                                    <p className="font-sans text-sm text-gray-600 leading-relaxed">{ach.desc}</p>
                                </div>
                            ))}
                        </div>

                        <div className="pt-4">
                            <Link
                                href="/academics"
                                className="bg-ink hover:bg-gray-800 text-white font-sans font-medium py-3 px-8 rounded-full transition-all duration-300 inline-block shadow-md max-w-max"
                            >
                                Explore Our Curriculum
                            </Link>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
