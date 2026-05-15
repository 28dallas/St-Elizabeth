"use client";

import { motion } from "framer-motion";
import { FiShield, FiHeart, FiStar } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";

export default function SanctuaryPage() {
    return (
        <div className="bg-offwhite min-h-screen pt-24 pb-32">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
                <span className="text-emerald-primary font-sans font-bold tracking-widest uppercase mb-4 block">
                    Our Core Identity
                </span>
                <h1 className="text-5xl md:text-6xl font-display font-bold text-ink mb-6">
                    A Sanctuary for the Dreamer
                </h1>
                <p className="text-xl text-gray-600 font-sans leading-relaxed">
                    St. Elizabeth Morpus is more than a school. It is a fortified sanctuary where girls from marginalized backgrounds escape early marriage and Female Genital Mutilation to rewrite their destinies.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-8 mb-20 text-center">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <FiShield className="w-10 h-10 text-emerald-primary mx-auto mb-4" />
                        <h3 className="text-4xl font-display font-bold text-ink mb-2">450+</h3>
                        <p className="font-sans text-gray-500 font-medium">Girls Rescued from FGM</p>
                    </div>
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <FiHeart className="w-10 h-10 text-phoenix-orange mx-auto mb-4" />
                        <h3 className="text-4xl font-display font-bold text-ink mb-2">300+</h3>
                        <p className="font-sans text-gray-500 font-medium">Child Marriages Prevented</p>
                    </div>
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <FiStar className="w-10 h-10 text-gold mx-auto mb-4" />
                        <h3 className="text-4xl font-display font-bold text-ink mb-2">120+</h3>
                        <p className="font-sans text-gray-500 font-medium">Full Scholarships Awarded</p>
                    </div>
                </div>

                <div className="bg-emerald-primary text-white rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
                    {/* Background image for bottom CTA */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/img/DSC_6648.JPG"
                            alt="Sanctuary students"
                            fill
                            className="object-cover opacity-20 mix-blend-luminosity"
                        />
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Refer a Girl in Need</h2>
                        <p className="font-sans text-emerald-100 mb-8 max-w-2xl mx-auto">
                            If you know a girl facing immediate cultural or socio-economic risk, our doors stay open 24/7.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block bg-gold hover:bg-gold-light text-white font-sans font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-xl"
                        >
                            Contact Admissions Desk
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
