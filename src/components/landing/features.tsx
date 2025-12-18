'use client';

import { motion } from 'framer-motion';
import { Mail, LayoutGrid, Shield, Zap } from 'lucide-react';

const features = [
    {
        title: 'Smart Inbox Scanning',
        description:
            'Our intelligent algorithms scan your Gmail to automatically identify and categorize newsletters, separating them from the noise.',
        icon: Mail,
        className: 'md:col-span-2',
    },
    {
        title: 'Distraction-Free Reading',
        description:
            'Read your newsletters in a clean, focused environment designed for content consumption, not email management.',
        icon: LayoutGrid,
        className: 'md:col-span-1',
    },
    {
        title: 'Privacy First',
        description:
            'Your data stays yours. We only process what is necessary to organize your newsletters and never sell your information.',
        icon: Shield,
        className: 'md:col-span-1',
    },
    {
        title: 'Instant Organization',
        description:
            'Automatically tag, sort, and archive newsletters. Keep your main inbox clean for personal and work emails.',
        icon: Zap,
        className: 'md:col-span-2',
    },
];

export function Features() {
    return (
        <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900/50">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl">
                        Everything you need to tame your inbox
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-300">
                        Newsy gives you the power to take back control of your email and
                        enjoy your newsletters again.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-900 ${feature.className}`}
                        >
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <h3 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                {feature.description}
                            </p>

                            {/* Hover Effect Gradient */}
                            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 to-transparent opacity-0 transition-opacity group-hover:opacity-100 dark:from-blue-900/10" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
