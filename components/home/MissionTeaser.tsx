"use client";

import Link from "next/link";
import Image from "next/image";
import { FiShield, FiHeart, FiBookOpen, FiGlobe } from "react-icons/fi";

const PILLARS = [
    {
        title: "FGM Rescue",
        desc: "Providing a secure, 24/7 boarding haven for girls escaping Female Genital Mutilation.",
        icon: <FiShield className="w-6 h-6 text-crisis-red" />
    },
    {
        title: "Anti-Child Marriage",
        desc: "Intervening to prevent forced child marriages and keeping girls in the classroom.",
        icon: <FiHeart className="w-6 h-6 text-phoenix-orange" />
    },
    {
        title: "Scholarship Pipeline",
        desc: "Sourcing local and international funding to keep vulnerable students enrolled.",
        icon: <FiBookOpen className="w-6 h-6 text-gold" />
    },
    {
        title: "World Vision Partner",
        desc: "Collaborating with World Vision Kenya for sustainability and child protection.",
        icon: <FiGlobe className="w-6 h-6 text-emerald-primary" />
    }
];

export default function MissionTeaser() {
    return (
        <section className="py-24 bg-offwhite w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Left: Quote Card */}
                    <div className="w-full lg:w-5/12">
                        <div className="bg-emerald-primary text-white p-10 md:p-14 rounded-[2rem] shadow-2xl relative overflow-hidden transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500">
                            <Image
                                src="/img/DSC_6610.JPG"
                                alt="Students at St. Elizabeth"
                                fill
                                className="object-cover opacity-20 mix-blend-luminosity"
                            />
                            {/* Decorative quotation mark */}
                            <div className="absolute top-0 right-4 text-[12rem] font-serif leading-none opacity-10 text-gold select-none pointer-events-none">
                                "
                            </div>

                            <div className="relative z-10">
                                <blockquote className="text-2xl md:text-3xl font-serif italic leading-relaxed mb-8">
                                    "This school is a Sanctuary for the Dreamer. We are not just educating girls; we are saving lives, rebuilding futures, and proving that a girl's place is in the classroom."
                                </blockquote>

                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center border-2 border-white/20">
                                        <span className="font-display font-bold text-white text-xl">CM</span>
                                    </div>
                                    <div>
                                        <h4 className="font-display font-semibold text-lg tracking-wide uppercase">Caroline Menach</h4>
                                        <p className="text-emerald-100 font-sans text-sm font-light">Principal, St. Elizabeth Morpus</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Pillars & Content */}
                    <div className="w-full lg:w-7/12 flex flex-col gap-8">
                        <div className="space-y-4">
                            <span className="text-gold font-sans font-bold tracking-widest uppercase text-sm">Our Core Mission</span>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-ink">
                                How We Protect & Empower
                            </h2>
                            <p className="text-gray-600 font-sans text-lg max-w-2xl leading-relaxed">
                                Located in Kipkomo Sub-County, we face unique cultural challenges. Our mission goes far beyond academics—it is about securing the fundamental right to childhood and education for every girl.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                            {PILLARS.map((pillar, idx) => (
                                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 group">
                                    <div className="w-12 h-12 rounded-full bg-offwhite flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        {pillar.icon}
                                    </div>
                                    <h3 className="font-display font-bold text-xl text-ink mb-2">{pillar.title}</h3>
                                    <p className="font-sans text-gray-600 text-sm leading-relaxed">{pillar.desc}</p>
                                </div>
                            ))}
                        </div>

                        <div className="pt-4">
                            <Link
                                href="/sanctuary"
                                className="inline-flex items-center gap-2 font-sans font-bold text-emerald-primary hover:text-emerald-secondary transition-colors underline decoration-2 underline-offset-4 decoration-emerald-primary/30 hover:decoration-emerald-primary"
                            >
                                Read Our Full Mission →
                            </Link>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
