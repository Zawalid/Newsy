'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const plans = [
    {
        name: 'Free',
        price: '$0',
        description: 'Perfect for getting started',
        features: [
            'Unlimited Newsletter Scanning',
            'Basic Categorization',
            'Reader Mode',
            '7-Day Archive',
        ],
        cta: 'Get Started',
        popular: false,
    },
    {
        name: 'Pro',
        price: '$5',
        period: '/month',
        description: 'For the power reader',
        features: [
            'Everything in Free',
            'Unlimited Archive',
            'Smart Tags & Filters',
            'Integrations (Notion, Pocket)',
            'Priority Support',
        ],
        cta: 'Upgrade to Pro',
        popular: true,
    },
];

export function Pricing() {
    return (
        <section id="pricing" className="py-20 bg-gray-50 dark:bg-gray-900/50">
            <div className="container mx-auto px-4">
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl">
                        Simple, transparent pricing
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        Choose the plan that fits your reading habits.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 max-w-4xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative flex flex-col rounded-2xl border bg-white p-8 shadow-sm dark:bg-gray-900 ${plan.popular
                                    ? 'border-blue-600 ring-2 ring-blue-600 ring-opacity-50'
                                    : 'border-gray-200 dark:border-gray-800'
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-sm font-medium text-white">
                                    Most Popular
                                </div>
                            )}
                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                    {plan.name}
                                </h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-300">
                                    {plan.description}
                                </p>
                                <div className="mt-6 flex items-baseline">
                                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                                        {plan.price}
                                    </span>
                                    {plan.period && (
                                        <span className="ml-1 text-gray-600 dark:text-gray-400">
                                            {plan.period}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <ul className="mb-8 flex-1 space-y-4">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-center text-gray-600 dark:text-gray-300">
                                        <Check className="mr-3 h-5 w-5 text-blue-600" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Button
                                variant={plan.popular ? 'default' : 'outline'}
                                className={`w-full rounded-full py-6 text-base ${plan.popular ? 'bg-blue-600 hover:bg-blue-700' : ''
                                    }`}
                            >
                                {plan.cta}
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
