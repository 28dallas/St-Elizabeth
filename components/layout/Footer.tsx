import Link from "next/link";
import { FiMail, FiPhone, FiMapPin, FiTwitter, FiFacebook, FiInstagram } from "react-icons/fi";

const NAV_LINKS = [
    { name: "About", href: "/about" },
    { name: "Academics", href: "/academics" },
    { name: "STEM Hub", href: "/stem-hub" },
    { name: "Facilities", href: "/facilities" },
    { name: "Rebuild", href: "/rebuild" },
    { name: "Admissions", href: "/admissions" },
];

export default function Footer() {
    return (
        <footer className="bg-ink text-white/90 pt-16 pb-8 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand/About */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-emerald-primary flex items-center justify-center">
                                <span className="font-display font-bold text-white tracking-widest text-lg">S.E</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-display font-bold text-white leading-tight text-lg">
                                    St. Elizabeth
                                </span>
                                <span className="font-serif text-gold text-xs font-semibold tracking-wider uppercase">
                                    Morpus Girls
                                </span>
                            </div>
                        </div>
                        <p className="text-sm text-gray-300 leading-relaxed font-light font-sans max-w-sm">
                            The premier C3 public girls boarding school in West Pokot County, Kenya. A sanctuary for dreamers, a launchpad for leaders.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-display font-bold text-lg text-white mb-4 relative inline-block">
                            Quick Links
                            <span className="absolute bottom-0 left-0 w-1/2 h-[2px] bg-emerald-primary -mb-1"></span>
                        </h3>
                        <ul className="space-y-2">
                            {NAV_LINKS.map(link => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-sm text-gray-300 hover:text-gold transition-colors font-light">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-display font-bold text-lg text-white mb-4 relative inline-block">
                            Contact Us
                            <span className="absolute bottom-0 left-0 w-1/2 h-[2px] bg-emerald-primary -mb-1"></span>
                        </h3>
                        <ul className="space-y-4 text-sm font-light text-gray-300">
                            <li className="flex items-start gap-3">
                                <FiMapPin className="text-gold w-5 h-5 flex-shrink-0 mt-0.5" />
                                <span className="leading-snug">
                                    Kipkomo Sub-County,<br />
                                    West Pokot County,<br />
                                    Kenya
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FiPhone className="text-gold w-5 h-5 flex-shrink-0" />
                                <span>0724578225</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FiMail className="text-gold w-5 h-5 flex-shrink-0" />
                                <span>principal@stelizabethmorpus.ac.ke</span>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-display font-bold text-lg text-white mb-4 relative inline-block">
                            Support Our Mission
                            <span className="absolute bottom-0 left-0 w-1/2 h-[2px] bg-emerald-primary -mb-1"></span>
                        </h3>
                        <p className="text-sm text-gray-300 leading-relaxed font-light mb-4">
                            Join us in empowering the girl-child and rebuilding our community.
                        </p>
                        <div className="flex flex-col gap-3">
                            <Link href="/rebuild" className="text-center bg-crisis-red hover:bg-crisis-red/90 text-white font-medium py-2 px-4 rounded transition-colors text-sm">
                                Donate to Rebuild
                            </Link>
                            <Link href="/sanctuary" className="text-center border border-white/30 hover:border-white text-white font-medium py-2 px-4 rounded transition-colors text-sm">
                                Learn About Our Sanctuary
                            </Link>
                        </div>

                        {/* Socials */}
                        <div className="flex items-center gap-4 mt-6">
                            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-emerald-primary hover:text-white transition-all text-gray-300">
                                <FiFacebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-emerald-primary hover:text-white transition-all text-gray-300">
                                <FiTwitter className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-emerald-primary hover:text-white transition-all text-gray-300">
                                <FiInstagram className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 mt-8 text-center sm:flex sm:justify-between sm:text-left text-xs font-light text-gray-400">
                    <p>&copy; {new Date().getFullYear()} St. Elizabeth Girls Senior School Morpus. All rights reserved.</p>
                    <div className="flex items-center justify-center sm:justify-end gap-4 mt-4 sm:mt-0">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
