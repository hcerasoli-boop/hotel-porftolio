"use client";
import Image from "next/image";
import content from "@/content/home.json";

export default function LocationMap() {
    return (
        <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-black">

            {/* Background Satellite Image */}
            <Image
                src={content.location.backgroundImage}
                alt="Balinese jungle and coastline from above"
                fill
                sizes="100vw"
                className="object-cover opacity-60"
            />

            {/* Center Content Box */}
            <div className="relative z-10 flex flex-col items-center text-center text-white max-w-2xl px-4">

                <h2 className="font-serif text-5xl md:text-7xl mb-8 tracking-tighter">
                    {content.location.title}
                </h2>

                {/* Wavy white SVG */}
                <svg className="w-24 h-4 text-white mb-8" viewBox="0 0 100 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 10 Q10 0 20 10 T40 10 T60 10 T80 10 T100 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                </svg>

                <p className="font-sans text-sm md:text-base font-medium opacity-90 max-w-sm mb-12">
                    {content.location.description}
                </p>

                {/* View on Maps Button */}
                <a href="https://www.google.com/maps/place/Villa+Amara+Pradi/@-8.6801465,114.5458543,10z/data=!4m23!1m10!2m9!1shotel+bali!5m6!5m4!1s2026-03-17!2i2!4m1!1i2!16i180!6e3!3m11!1s0x2dd2474202e0dd2b:0x2cf857f99253362d!5m4!1s2026-03-17!2i2!4m1!1i2!8m2!3d-8.6801465!4d115.1555955!15sCgpob3RlbCBiYWxpkgEFaG90ZWyqAT0QASoJIgVob3RlbCgEMh4QASIaGZtNfAqXWhSB_dA9P1s4F7gjlYW-Wbkxx0syDhACIgpob3RlbCBiYWxp4AEA!16s%2Fg%2F11ss65sb5w?entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="rounded-full bg-white text-[#162521] px-8 py-3 font-sans text-xs font-bold tracking-[0.15em] uppercase hover:bg-white/90 transition-colors inline-block">
                    View on Maps
                </a>

            </div>

        </section>
    );
}
