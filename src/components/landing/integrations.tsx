'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const integrations = [
    { name: 'Gmail', logo: '/icons/gmail.svg', status: 'Active' }, // Assuming we might have these or need placeholders
    { name: 'Pocket', logo: '/icons/pocket.svg', status: 'Coming Soon' },
    { name: 'Notion', logo: '/icons/notion.svg', status: 'Coming Soon' },
    { name: 'Obsidian', logo: '/icons/obsidian.svg', status: 'Coming Soon' },
];

export function Integrations() {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center justify-between gap-12 md:flex-row">
                    <div className="md:w-1/2">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="mb-6 text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl"
                        >
                            Connect with your favorite tools
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="mb-8 text-lg text-gray-600 dark:text-gray-300"
                        >
                            Newsy fits perfectly into your knowledge management workflow. Save
                            articles to read later, export highlights to your second brain, or
                            sync with your existing reading lists.
                        </motion.p>

                        <div className="flex flex-wrap gap-4">
                            {['Readwise', 'Instapaper', 'Evernote'].map((tool) => (
                                <span key={tool} className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
                                    {tool}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6 md:w-1/2 md:grid-cols-2">
                        {integrations.map((integration, index) => (
                            <motion.div
                                key={integration.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
                            >
                                {/* Placeholder for Logo if image missing */}
                                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-2xl font-bold text-gray-500 dark:bg-gray-800">
                                    {integration.name[0]}
                                </div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">
                                    {integration.name}
                                </h3>
                                <span className={`mt-2 rounded-full px-2 py-0.5 text-xs font-medium ${integration.status === 'Active'
                                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                        : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                    }`}>
                                    {integration.status}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
