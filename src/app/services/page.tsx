import SectionHeading from "@/components/ui/section-heading";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Services | DevelopIN",
    description: "What we do best.",
};

const services = [
    {
        title: "Web Design & Development",
        description: "We build high-performance websites that look beautiful and convert visitors into customers. From landing pages to complex web applications."
    },
    {
        title: "Brand Identity",
        description: "We craft unique brand identities that resonate with your target audience. Logo design, typography, and visual systems."
    },
    {
        title: "UI/UX Design",
        description: "We design intuitive and engaging user interfaces for web and mobile applications, focusing on user experience and accessibility."
    },
    {
        title: "Digital Strategy",
        description: "We help you define your digital goals and create a roadmap to achieve them. SEO, content strategy, and social media planning."
    }
];

export default function ServicesPage() {
    return (
        <main className="flex min-h-screen flex-col items-center pt-32 px-4 max-w-7xl mx-auto mb-24">
            <SectionHeading title="Our Expertise" subtitle="Services" className="w-full text-center md:text-left" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                {services.map((service, index) => (
                    <div key={index} className="bg-neutral-900 border border-neutral-800 p-8 rounded-xl hover:border-neutral-700 transition-colors">
                        <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                        <p className="text-neutral-400 leading-relaxed">
                            {service.description}
                        </p>
                    </div>
                ))}
            </div>
        </main>
    );
}
