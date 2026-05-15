"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const NAV_LINKS = [
    { name: "About", href: "/about" },
    { name: "Academics", href: "/academics" },
    { name: "STEM Hub", href: "/stem-hub" },
    { name: "Facilities", href: "/facilities" },
    { name: "Rebuild", href: "/rebuild" },
    { name: "Admissions", href: "/admissions" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Prevent scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [mobileMenuOpen]);

    const menuVariants: any = {
        closed: { opacity: 0, x: "100%" },
        open: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut", staggerChildren: 0.1, delayChildren: 0.2 } },
    };

    const itemVariants = {
        closed: { opacity: 0, y: 20 },
        open: { opacity: 1, y: 0 },
    };

    return (
        <header
            className={`sticky top-0 z-40 w-full transition-all duration-300 bg-white/95 backdrop-blur-[12px] border-b ${scrolled ? "shadow-md border-gray-200 py-2" : "border-transparent py-4"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

                {/* Logo Section */}
                <Link href="/" className="flex items-center gap-3 z-50 relative">
                    <div className="w-10 h-10 rounded-full bg-emerald-primary flex items-center justify-center shadow-lg">
                        <span className="font-display font-bold text-white tracking-widest text-lg">S.E</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-display font-bold text-ink leading-tight text-lg sm:text-xl">
                            St. Elizabeth
                        </span>
                        <span className="font-serif text-emerald-primary text-xs font-semibold tracking-wider uppercase">
                            Morpus Girls
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => {
                        const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/');
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="relative text-sm font-sans font-medium text-ink/80 hover:text-emerald-primary transition-colors group py-2"
                            >
                                {link.name}
                                <span className={`absolute bottom-0 left-0 h-[2px] bg-emerald-primary transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                            </Link>
                        );
                    })}
                </nav>

                {/* Desktop CTA */}
                <div className="hidden md:flex items-center">
                    <Link
                        href="/admissions"
                        className="bg-gold hover:bg-gold-light text-white font-sans font-semibold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow hover:shadow-lg"
                    >
                        Apply Now
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden z-50 p-2 text-ink"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
                </button>

            </div>

            {/* Mobile Overlay Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed inset-0 bg-offwhite z-40 flex flex-col justify-center items-center px-6"
                    >
                        <nav className="flex flex-col items-center gap-8 text-center mt-12 w-full">
                            {NAV_LINKS.map((link) => (
                                <motion.div key={link.name} variants={itemVariants} className="w-full">
                                    <Link
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block text-3xl font-display font-medium text-ink hover:text-emerald-primary transition-colors py-2 border-b border-gray-200/50"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div variants={itemVariants} className="mt-8">
                                <Link
                                    href="/admissions"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="bg-gold text-white font-sans font-bold py-4 px-10 rounded-full text-lg w-full tracking-wide shadow-md"
                                >
                                    Apply Now
                                </Link>
                            </motion.div>
                        </nav>
                        {/* Optional bottom aesthetic text or logo could go here */}
                        <motion.div variants={itemVariants} className="absolute bottom-8 italic font-serif text-emerald-primary/60">
                            Sanctuary for the Dreamer
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
