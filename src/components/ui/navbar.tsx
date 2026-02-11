"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Home, User, Briefcase, Mail, Cpu } from "lucide-react";
import { useState } from "react";

const navItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "About", href: "/about", icon: User },
    { name: "Work", href: "/work", icon: Briefcase },
    { name: "Services", href: "/services", icon: Cpu },
    { name: "Contact", href: "/contact", icon: Mail },
];

export default function Navbar() {
    const pathname = usePathname();
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = lastScrollY;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
        setLastScrollY(latest);
    });

    return (
        <AnimatePresence mode="wait">
            <motion.div
                variants={{
                    visible: { y: 0, opacity: 1 },
                    hidden: { y: 100, opacity: 0 }
                }}
                animate={hidden ? "hidden" : "visible"}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4"
            >
                <nav className="flex items-center justify-between gap-1 p-2 rounded-full glass bg-black/40 shadow-2xl backdrop-blur-xl border border-white/10">
                    <div className="pl-4 pr-2 font-bold text-lg tracking-tight text-white hidden sm:block">
                        Develop<span className="text-neutral-500">IN</span>
                    </div>
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "relative flex items-center justify-center p-3 rounded-full transition-colors duration-200 group",
                                    isActive ? "text-white" : "text-neutral-400 hover:text-white"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="active-nav"
                                        className="absolute inset-0 bg-white/10 rounded-full"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10 transition-transform duration-300 group-hover:scale-110">
                                    <Icon size={20} strokeWidth={2} />
                                </span>
                                <span className="sr-only">{item.name}</span>
                                {/* Tooltip on Hover */}
                                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                                    {item.name}
                                </span>
                            </Link>
                        );
                    })}
                </nav>
            </motion.div>
        </AnimatePresence>
    );
}
