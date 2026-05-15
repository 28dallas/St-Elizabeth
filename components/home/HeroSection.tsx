"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants: any = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    const statCardVariants: any = {
        hidden: { opacity: 0, x: 50 },
        show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    return (
        <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-emerald-primary pt-20">
            {/* Animated gradient mesh background with real photo */}
            <div className="absolute inset-0 z-0 overflow-hidden bg-emerald-950">
                <Image
                    src="/img/DSC_6594.JPG"
                    alt="St. Elizabeth Morpus Campus"
                    fill
                    className="object-cover opacity-40 mix-blend-overlay"
                    priority
                />
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-secondary/40 blur-[120px] animate-pulse" style={{ animationDuration: '4s' }} />
                <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-900/40 blur-[100px] animate-pulse" style={{ animationDuration: '6s', animationDelay: '1s' }} />

                {/* Subtle dot-grid texture overlay */}
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}
                />

                {/* Remove SVG to let the photo shine */}
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 pt-10 pb-20">

                {/* Left Content */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="max-w-[700px] flex flex-col gap-6"
                >
                    <motion.div variants={itemVariants} className="inline-flex items-center gap-2 border border-gold/40 bg-gold/10 backdrop-blur-sm rounded-full py-1.5 px-4 self-start">
                        <span className="w-2 h-2 rounded-full bg-gold animate-ping" />
                        <span className="text-gold-light text-xs sm:text-sm font-sans font-medium uppercase tracking-wider">
                            West Pokot's Premier Girls School
                        </span>
                    </motion.div>

                    <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl md:text-7xl font-display font-bold text-white leading-[1.1] tracking-tight">
                        Where <span className="text-gold italic font-serif">Resilience</span> <br />
                        Meets <span className="text-emerald-300">Excellence</span>
                    </motion.h1>

                    <motion.p variants={itemVariants} className="text-lg sm:text-xl text-gray-200 font-sans font-light leading-relaxed max-w-xl">
                        A sanctuary for the dreamer. For over a decade, St. Elizabeth Morpus has stood as a beacon of academic rigor and a safe haven against early marriage and FGM. We build women who shape the nation.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 mt-6">
                        <Link
                            href="/admissions"
                            className="w-full sm:w-auto text-center bg-gold hover:bg-gold-light text-white font-sans font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-gold/20"
                        >
                            🎓 Apply for Admission
                        </Link>
                        <Link
                            href="/rebuild"
                            className="w-full sm:w-auto text-center border-2 border-white/20 hover:border-white text-white font-sans font-semibold py-4 px-8 rounded-full transition-all duration-300 backdrop-blur-sm hover:bg-white/10"
                        >
                            Support Rebuild →
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Right Content - Stat Cards (Desktop Only) */}
                <div className="hidden lg:flex flex-col gap-6 w-full max-w-[320px]">
                    {[
                        { title: "Mean Score", value: "8.2", sub: "KCSE 2025" },
                        { title: "Students", value: "487+", sub: "Enrolled Girls" },
                        { title: "Status", value: "C3", sub: "Senior School" },
                    ].map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial="hidden"
                            animate="show"
                            variants={statCardVariants}
                            transition={{ delay: 0.8 + (idx * 0.2) }}
                            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl relative overflow-hidden group hover:bg-white/20 transition-colors"
                        >
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-20 h-20 bg-gold/20 rounded-full blur-2xl group-hover:bg-gold/40 transition-colors" />
                            <p className="text-emerald-100 font-sans font-medium text-sm tracking-widest uppercase mb-1">{stat.title}</p>
                            <h3 className="text-4xl font-display font-bold text-white mb-1">{stat.value}</h3>
                            <p className="text-white/60 font-sans text-sm">{stat.sub}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
