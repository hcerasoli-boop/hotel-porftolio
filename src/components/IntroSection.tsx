"use client";
import { Utensils, MapPin, Tent } from "lucide-react"; // Using Tent for yoga/meditation as a minimalist icon
import content from "@/content/home.json";

export default function IntroSection() {
    return (
        <section className="w-full bg-white flex flex-col items-center justify-center py-32 px-4 md:px-16 text-center">

            {/* Subtitle */}
            <span className="text-[#2D2D2D] font-sans text-xs font-bold tracking-[0.2em] uppercase mb-12">
                {content.intro.subtitle}
            </span>

            {/* Main Intro Text */}
            <h3 className="font-serif text-[#162521] text-3xl md:text-5xl lg:text-[3rem] leading-[1.3] md:leading-[1.4] max-w-5xl tracking-tight mb-24 mx-auto text-center px-4">
                {content.intro.textLine1}
            </h3>

            {/* Amenities Icons */}
            <div className="flex flex-col md:flex-row items-start justify-center gap-16 md:gap-32">

                {/* Cuisine */}
                <div className="flex flex-col items-center max-w-[140px]">
                    <Utensils size={36} className="text-[#7D5C8A] mb-6 stroke-1" />
                    <span className="font-sans text-[0.65rem] font-bold tracking-[0.2em] uppercase text-[#3D2C42] leading-relaxed">
                        Organic Local<br />Cuisine
                    </span>
                </div>

                {/* Yoga */}
                <div className="flex flex-col items-center max-w-[140px]">
                    <Tent size={36} className="text-[#7D5C8A] mb-6 stroke-1" />
                    <span className="font-sans text-[0.65rem] font-bold tracking-[0.2em] uppercase text-[#3D2C42] leading-relaxed">
                        Daily Yoga &<br />Meditation
                    </span>
                </div>

                {/* Location */}
                <div className="flex flex-col items-center max-w-[140px]">
                    <MapPin size={36} className="text-[#7D5C8A] mb-6 stroke-1" />
                    <span className="font-sans text-[0.65rem] font-bold tracking-[0.2em] uppercase text-[#3D2C42] leading-relaxed">
                        Located in<br />Heart of Ubud,<br />Bali
                    </span>
                </div>

            </div>
        </section>
    );
}
