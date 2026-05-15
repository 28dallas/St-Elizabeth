"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiDownload, FiPhone, FiMail } from "react-icons/fi";
import Image from "next/image";

const FAQS = [
    { q: "Who qualifies for admission?", a: "We admit girls based on KSCE placement criteria for C3 National Schools, as well as special rescue cases reviewed by the board." },
    { q: "What items should I bring?", a: "Please refer to the Grade 10 Selection Guide for the complete boarding manifest." },
    { q: "Is there a bursary available?", a: "Yes, we partner with Global Give Back Circle and World Vision to sponsor needy students." },
    { q: "How do I pay school fees?", a: "Fees are strictly payable via M-Pesa Paybill or designated bank slips. No cash is accepted at the bursar's office." },
    { q: "Does the school accept rescued/vulnerable girls?", a: "Absolutely. St. Elizabeth Morpus is primarily a safe haven. Emergency walk-ins are processed immediately by our child protection officer." },
];

export default function AdmissionsPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <div className="bg-offwhite min-h-screen pt-24 pb-32">
            {/* Hero photo banner */}
            <div className="relative h-56 w-full overflow-hidden mb-0">
                <Image src="/img/DSC_6623.JPG" alt="Admissions" fill className="object-cover" />
                <div className="absolute inset-0 bg-emerald-primary/60" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <h1 className="text-5xl font-display font-bold text-white">Admissions Guide</h1>
                </div>
            </div>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 pt-10">
                <p className="text-xl text-gray-600 font-sans leading-relaxed">
                    Welcome to St. Elizabeth Girls Senior School Morpus. We are currently accepting applications for the 2025/2026 Academic Year.
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-12">

                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h2 className="text-3xl font-display font-bold text-ink mb-8">4 Steps to Enrolment</h2>
                        <div className="space-y-6">
                            {[
                                "Download the Admission Letter & Checklist from the link provided or NEMIS portal.",
                                "Pay the first term's tuition and boarding fees via the secure Paybill portal.",
                                "Purchase required uniforms from the school tailor on reporting day.",
                                "Report to the administration block with original certificates for admission."
                            ].map((step, idx) => (
                                <div key={idx} className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-emerald-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                                        {idx + 1}
                                    </div>
                                    <p className="text-gray-700 font-sans pt-1">{step}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h2 className="text-3xl font-display font-bold text-ink mb-6">Frequently Asked Questions</h2>
                        <div className="space-y-4">
                            {FAQS.map((faq, idx) => (
                                <div key={idx} className="border border-gray-200 rounded-2xl overflow-hidden">
                                    <button
                                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                        className="w-full text-left p-5 bg-offwhite flex justify-between items-center font-sans font-bold text-ink"
                                    >
                                        {faq.q}
                                        <FiChevronDown className={`w-5 h-5 transition-transform ${openFaq === idx ? "rotate-180" : ""}`} />
                                    </button>
                                    <AnimatePresence>
                                        {openFaq === idx && (
                                            <motion.div
                                                initial={{ height: 0 }}
                                                animate={{ height: "auto" }}
                                                exit={{ height: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="p-5 text-gray-600 font-sans border-t border-gray-200">
                                                    {faq.a}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-emerald-primary text-white p-8 rounded-3xl shadow-lg relative overflow-hidden">
                        <Image
                            src="/img/DSC_6623.JPG"
                            alt="Library"
                            fill
                            className="object-cover opacity-20 mix-blend-overlay"
                        />
                        <div className="relative z-10">
                            <h3 className="text-2xl font-display font-bold mb-4">Required Documents</h3>
                            <button className="w-full flex items-center justify-center gap-2 bg-white text-emerald-primary font-bold py-4 rounded-xl shadow-md hover:bg-gray-50 transition-colors">
                                <FiDownload /> Grade 10 Selection Guide (PDF)
                            </button>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-display font-bold text-ink mb-4">Pay School Fees</h3>
                        <div className="bg-offwhite rounded-xl p-4 text-center">
                            <p className="text-xs text-gray-500 font-sans font-semibold uppercase tracking-wider mb-2">M-Pesa Paybill</p>
                            <div className="text-3xl font-display font-bold text-emerald-primary mb-1">522533</div>
                            <p className="text-sm font-sans text-gray-500 mb-2">Account: <span className="font-bold">Student ADM No</span></p>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <div className="w-16 h-16 bg-gold text-white rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-md">
                            <span className="font-display font-bold text-xl">CM</span>
                        </div>
                        <h3 className="text-xl font-display font-bold text-ink text-center mb-1">Caroline Menach</h3>
                        <p className="text-gray-500 font-sans text-sm text-center mb-6">Principal & Chief Admissions Officer</p>
                        <div className="space-y-3 font-sans text-sm">
                            <p className="flex items-center gap-3 text-gray-600"><FiPhone className="text-emerald-primary" /> 0724578225</p>
                            <p className="flex items-center gap-3 text-gray-600"><FiMail className="text-emerald-primary" /> admissions@stelizabethmorpus.ac.ke</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
