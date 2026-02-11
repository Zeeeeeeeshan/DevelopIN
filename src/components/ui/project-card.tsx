"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

interface ProjectCardProps {
    title: string;
    category: string;
    image?: string;
    href: string;
}

export default function ProjectCard({ title, category, image, href }: ProjectCardProps) {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <Link href={href} className="block w-full">
            <motion.div
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                className="group relative aspect-video w-full rounded-2xl bg-neutral-900 overflow-hidden"
            >
                <div
                    style={{ transform: "translateZ(75px)" }}
                    className="absolute inset-0 size-full"
                >
                    {image ? (
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                    ) : (
                        <div className="size-full bg-neutral-800 group-hover:bg-neutral-700 transition-colors" />
                    )}
                </div>

                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-colors duration-500" />

                <div
                    style={{ transform: "translateZ(50px)" }}
                    className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                >
                    <div className="flex items-end justify-between">
                        <div>
                            <p className="text-sm font-medium text-neutral-400 mb-2 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{category}</p>
                            <h3 className="text-3xl font-bold text-white mb-1">{title}</h3>
                        </div>
                        <div className="bg-white text-black p-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-200">
                            <ArrowUpRight size={24} />
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
