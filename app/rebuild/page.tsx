"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FiCheckCircle, FiClock, FiHeart, FiShare2, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp, FaTwitter, FaFacebook } from "react-icons/fa";

const NEEDS_TABLE = [
    { item: "Dormitory Block Reconstruction", qty: 1, status: "In Progress" },
    { item: "Dormitory Beds & Frames", qty: 132, status: "Needed" },
    { item: "Mattresses & Bedding Sets", qty: 132, status: "Needed" },
    { item: "Replacement Uniforms", qty: 132, status: "Partial" },
    { item: "School Supplies & Kits", qty: 132, status: "Needed" },
    { item: "Electrical & Safety Systems", qty: 1, status: "Needed" },
];

const DONORS = [
    { name: "John N.", amount: "5,000", msg: "For the girls. Keep strong!" },
    { name: "Global Give Back", amount: "50,000", msg: "Standing with Morpus." },
    { name: "Anonymous", amount: "1,000", msg: "" },
    { name: "Sarah K.", amount: "2,500", msg: "Praying for quick rebuilding." }
];

export default function RebuildPage() {
    const [phone, setPhone] = useState("");
    const [amount, setAmount] = useState<string>("1000");
    const [customAmount, setCustomAmount] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [receipt, setReceipt] = useState(false);

    const progressRef = useRef(null);
    const progressInView = useInView(progressRef, { once: true });
    const FUNDING_PERCENT = 34;

    const handleDonate = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate STK Push delay
        setTimeout(() => {
            setIsSubmitting(false);
            setReceipt(true);
        }, 2500);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "In Progress": return "text-phoenix-orange bg-phoenix-orange/10 border-phoenix-orange/20";
            case "Needed": return "text-crisis-red bg-crisis-red/10 border-crisis-red/20";
            case "Partial": return "text-gold bg-gold/10 border-gold/20";
            default: return "text-gray-500 bg-gray-100 border-gray-200";
        }
    };

    return (
        <div className="bg-offwhite min-h-screen">
            {/* Hero Section */}
            <section className="bg-ink text-white pt-24 pb-32 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/img/DSC_6639.JPG"
                        alt="St. Elizabeth Morpus Dormitory"
                        fill
                        className="object-cover opacity-30 grayscale mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
                </div>
                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <span className="text-phoenix-orange font-sans font-bold tracking-widest uppercase mb-4 block">
                        Emergency Appeal
                    </span>
                    <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
                        The Phoenix Project: <br className="hidden md:block" /> Rebuilding Morpus
                    </h1>
                    <p className="text-xl text-gray-300 font-sans font-light leading-relaxed max-w-2xl mx-auto">
                        From the ashes of the February 2026 fire, we are building a stronger, safer sanctuary for 132 girls.
                    </p>
                </div>
            </section>

            {/* Photo strip */}
            <div className="grid grid-cols-4 h-44 overflow-hidden">
                {['/img/DSC_6652.JPG', '/img/DSC_6656.JPG', '/img/DSC_6660.JPG', '/img/DSC_6664.JPG'].map((src, i) => (
                    <div key={i} className="relative overflow-hidden">
                        <Image src={src} alt="School" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                ))}
            </div>

            {/* Main Content Area */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20 pb-24">
                <div className="flex flex-col lg:flex-row gap-12">

                    {/* Left Column: Story & Needs */}
                    <div className="w-full lg:w-7/12 space-y-12 bg-white p-8 md:p-12 rounded-[2rem] shadow-xl border border-gray-100">

                        {/* Timeline */}
                        <div>
                            <h2 className="text-3xl font-display font-bold text-ink mb-6">The Story</h2>
                            <div className="border-l-2 border-phoenix-orange ml-3 space-y-8 pb-4">
                                <div className="relative pl-8">
                                    <div className="absolute w-4 h-4 rounded-full bg-crisis-red -left-[9px] top-1 border-4 border-white shadow-sm" />
                                    <h4 className="font-bold text-ink font-sans">The Fire Breaks Out</h4>
                                    <p className="text-gray-600 text-sm mt-1">Late evening, a fire is discovered in the main Form 1 & 2 dormitory block.</p>
                                </div>
                                <div className="relative pl-8">
                                    <div className="absolute w-4 h-4 rounded-full bg-phoenix-orange -left-[9px] top-1 border-4 border-white shadow-sm" />
                                    <h4 className="font-bold text-ink font-sans">Emergency Evacuation</h4>
                                    <p className="text-gray-600 text-sm mt-1">Staff and head girls execute perfect evacuation protocols. 132 girls safely exit without a single casualty.</p>
                                </div>
                                <div className="relative pl-8">
                                    <div className="absolute w-4 h-4 rounded-full bg-gold -left-[9px] top-1 border-4 border-white shadow-sm" />
                                    <h4 className="font-bold text-ink font-sans">Current Status</h4>
                                    <p className="text-gray-600 text-sm mt-1">The building is condemned. Girls are sharing beds in temporary halls. Immediate reconstruction is mandatory.</p>
                                </div>
                            </div>
                        </div>

                        {/* Funding Progress (In View) */}
                        <div ref={progressRef} className="bg-offwhite rounded-2xl p-6 border border-gray-200">
                            <h3 className="font-display font-bold text-xl mb-4">Reconstruction Progress</h3>
                            <div className="flex justify-between items-end mb-2">
                                <span className="font-sans font-bold text-emerald-primary text-2xl">{FUNDING_PERCENT}%</span>
                                <span className="text-xs text-gray-500 font-sans font-medium uppercase tracking-wider">Target: 15.5M KES</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={progressInView ? { width: `${FUNDING_PERCENT}%` } : {}}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    className="h-full bg-gradient-to-r from-emerald-secondary to-emerald-primary rounded-full relative"
                                >
                                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_25%,rgba(255,255,255,0.2)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.2)_75%,rgba(255,255,255,0.2)_100%)] bg-[length:20px_20px] animate-[slide_1s_linear_infinite]" />
                                </motion.div>
                            </div>
                        </div>

                        {/* Needs Breakdown Table */}
                        <div>
                            <h2 className="text-3xl font-display font-bold text-ink mb-6">Needs Breakdown</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left font-sans text-sm">
                                    <thead>
                                        <tr className="border-b border-gray-200 text-gray-500 uppercase tracking-widest text-xs">
                                            <th className="pb-3 pr-4 font-semibold">Item</th>
                                            <th className="pb-3 px-4 font-semibold text-center">Qty</th>
                                            <th className="pb-3 pl-4 font-semibold text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {NEEDS_TABLE.map((row, idx) => (
                                            <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                                <td className="py-4 pr-4 font-medium text-ink">{row.item}</td>
                                                <td className="py-4 px-4 text-center text-gray-600">{row.qty}</td>
                                                <td className="py-4 pl-4 text-right">
                                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(row.status)}`}>
                                                        {row.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Donation Form & Social Proof */}
                    <div className="w-full lg:w-5/12 space-y-8">

                        <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gold/20 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl">🇰🇪</div>
                            <h3 className="font-display font-bold text-3xl text-ink mb-2">Donate Now</h3>
                            <p className="font-sans text-gray-500 text-sm mb-6">Secure M-Pesa STK Push Integration</p>

                            <form onSubmit={handleDonate} className="space-y-6">
                                <div>
                                    <label className="block font-sans text-sm font-semibold text-gray-700 mb-2">Phone Number (M-Pesa)</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-sans">+254</span>
                                        <input
                                            type="tel"
                                            required
                                            placeholder="724 578 225"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            className="w-full bg-offwhite border border-gray-200 rounded-xl py-3 pl-14 pr-4 font-sans focus:outline-none focus:ring-2 focus:ring-emerald-primary focus:border-transparent transition-shadow"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block font-sans text-sm font-semibold text-gray-700 mb-2">Amount (KES)</label>
                                    <div className="grid grid-cols-3 gap-3 mb-3">
                                        {["500", "1000", "5000"].map(preset => (
                                            <button
                                                key={preset}
                                                type="button"
                                                onClick={() => { setAmount(preset); setCustomAmount(""); }}
                                                className={`py-2 rounded-lg font-sans font-semibold text-sm transition-all ${amount === preset && !customAmount
                                                    ? "bg-emerald-primary text-white shadow-md border border-emerald-primary"
                                                    : "bg-offwhite text-gray-600 border border-gray-200 hover:border-emerald-primary/50"
                                                    }`}
                                            >
                                                {preset}
                                            </button>
                                        ))}
                                    </div>
                                    <input
                                        type="number"
                                        placeholder="Custom Amount"
                                        value={customAmount}
                                        onChange={(e) => { setCustomAmount(e.target.value); setAmount(e.target.value); }}
                                        className="w-full bg-offwhite border border-gray-200 rounded-xl py-3 px-4 font-sans focus:outline-none focus:ring-2 focus:ring-emerald-primary focus:border-transparent transition-shadow"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-crisis-red hover:bg-red-800 text-white font-sans font-bold py-4 rounded-xl transition-all duration-300 flex justify-center items-center gap-2 shadow-lg hover:shadow-crisis-red/30 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-0.5 active:translate-y-0"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Initiating Prompt...
                                        </>
                                    ) : (
                                        <>Proceed to Pay KES {customAmount || amount}</>
                                    )}
                                </button>
                            </form>

                            {/* Success Modal Simulation */}
                            <AnimatePresence>
                                {receipt && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-0 bg-white/95 backdrop-blur-md z-10 flex flex-col items-center justify-center p-8 text-center rounded-3xl"
                                    >
                                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                                            <FiCheckCircle className="w-8 h-8" />
                                        </div>
                                        <h4 className="font-display font-bold text-2xl text-ink mb-2">Payment Received!</h4>
                                        <p className="font-sans text-gray-600 mb-6 text-sm">Thank you for your generous contribution of KES {customAmount || amount}. A receipt has been sent tracking your donation.</p>
                                        <button
                                            onClick={() => setReceipt(false)}
                                            className="bg-emerald-primary text-white font-sans font-bold py-2 px-6 rounded-full hover:bg-emerald-secondary transition-colors"
                                        >
                                            Done
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                                <span className="text-xs text-gray-400 font-sans font-semibold uppercase tracking-wider block mb-3">Or Pay via Regular Paybill</span>
                                <p className="font-sans text-sm text-ink"><span className="text-gray-500">Paybill:</span> <strong>522533</strong></p>
                                <p className="font-sans text-sm text-ink"><span className="text-gray-500">Acct:</span> <strong>MORPUS132</strong></p>
                            </div>
                        </div>

                        {/* Share Buttons */}
                        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 text-center">
                            <h4 className="font-display font-bold text-lg mb-4 text-ink flex justify-center items-center gap-2">
                                <FiShare2 className="text-gold" /> Share the Campaign
                            </h4>
                            <div className="flex justify-center gap-4">
                                <button className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex justify-center items-center hover:bg-green-600 hover:text-white transition-colors">
                                    <FaWhatsapp className="w-5 h-5" />
                                </button>
                                <button className="w-12 h-12 bg-blue-50 text-blue-400 rounded-full flex justify-center items-center hover:bg-blue-400 hover:text-white transition-colors">
                                    <FaTwitter className="w-5 h-5" />
                                </button>
                                <button className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex justify-center items-center hover:bg-indigo-600 hover:text-white transition-colors">
                                    <FaFacebook className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Donors Wall */}
                        <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-gray-100">
                            <h3 className="font-display font-bold text-2xl text-ink mb-6 flex items-center justify-between">
                                Recent Donors
                                <FiHeart className="text-crisis-red" />
                            </h3>
                            <div className="space-y-4">
                                {DONORS.map((donor, idx) => (
                                    <div key={idx} className="flex gap-4 p-4 rounded-xl bg-offwhite border border-gray-50">
                                        <div className="w-10 h-10 bg-gradient-to-br from-emerald-primary to-emerald-secondary rounded-full flex items-center justify-center text-white font-display font-bold shrink-0">
                                            {donor.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="flex justify-between items-end gap-2 mb-1">
                                                <span className="font-sans font-bold text-ink">{donor.name}</span>
                                                <span className="font-sans font-semibold text-emerald-primary text-sm">KES {donor.amount}</span>
                                            </div>
                                            {donor.msg && <p className="font-sans text-sm text-gray-500 italic">"{donor.msg}"</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Partners */}
                        <div className="flex justify-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
                            <span className="font-sans font-bold text-ink text-sm">World Vision Partner</span>
                            <span className="font-sans font-bold text-ink text-sm">Global Give Back</span>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}
