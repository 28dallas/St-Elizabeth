import Link from "next/link";
import Image from "next/image";

const FACILITIES = [
    {
        title: "Digital Learning Centre",
        desc: "State-of-the-art computer labs with high-speed satellite internet.",
        status: "Commissioned ✅",
        icon: "💻",
        img: "/img/DSC_6593.JPG",
        border: "hover:border-emerald-primary/30"
    },
    {
        title: "Modern Classrooms",
        desc: "Spacious, well-lit learning environments built for CBC pedagogy.",
        status: "Commissioned ✅",
        icon: "🏫",
        img: "/img/DSC_6596.JPG",
        border: "hover:border-blue-300"
    },
    {
        title: "Green Compound",
        desc: "Over 50,000 trees planted, creating a micro-climate.",
        status: "Going Green 🌱",
        icon: "🌿",
        img: "/img/DSC_6609.JPG",
        border: "hover:border-green-300"
    },
    {
        title: "Library & Resource Centre",
        desc: "Extensive collections of academic resources.",
        status: "Active 📚",
        icon: "📚",
        img: "/img/DSC_6620.JPG",
        border: "hover:border-purple-300"
    },
    {
        title: "Sports & Recreation",
        desc: "Fields and courts for athletics and holistic development.",
        status: "Active 🏃‍♀️",
        icon: "🏃‍♀️",
        img: "/img/DSC_6628.JPG",
        border: "hover:border-orange-300"
    },
    {
        title: "Boarding Facilities",
        desc: "Safe dormitories providing sanctuary for vulnerable girls.",
        status: "Rebuilding 🔨",
        icon: "🏠",
        img: "/img/DSC_6649.JPG",
        border: "hover:border-crisis-red/30"
    }
];

export default function FacilitiesTeaser() {
    return (
        <section className="py-24 bg-white w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-2xl">
                        <span className="text-gold font-sans font-bold tracking-widest uppercase text-sm">Campus Tour</span>
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-ink mt-2 mb-4">
                            World-Class Facilities
                        </h2>
                        <p className="text-gray-600 font-sans text-lg">
                            We continue to expand our infrastructure to provide the best possible environment for academic excellence and holistic growth.
                        </p>
                    </div>
                    <Link
                        href="/facilities"
                        className="hidden md:inline-flex items-center gap-2 font-sans font-semibold text-emerald-primary hover:text-emerald-secondary transition-colors underline decoration-2 underline-offset-4 decoration-emerald-primary/30 hover:decoration-emerald-primary"
                    >
                        Take Full Virtual Tour →
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {FACILITIES.map((facility, idx) => (
                        <div
                            key={idx}
                            className={`relative bg-gray-900 border border-transparent ${facility.border} rounded-3xl p-8 flex flex-col justify-end group overflow-hidden transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg min-h-[300px]`}
                        >
                            <Image
                                src={facility.img}
                                alt={facility.title}
                                fill
                                className="object-cover opacity-50 group-hover:opacity-40 transition-opacity duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-sans font-semibold text-ink shadow-sm z-10">
                                {facility.status}
                            </div>
                            <div className="relative z-10 mt-auto">
                                <div className="text-4xl mb-4 text-white group-hover:-translate-y-1 transition-transform">
                                    {facility.icon}
                                </div>
                                <h3 className="font-display font-bold text-xl text-white mb-2">{facility.title}</h3>
                                <p className="font-sans text-gray-200 text-sm leading-relaxed">{facility.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 md:hidden">
                    <Link
                        href="/facilities"
                        className="inline-flex w-full justify-center items-center gap-2 font-sans font-semibold text-emerald-primary hover:text-emerald-secondary transition-colors underline decoration-2 underline-offset-4 decoration-emerald-primary/30 hover:decoration-emerald-primary"
                    >
                        Take Full Virtual Tour →
                    </Link>
                </div>

            </div>
        </section>
    );
}
