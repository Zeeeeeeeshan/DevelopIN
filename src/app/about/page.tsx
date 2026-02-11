import SectionHeading from "@/components/ui/section-heading";
import TextReveal from "@/components/ui/text-reveal";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About | DevelopIN",
    description: "Learn more about our agency and mission.",
};

export default function AboutPage() {
    return (
        <main className="flex min-h-screen flex-col items-center pt-32 px-4 max-w-7xl mx-auto">
            <TextReveal text="Who We Are" className="w-full text-center md:text-left" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full">
                <div className="space-y-6 text-neutral-400 text-lg leading-relaxed">
                    <p>
                        DevelopIN is a forward-thinking digital agency dedicated to crafting exceptional digital experiences.
                        We believe that great design is not just about aesthetics, but about how it works and how it makes you feel.
                    </p>
                    <p>
                        Founded by a team of passionate designers and developers, we bridge the gap between creative vision
                        and technical excellence. Our approach is collaborative, ensuring that every project reflects the
                        unique identity of our clients.
                    </p>
                    <p>
                        We specialize in creating premium websites, applications, and brand identities that stand out in a
                        crowded digital landscape.
                    </p>
                </div>

                <div className="relative aspect-square md:aspect-auto bg-neutral-900 rounded-2xl overflow-hidden">
                    {/* Placeholder for team/office image */}
                    <div className="absolute inset-0 bg-neutral-800/50" />
                    <div className="absolute inset-0 flex items-center justify-center text-neutral-600 font-bold text-2xl">
                        About Image Placeholder
                    </div>
                </div>
            </div>
        </main>
    );
}
