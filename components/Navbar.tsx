'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Services', href: '#services' },
        { name: 'Work', href: '#work' },
        { name: 'Process', href: '#process' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${scrolled
                ? 'bg-black/80 backdrop-blur-lg border-white/10 py-4 shadow-lg'
                : 'bg-transparent border-transparent py-6'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2 group">
                    <span className="w-3 h-3 bg-[#00f7ff] rounded-full group-hover:shadow-[0_0_10px_#00f7ff] transition-all" />
                    NeonFrame
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#00f7ff] transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                    <button className="px-5 py-2 text-sm font-bold text-black bg-white rounded-full hover:bg-[#00f7ff] transition-colors">
                        Let's Talk
                    </button>
                </div>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden text-white focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <div className="w-8 h-8 flex flex-col justify-center items-end gap-1.5">
                        <span className={`block h-[2px] bg-white transition-all duration-300 ${isOpen ? 'w-8 rotate-45 translate-y-2' : 'w-8'}`} />
                        <span className={`block h-[2px] bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : 'w-6'}`} />
                        <span className={`block h-[2px] bg-white transition-all duration-300 ${isOpen ? 'w-8 -rotate-45 -translate-y-2' : 'w-4'}`} />
                    </div>
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
            >
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="text-3xl font-bold text-white hover:text-[#00f7ff] transition-colors"
                    >
                        {link.name}
                    </Link>
                ))}
                <button className="mt-8 px-8 py-4 text-lg font-bold text-black bg-[#00f7ff] rounded-full hover:bg-white transition-colors">
                    Book a Call
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
