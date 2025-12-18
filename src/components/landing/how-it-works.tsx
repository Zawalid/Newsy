'use client';

import { motion } from 'framer-motion';

const steps = [
    {
        number: '01',
        title: 'Connect Gmail',
        description:
            'Securely sign in with your Google account. We only ask for the permissions needed to find your newsletters.',
    },
    {
        number: '02',
        title: 'We Scan & Organize',
        description:
            'Our smart engine sifts through your inbox, identifying newsletters and organizing them into a beautiful catalog.',
    },
    {
        number: '03',
        title: 'Enjoy Reading',
        description:
            'Read your favorite content in a distraction-free environment, away from the stress of your daily inbox.',
    },
];

export function HowItWorks() {
    return (
        <section className="py-20 bg-white dark:bg-black">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl">
                        How Newsy works
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        Three simple steps to a cleaner inbox.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative flex flex-col items-center text-center"
                        >
                            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-bold text-white shadow-lg shadow-blue-600/20">
                                {step.number}
                            </div>
                            <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
                                {step.title}
                            </h3>
                            <p className="max-w-xs text-gray-600 dark:text-gray-300">
                                {step.description}
                            </p>

                            {/* Connector Line (Desktop only) */}
                            {index < steps.length - 1 && (
                                <div className="absolute top-8 left-1/2 hidden w-full -translate-y-1/2 translate-x-1/2 md:block">
                                    <div className="h-0.5 w-full bg-gray-200 dark:bg-gray-800"></div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
