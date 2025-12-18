'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';

export function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-white/80 backdrop-blur-md shadow-sm dark:bg-gray-950/80'
                    : 'bg-transparent'
                }`}
        >
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-2">
                    {/* Logo Placeholder */}
                    <div className="h-8 w-8 rounded-lg bg-blue-600"></div>
                    <span className="text-xl font-bold text-gray-900 dark:text-white">Newsy</span>
                </div>

                <nav className="hidden md:flex items-center gap-8">
                    <Link href="#features" className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                        Features
                    </Link>
                    <Link href="#pricing" className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                        Pricing
                    </Link>
                    <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                        About
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Link href="/signin" className="hidden sm:block text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                        Sign In
                    </Link>
                    <Link href="/signin">
                        <Button className="rounded-full px-6">Get Started</Button>
                    </Link>
                </div>
            </div>
        </header>
    );
}
