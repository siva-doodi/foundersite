'use client';

import React, { useState, useEffect, useRef } from 'react';
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

export default function Header() {
    const [isScrolledDown, setIsScrolledDown] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);
    const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
    const servicesRef = useRef(null);
    const mobileMenuRef = useRef(null);
    const pathname = usePathname();

    // Scroll & pathname logic
    useEffect(() => {
        if (pathname !== '/') {
            setIsScrolledDown(true); // Always apply shadow & color for inner pages
            return;
        }
        setIsScrolledDown(window.scrollY > 0);
        const onScroll = () => setIsScrolledDown(window.scrollY > 0);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, [pathname]);

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handlePointerDown(e) {
            const target = e.target;
            if (servicesRef.current && !servicesRef.current.contains(target)) {
                setIsServicesOpen(false);
            }
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(target)) {
                setIsMobileServicesOpen(false);
            }
        }
        document.addEventListener('pointerdown', handlePointerDown);
        return () => document.removeEventListener('pointerdown', handlePointerDown);
    }, []);

    return (
        <header
            className={clsx(
                'fixed w-full top-0 left-0 z-50 transition-all duration-300 lg:px-12',
                isScrolledDown
                    ? 'bg-primary-bg shadow-xl text-primary-text'
                    : 'bg-transparent text-white'
            )}
        >
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-xl font-bold">
                    Foundation
                </Link>

                {/* Navigation & Social Icons */}
                <nav className="hidden text-md md:flex items-center space-x-6">
                    <Link href="/" className="hover:text-primary transition">
                        HOME
                    </Link>
                    <Link href="/media" className="hover:text-primary transition">
                        MEDIA
                    </Link>
                    <Link href="/chairman" className="hover:text-primary transition">
                        CHAIRMAN
                    </Link>
                    <Link href="/contact" className="hover:text-primary transition">
                        CONTACT
                    </Link>

                    {/* Social Icons */}
                    <div className="flex items-center gap-3 ml-4">
                        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700 cursor-pointer">
                            <FaFacebook className="text-white text-lg" />
                        </div>
                        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-sky-500 hover:bg-sky-600 cursor-pointer">
                            <FaTwitter className="text-white text-lg" />
                        </div>
                        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-pink-600 hover:bg-pink-700 cursor-pointer">
                            <FaInstagram className="text-white text-lg" />
                        </div>
                    </div>
                </nav>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center">
                    <button
                        onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                        className="text-2xl"
                    >
                        ☰
                    </button>
                    {isMobileServicesOpen && (
                        <div
                            ref={mobileMenuRef}
                            className="absolute top-16 right-6 bg-white text-gray-900 shadow-md p-4 rounded-md space-y-2"
                        >
                            <Link href="/" className="block hover:text-primary">
                                Home
                            </Link>
                            <Link href="/services" className="block hover:text-primary">
                                Services
                            </Link>
                            <Link href="/about" className="block hover:text-primary">
                                About
                            </Link>
                            <Link href="/contact" className="block hover:text-primary">
                                Contact
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </header>

    );
}
