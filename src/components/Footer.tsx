"use client";
import Image from "next/image";
import Link from "next/link";
import content from "@/content/home.json";

export default function Footer() {
    return (
        <footer className="w-full bg-[#162521] text-[#EADDCE] flex flex-col pt-4 overflow-hidden">

            {/* Top Image Banner */}
            <div className="w-[96%] mx-auto h-[50vh] min-h-[400px] relative rounded-t-[2rem] overflow-hidden">
                <Image
                    src={content.footer.backgroundImage}
                    alt="Outdoor bathtub at Villa Amara Pradi"
                    fill
                    className="object-cover"
                />
                {/* Dark overlay for contrast */}
                <div className="absolute inset-0 bg-black/20" />

                {/* Centered Text on Image */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                    <h2 className="font-serif text-5xl md:text-7xl lg:text-[7rem] text-white tracking-tighter leading-none mb-4">
                        {content.footer.title}
                    </h2>
                    <button className="mt-8 rounded-full bg-white text-[#162521] px-8 py-3 font-sans text-xs font-bold tracking-[0.15em] uppercase hover:bg-white/90 transition-colors">
                        Reserve Your Stay
                    </button>
                </div>
            </div>

            {/* Grid Links Section */}
            <div className="w-full px-8 md:px-16 py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-8 border-b border-[#EADDCE]/10">

                {/* Brand Column */}
                <div className="flex flex-col">
                    <h3 className="font-serif text-3xl italic mb-6">Villa Amara Pradi</h3>
                    <p className="font-sans text-sm text-[#EADDCE]/60 leading-loose max-w-xs">
                        {content.footer.brandSubtitle}
                    </p>
                </div>

                {/* Explore Links */}
                <div className="flex flex-col font-sans text-sm font-medium space-y-4">
                    <span className="text-[0.65rem] font-bold tracking-[0.2em] text-[#EADDCE]/40 uppercase mb-4 block">Explore</span>
                    <Link href="#" className="hover:text-white transition-colors">The Rooms</Link>
                    <Link href="#" className="hover:text-white transition-colors">Dining & Cuisine</Link>
                    <Link href="#" className="hover:text-white transition-colors">Wellness & Yoga</Link>
                    <Link href="#" className="hover:text-white transition-colors">Curated Experiences</Link>
                </div>

                {/* Contact info */}
                <div className="flex flex-col font-sans text-sm space-y-4">
                    <span className="text-[0.65rem] font-bold tracking-[0.2em] text-[#EADDCE]/40 uppercase mb-4 block">Connect</span>
                    <p className="text-[#EADDCE]">Jalan Raya Tegalalang No. 88<br />Ubud, Bali, Indonesia 80561</p>
                    <a href="mailto:hello@amarapradi.com" className="hover:text-white transition-colors">hello@amarapradi.com</a>
                    <a href="tel:+628123456789" className="hover:text-white transition-colors">+62 812 3456 789</a>
                </div>

                {/* Social */}
                <div className="flex flex-col font-sans text-sm space-y-4">
                    <span className="text-[0.65rem] font-bold tracking-[0.2em] text-[#EADDCE]/40 uppercase mb-4 block">Social</span>
                    <Link href="#" className="hover:text-white transition-colors">Instagram</Link>
                    <Link href="#" className="hover:text-white transition-colors">Facebook</Link>
                    <Link href="#" className="hover:text-white transition-colors">Pinterest</Link>
                </div>

            </div>

            {/* Bottom Legal */}
            <div className="w-full px-8 md:px-16 py-8 flex flex-col md:flex-row justify-between items-center font-sans text-[0.65rem] font-bold tracking-[0.1em] text-[#EADDCE]/40 uppercase">
                <span>© {new Date().getFullYear()} Villa Amara Pradi Bali</span>
                <div className="flex gap-8 mt-4 md:mt-0">
                    <Link href="#" className="hover:text-[#EADDCE] transition-colors">Terms</Link>
                    <Link href="#" className="hover:text-[#EADDCE] transition-colors">Privacy</Link>
                </div>
            </div>

        </footer>
    );
}
