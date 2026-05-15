export default function PartnersStrip() {
    const PARTNERS = [
        "🌍 World Vision Kenya",
        "🤝 Global Give Back Circle",
        "🏛️ West Pokot County Government",
        "📚 Ministry of Education Kenya",
        "🌱 Community Women's Groups"
    ];

    return (
        <section className="bg-offwhite py-12 border-y border-gray-200 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <p className="text-center text-sm font-sans font-bold text-gray-400 uppercase tracking-widest mb-8">
                    Trusted Partners & Supporters
                </p>

                {/* Marquee Container */}
                <div className="relative flex overflow-x-hidden group">
                    <div className="flex animate-[ticker_20s_linear_infinite] whitespace-nowrap group-hover:[animation-play-state:paused]">
                        {/* Double the list to support infinite scroll seamlessly */}
                        {[...PARTNERS, ...PARTNERS].map((partner, idx) => (
                            <span
                                key={idx}
                                className="mx-8 font-sans font-semibold text-gray-500 text-lg hover:text-emerald-primary transition-colors cursor-pointer flex items-center"
                            >
                                {partner}
                            </span>
                        ))}
                    </div>

                    {/* Tailwind JIT keyframes for ticker if not defined globally */}
                    <style dangerouslySetInnerHTML={{
                        __html: `
            @keyframes ticker {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
          `}} />
                </div>
            </div>
        </section>
    );
}
