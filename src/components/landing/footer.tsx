import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white py-12 dark:border-gray-800 dark:bg-gray-950">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            {/* Logo Placeholder */}
                            <div className="h-8 w-8 rounded-lg bg-blue-600"></div>
                            <span className="text-xl font-bold text-gray-900 dark:text-white">Newsy</span>
                        </div>
                        <p className="max-w-xs text-gray-600 dark:text-gray-400">
                            Reclaim your inbox and enjoy reading again. The best way to manage
                            your newsletters.
                        </p>
                    </div>

                    <div>
                        <h4 className="mb-4 font-semibold text-gray-900 dark:text-white">Product</h4>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li><Link href="#features" className="hover:text-blue-600">Features</Link></li>
                            <li><Link href="#pricing" className="hover:text-blue-600">Pricing</Link></li>
                            <li><Link href="/changelog" className="hover:text-blue-600">Changelog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="mb-4 font-semibold text-gray-900 dark:text-white">Legal</h4>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li><Link href="/privacy" className="hover:text-blue-600">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-blue-600">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-gray-200 pt-8 text-center text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
                    © {new Date().getFullYear()} Newsy. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
