'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-20 md:pt-48 md:pb-32">
            {/* Background Gradients */}
            <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-black bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
                <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-400 opacity-20 blur-[100px] dark:bg-blue-500"></div>
            </div>

            <div className="container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-6 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-600 dark:border-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                >
                    <Sparkles className="mr-2 h-4 w-4" />
                    <span className="font-medium">Reclaim your inbox today</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mx-auto mb-6 max-w-4xl text-5xl font-bold tracking-tight text-gray-900 dark:text-white md:text-7xl"
                >
                    Your Newsletters, <br />
                    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        Finally Organized.
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mx-auto mb-10 max-w-2xl text-lg text-gray-600 dark:text-gray-300 md:text-xl"
                >
                    Stop drowning in emails. Newsy automatically finds, organizes, and
                    presents your newsletters in a beautiful, distraction-free reading
                    environment.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col items-center justify-center gap-4 sm:flex-row"
                >
                    <Link href="/signin">
                        <Button size="lg" className="h-12 rounded-full px-8 text-base">
                            Get Started Free
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                    <Link href="#features">
                        <Button
                            variant="outline"
                            size="lg"
                            className="h-12 rounded-full px-8 text-base"
                        >
                            See How It Works
                        </Button>
                    </Link>
                </motion.div>

                {/* App Preview Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="relative mx-auto mt-20 max-w-5xl rounded-xl border border-gray-200 bg-white/50 p-2 shadow-2xl backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/50"
                >
                    <div className="aspect-[16/9] overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800">
                        {/* Placeholder for actual app screenshot or interactive demo */}
                        <div className="flex h-full w-full items-center justify-center text-gray-400">
                            <div className="text-center">
                                <div className="mb-4 text-6xl">📧 ✨</div>
                                <p>App Interface Preview</p>
                            </div>
                        </div>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute -bottom-6 -right-6 -z-10 h-64 w-64 rounded-full bg-indigo-500 opacity-20 blur-[80px]"></div>
                    <div className="absolute -left-6 -top-6 -z-10 h-64 w-64 rounded-full bg-blue-500 opacity-20 blur-[80px]"></div>
                </motion.div>
            </div>
        </section>
    );
}
