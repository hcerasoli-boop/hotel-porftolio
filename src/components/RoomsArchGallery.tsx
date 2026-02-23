"use client";
import Image from "next/image";
import { BedDouble, Trees, Bath } from "lucide-react";
import content from "@/content/home.json";

export default function RoomsArchGallery() {
    const rooms = content.rooms;

    return (
        <section className="w-full bg-[#F4F1EE] pt-12 pb-32 overflow-hidden">
            <div className="flex gap-4 md:gap-8 px-4 md:px-8 w-full max-w-[100vw] overflow-x-auto no-scrollbar snap-x snap-mandatory">

                {rooms.map((room, index) => (
                    <div
                        key={index}
                        className="relative flex-none w-[85vw] md:w-[30vw] aspect-[3/4] md:aspect-[4/5] rounded-t-full overflow-hidden snap-center group"
                    >
                        {/* Background Image fixed in the arch */}
                        <Image
                            src={room.image}
                            alt={room.name}
                            fill
                            sizes="(max-width: 768px) 85vw, 30vw"
                            className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                        />

                        {/* Bottom Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

                        {/* Meta Information at bottom */}
                        <div className="absolute bottom-8 left-0 w-full flex justify-center items-center gap-6 md:gap-10 text-white font-sans text-[0.6rem] md:text-[0.65rem] font-bold tracking-[0.15em] uppercase z-10">
                            <span className="flex items-center gap-2">
                                <BedDouble size={14} className="opacity-80" strokeWidth={1.5} /> {room.guests}
                            </span>
                            <span className="flex items-center gap-2">
                                <Trees size={14} className="opacity-80" strokeWidth={1.5} /> {room.view}
                            </span>
                            <span className="flex items-center gap-2">
                                <Bath size={14} className="opacity-80" strokeWidth={1.5} /> {room.feature}
                            </span>
                        </div>
                    </div>
                ))}

            </div>
        </section>
    );
}
