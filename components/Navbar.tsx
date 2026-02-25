"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-sm py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {/* Milk Drop SVG */}
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2.5C12 2.5 5 9.5 5 15C5 18.866 8.13401 22 12 22C15.866 22 19 18.866 19 15C19 9.5 12 2.5 12 2.5Z" fill="url(#paint0_linear)" />
                        <defs>
                            <linearGradient id="paint0_linear" x1="12" y1="2.5" x2="12" y2="22" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#f278b7ff" />
                                <stop offset="1" stopColor="#D946EF" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <span className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-fuchsia-500">
                        Smoodh
                    </span>
                </div>
                <div className="hidden md:flex space-x-8 text-sm font-semibold tracking-wide uppercase">
                    <a href="#" className="hover:text-pink-500 transition-colors">Our Story</a>
                    <a href="#" className="hover:text-pink-500 transition-colors">Flavors</a>
                    <a href="#" className="hover:text-pink-500 transition-colors">Quality</a>
                </div>

                <button className="relative group px-8 py-3 rounded-full bg-black text-white font-bold tracking-wide overflow-hidden text-sm uppercase">
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-pink-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative z-10">Order Now</span>
                </button>
            </div>
        </nav>
    );
}
