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
                    <span className="text-blue-600 dark:text-blue-500">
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
                        {/* Static preview of the Newsy app */}
                        <div className="flex h-full w-full bg-white text-left dark:bg-gray-900">
                            {/* Rail */}
                            <div className="hidden w-16 flex-col items-center gap-4 border-r border-gray-100 py-5 sm:flex dark:border-gray-800">
                                <div className="flex size-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">N</div>
                                <div className="size-8 rounded-lg bg-blue-50 dark:bg-blue-950/50" />
                                <div className="size-8 rounded-lg bg-gray-100 dark:bg-gray-800" />
                                <div className="size-8 rounded-lg bg-gray-100 dark:bg-gray-800" />
                            </div>
                            {/* Newsletter list */}
                            <div className="w-2/5 border-r border-gray-100 dark:border-gray-800">
                                <div className="border-b border-gray-100 px-4 py-3 text-xs font-semibold tracking-wide text-gray-400 uppercase dark:border-gray-800">
                                    Newsletters
                                </div>
                                <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                                    {[
                                        { n: 'Morning Brew', s: 'Markets rally as...', c: 'bg-amber-500', active: true, unread: true },
                                        { n: 'Stratechery', s: 'The end of the beginning', c: 'bg-indigo-500', unread: true },
                                        { n: "Lenny's Newsletter", s: 'How the best PMs...', c: 'bg-rose-500' },
                                        { n: 'TLDR', s: 'Apple ships new...', c: 'bg-sky-500' },
                                        { n: 'The Hustle', s: 'The $2B side hustle', c: 'bg-emerald-500' },
                                    ].map((it) => (
                                        <li
                                            key={it.n}
                                            className={`flex items-center gap-3 px-4 py-3 ${it.active ? 'bg-blue-50/70 dark:bg-blue-950/30' : ''}`}
                                        >
                                            <div className={`size-7 shrink-0 rounded-full ${it.c}`} />
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center gap-2">
                                                    <span
                                                        className={`truncate text-sm ${it.unread ? 'font-semibold text-gray-900 dark:text-gray-100' : 'text-gray-600 dark:text-gray-400'}`}
                                                    >
                                                        {it.n}
                                                    </span>
                                                    {it.unread && <span className="size-1.5 shrink-0 rounded-full bg-blue-600" />}
                                                </div>
                                                <p className="truncate text-xs text-gray-400">{it.s}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {/* Reader */}
                            <div className="hidden flex-1 flex-col p-6 md:flex">
                                <div className="h-1 w-24 rounded-full bg-blue-600" />
                                <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">The end of the beginning</h3>
                                <div className="mt-3 flex items-center gap-2">
                                    <div className="size-6 rounded-full bg-indigo-500" />
                                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">Stratechery</span>
                                    <span className="text-xs text-gray-400">· 6 min read</span>
                                </div>
                                <div className="mt-5 space-y-2.5">
                                    <div className="h-2.5 w-full rounded-full bg-gray-100 dark:bg-gray-800" />
                                    <div className="h-2.5 w-11/12 rounded-full bg-gray-100 dark:bg-gray-800" />
                                    <div className="h-2.5 w-full rounded-full bg-gray-100 dark:bg-gray-800" />
                                    <div className="h-2.5 w-4/5 rounded-full bg-gray-100 dark:bg-gray-800" />
                                    <div className="h-2.5 w-full rounded-full bg-gray-100 dark:bg-gray-800" />
                                    <div className="h-2.5 w-2/3 rounded-full bg-gray-100 dark:bg-gray-800" />
                                </div>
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
