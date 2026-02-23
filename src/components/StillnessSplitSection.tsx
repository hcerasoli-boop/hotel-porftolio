"use client";
import Image from "next/image";
import content from "@/content/home.json";

export default function StillnessSplitSection() {
    return (
        <section className="w-full bg-[#0B1220] flex flex-col md:flex-row min-h-[90vh] overflow-hidden">

            {/* Left Text Half */}
            <div className="w-full md:w-1/2 flex flex-col justify-center px-16 py-32 md:py-0 relative z-10 text-white">

                <span className="font-sans text-[0.65rem] font-bold tracking-[0.2em] uppercase text-white/50 mb-8">
                    {content.stillness.subtitle}
                </span>

                <h2 className="font-serif text-6xl md:text-[5.5rem] leading-[0.9] tracking-tighter mb-12">
                    {content.stillness.titlePart1}<br />
                    <span className="italic relative z-10 font-light">
                        {content.stillness.titleHighlight}
                        {/* Wavy Underline SVG */}
                        <svg className="absolute -bottom-6 left-0 w-48 h-6 text-white" viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0 10 Q10 0 20 10 T40 10 T60 10 T80 10 T100 10 T120 10 T140 10 T160 10 T180 10 T200 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                        </svg>
                    </span>
                </h2>

                <div className="font-sans text-sm md:text-base text-white/70 leading-relaxed max-w-sm space-y-6">
                    <p>
                        {content.stillness.description1}
                    </p>
                    <p>
                        {content.stillness.description2}
                    </p>
                </div>

                {/* Pill Button */}
                <button className="mt-16 w-max rounded-full bg-[#EAE2EF] hover:bg-[#DCD0E4] px-8 py-3 text-[#3D2C42] font-sans text-xs font-bold tracking-[0.15em] uppercase transition-colors">
                    {content.stillness.buttonText}
                </button>
            </div>

            {/* Right Image Half */}
            <div className="w-full md:w-1/2 relative min-h-[50vh] md:min-h-full">
                {/* Rounded inset container for the image */}
                <div className="absolute inset-4 md:inset-8 lg:inset-y-16 lg:inset-r-16 lg:inset-l-0 rounded-2xl overflow-hidden">
                    <Image
                        src={content.stillness.image}
                        alt="Aerial view of Villa Amara Pradi"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>
            </div>

        </section>
    );
}
