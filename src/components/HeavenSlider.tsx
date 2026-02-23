"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function HeavenSlider() {
    return (
        <section className="w-full bg-white py-32 flex flex-col items-center justify-center text-center relative">

            {/* Pill header */}
            <span className="font-sans text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[#3D2C42] border border-[#3D2C42]/20 rounded-full px-6 py-2 mb-10">
                For Honeymoons
            </span>

            {/* Main Container with Arrows */}
            <div className="flex items-center justify-center w-full max-w-5xl px-4 relative">

                {/* Left Arrow */}
                <button className="absolute left-4 md:left-12 w-12 h-12 bg-[#EAE2EF] hover:bg-[#DCD0E4] rounded-full flex items-center justify-center text-[#2D2D2D] transition-colors">
                    <ChevronLeft size={20} strokeWidth={1.5} />
                </button>

                {/* Text Content */}
                <div className="flex flex-col items-center max-w-lg mx-auto">
                    <h2 className="font-serif text-6xl md:text-8xl text-[#162521] tracking-tighter leading-none mb-6">
                        The Heaven
                    </h2>
                    <p className="font-sans text-sm md:text-base text-[#2D2D2D]/80 leading-relaxed max-w-md">
                        Perched above the valley with full sunset views. Open layout, finalist design, total serenity.
                    </p>

                    <button className="mt-10 px-8 py-3 bg-[#EAE2EF] hover:bg-[#DCD0E4] transition-colors rounded-full font-sans text-xs font-bold tracking-[0.15em] text-[#3D2C42] uppercase">
                        Book From $240/Night
                    </button>

                    <span className="mt-6 font-sans text-xs font-bold tracking-[0.15em] uppercase text-[#162521] cursor-pointer hover:opacity-70 transition-opacity">
                        View Details
                    </span>
                </div>

                {/* Right Arrow */}
                <button className="absolute right-4 md:right-12 w-12 h-12 bg-[#EAE2EF] hover:bg-[#DCD0E4] rounded-full flex items-center justify-center text-[#2D2D2D] transition-colors">
                    <ChevronRight size={20} strokeWidth={1.5} />
                </button>

            </div>

        </section>
    );
}
