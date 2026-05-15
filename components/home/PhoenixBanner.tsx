"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { FiAlertCircle, FiArrowRight } from "react-icons/fi";

export default function PhoenixBanner() {
    const bannerRef = useRef(null);
    const isInView = useInView(bannerRef, { once: true, margin: "-50px" });

    const FUNDING_PERCENT = 34;

    return (
        <section ref={bannerRef} className="w-full bg-gradient-to-r from-ink via-crisis-red to-ink py-20 relative overflow-hidden">
            {/* Decorative flame/spark particles overlay (simulated with CSS gradients) */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-phoenix-orange/40 via-transparent to-transparent blend-screen mix-blend-screen pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">

                    {/* Left: Emergency Information */}
                    <div className="w-full lg:w-1/2 flex flex-col gap-6">
                        <div className="inline-flex items-center gap-2 border border-phoenix-orange/30 bg-phoenix-orange/10 backdrop-blur text-phoenix-orange px-4 py-1.5 rounded-full self-start">
                            <FiAlertCircle className="w-4 h-4" />
                            <span className="text-xs font-bold tracking-widest uppercase">Emergency Appeal</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight">
                            132 Students Lost <br /> Their Home.
                        </h2>

                        <p className="text-lg text-gray-200 font-sans leading-relaxed max-w-xl">
                            In February 2026, a devastating fire destroyed our primary dormitory block. Miraculously, no lives were lost, but 132 girls—many of whom sought sanctuary from FGM and early marriage—are now without a safe place to sleep. The Phoenix Project is our plan to rebuild stronger.
                        </p>

                        <div>
                            <Link
                                href="/rebuild"
                                className="inline-flex items-center gap-2 group font-sans font-semibold text-white mt-4 border-b border-white hover:border-phoenix-orange hover:text-phoenix-orange pb-1 transition-colors"
                            >
                                See Full Rebuilding Plan <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>

                    {/* Right: Donation & Progress Box */}
                    <div className="w-full lg:w-1/2">
                        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-[0_0_50px_rgba(192,57,43,0.3)] w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
                            <h3 className="font-display font-bold text-2xl text-ink mb-2">Help Us Rebuild</h3>
                            <p className="text-gray-500 font-sans text-sm mb-8">Every contribution directly funds the new dormitory block.</p>

                            {/* Progress Bar */}
                            <div className="mb-8">
                                <div className="flex justify-between items-end mb-2">
                                    <span className="font-sans font-bold text-ink">{FUNDING_PERCENT}% Funded</span>
                                    <span className="text-xs text-gray-400 font-sans font-medium">Target: KES 15.5M</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={isInView ? { width: `${FUNDING_PERCENT}%` } : {}}
                                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                                        className="h-full bg-gradient-to-r from-phoenix-orange to-crisis-red rounded-full relative"
                                    >
                                        <div className="absolute top-0 right-0 bottom-0 left-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_25%,rgba(255,255,255,0.2)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.2)_75%,rgba(255,255,255,0.2)_100%)] bg-[length:20px_20px] animate-[slide_1s_linear_infinite]"></div>
                                    </motion.div>
                                </div>
                            </div>

                            {/* M-Pesa Drop-in Preview */}
                            <div className="bg-offwhite rounded-2xl p-6 mb-6 border border-gray-100 text-center">
                                <p className="text-xs text-gray-500 font-sans font-semibold tracking-wider uppercase mb-3">M-Pesa Paybill</p>
                                <div className="flex justify-center items-center gap-6 mb-4">
                                    <div className="flex flex-col">
                                        <span className="text-xs text-gray-400">Business Number</span>
                                        <span className="font-display font-bold text-xl text-emerald-primary">522533</span>
                                    </div>
                                    <div className="w-px h-8 bg-gray-200"></div>
                                    <div className="flex flex-col">
                                        <span className="text-xs text-gray-400">Account Number</span>
                                        <span className="font-display font-bold text-xl text-emerald-primary">MORPUS132</span>
                                    </div>
                                </div>
                            </div>

                            <Link
                                href="/rebuild"
                                className="w-full block text-center bg-crisis-red hover:bg-red-800 text-white font-sans font-bold py-4 rounded-full transition-all duration-300 shadow-lg shadow-crisis-red/20 transform hover:-translate-y-1"
                            >
                                Donate via M-Pesa Now
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
