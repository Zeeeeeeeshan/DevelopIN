import Link from "next/link";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full py-12 px-4 border-t border-neutral-900 bg-black">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-neutral-500 text-sm">
                    &copy; {currentYear} DevelopIN. All rights reserved.
                </div>

                <div className="flex gap-6">
                    {/* Placeholder links - replace with actual social links */}
                    <Link href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">
                        Twitter
                    </Link>
                    <Link href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">
                        LinkedIn
                    </Link>
                    <Link href="#" className="text-neutral-500 hover:text-white transition-colors text-sm">
                        Instagram
                    </Link>
                </div>
            </div>
        </footer>
    );
}
