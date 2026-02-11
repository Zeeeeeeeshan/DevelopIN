"use client";

import { motion } from "framer-motion";
import Experience from "../3d/experience";
import MagneticButton from "./magnetic-button";
import TextReveal from "./text-reveal";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative flex flex-col items-center justify-center min-h-screen w-full overflow-hidden pt-20">
            <Experience />

            <div className="z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto">
                <div className="mb-6 relative mix-blend-difference">
                    <TextReveal
                        text="DevelopIN"
                        as="h1"
                        className="text-7xl md:text-[10rem] font-bold tracking-tighter leading-none text-white"
                        delay={0.2}
                    />
                </div>

                <TextReveal
                    text="Crafting digital experiences that merge art, technology, and emotion."
                    className="text-xl md:text-2xl text-neutral-400 max-w-2xl font-light mb-12 justify-center"
                    delay={0.5}
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "backOut" }}
                >
                    <MagneticButton>
                        View Selected Work <ArrowRight size={18} />
                    </MagneticButton>
                </motion.div>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                <span className="text-xs text-neutral-500 uppercase tracking-widest">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-neutral-500 to-transparent" />
            </div>
        </section>
    );
}
