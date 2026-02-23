"use client";
import Image from "next/image";
import { useState } from "react";
import { Calendar, ChevronDown } from "lucide-react";
import content from "@/content/home.json";

export default function HeroSection() {
    const [arrivalDate, setArrivalDate] = useState("");
    const [departureDate, setDepartureDate] = useState("");
    const room = "The Pavilion";

    return (
        <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden">

            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full z-0">
                <Image
                    src={content.hero.backgroundImage}
                    alt="Villa Amara Pradi Pool Sanctuary"
                    fill
                    priority
                    className="object-cover"
                />
                {/* Subtle dark gradient to ensure text readability */}
                <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Main Text content */}
            <div className="relative z-10 flex flex-col items-center text-center text-[#F4F1EE] px-4 mt-16 max-w-4xl">
                <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.9] drop-shadow-sm">
                    {content.hero.titlePart1}<br />
                    <span className="italic flex items-center justify-center gap-4">
                        in the <span className="relative">
                            {content.hero.titleHighlight}
                            {/* Wavy Underline SVG */}
                            <svg className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[120%] h-8 text-[#F4F1EE]/80" viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 10 Q10 0 20 10 T40 10 T60 10 T80 10 T100 10 T120 10 T140 10 T160 10 T180 10 T200 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                            </svg>
                        </span>
                    </span>
                </h2>
                <p className="mt-12 font-sans font-medium opacity-90 text-lg md:text-xl max-w-lg mx-auto leading-relaxed">
                    {content.hero.subtitlePart1}<br />{content.hero.subtitlePart2}
                </p>
            </div>

            {/* Booking Bar Wrapper */}
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-5xl">
                {/* Booking Bar Container */}
                <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl overflow-hidden font-sans text-left">

                    {/* Arrival */}
                    <div className="flex-1 px-6 py-5 border-b md:border-b-0 md:border-r border-gray-200">
                        <span className="text-[0.65rem] uppercase tracking-[0.1em] font-bold text-[#3B2844] block mb-2">Arrival</span>
                        <div className="flex items-center justify-between text-base">
                            <input
                                type="text"
                                placeholder="Choose date"
                                className="outline-none bg-transparent w-full text-[#8B929A] placeholder-[#8B929A] font-medium"
                                value={arrivalDate}
                                onChange={(e) => setArrivalDate(e.target.value)}
                            />
                            <Calendar size={20} strokeWidth={1.5} className="text-[#3B2844]" />
                        </div>
                    </div>

                    {/* Departure */}
                    <div className="flex-1 px-6 py-5 border-b md:border-b-0 md:border-r border-gray-200">
                        <span className="text-[0.65rem] uppercase tracking-[0.1em] font-bold text-[#3B2844] block mb-2">Departure</span>
                        <div className="flex items-center justify-between text-base">
                            <input
                                type="text"
                                placeholder="Choose date"
                                className="outline-none bg-transparent w-full text-[#8B929A] placeholder-[#8B929A] font-medium"
                                value={departureDate}
                                onChange={(e) => setDepartureDate(e.target.value)}
                            />
                            <Calendar size={20} strokeWidth={1.5} className="text-[#3B2844]" />
                        </div>
                    </div>

                    {/* Room Dropdown (Simulated) */}
                    <div className="flex-1 px-6 py-5 border-b md:border-b-0 md:border-r border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors">
                        <span className="text-[0.65rem] uppercase tracking-[0.1em] font-bold text-[#3B2844] block mb-2">Room</span>
                        <div className="flex items-center justify-between text-base font-semibold text-[#1F2937]">
                            <span>{room}</span>
                            <ChevronDown size={20} strokeWidth={1.5} className="text-[#3B2844]" />
                        </div>
                    </div>

                    {/* Check Availability CTA */}
                    <div className="flex-1 bg-[#F5ECF6] hover:bg-[#EBDDF0] transition-colors flex items-center justify-center cursor-pointer p-6 md:p-0">
                        <span className="text-xs uppercase tracking-[0.1em] font-bold text-[#3B2844]">
                            Check Availability
                        </span>
                    </div>

                </div>
            </div>

        </section>
    );
}
