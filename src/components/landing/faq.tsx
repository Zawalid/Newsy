'use client';

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
    {
        question: 'Is Newsy safe to use?',
        answer:
            'Absolutely. Newsy uses the official Gmail API and only accesses the data necessary to identify newsletters. We do not store your personal emails or sell your data.',
    },
    {
        question: 'How does Newsy identify newsletters?',
        answer:
            'We use a combination of sender reputation, header analysis (like List-Unsubscribe headers), and smart content filtering to accurately identify newsletters.',
    },
    {
        question: 'Can I use Newsy with Outlook or other providers?',
        answer:
            'Currently, Newsy only supports Gmail. We are working on adding support for Outlook and other IMAP providers in the future.',
    },
    {
        question: 'Does Newsy delete my emails?',
        answer:
            'No. Newsy simply organizes them. You can choose to archive them from your main inbox if you wish, but we never delete anything without your explicit action.',
    },
];

export function FAQ() {
    return (
        <section className="py-20">
            <div className="container mx-auto max-w-3xl px-4">
                <div className="mb-12 text-center">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl">
                        Frequently asked questions
                    </h2>
                </div>

                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger className="text-left text-lg font-medium">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-gray-600 dark:text-gray-300">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
