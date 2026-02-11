import ProjectCard from "@/components/ui/project-card";
import TextReveal from "@/components/ui/text-reveal";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Work | DevelopIN",
    description: "View our selected portfolio of digital projects.",
};

const projects = [
    {
        title: "E-Commerce Rebrand",
        category: "Branding & Web Design",
        href: "#",
        image: "/work/project1.jpg" // Placeholder path
    },
    {
        title: "Fintech Dashboard",
        category: "Product Design",
        href: "#",
        image: "/work/project2.jpg"
    },
    {
        title: "Architecture Portfolio",
        category: "Web Development",
        href: "#",
        image: "/work/project3.jpg"
    },
    {
        title: "Health App",
        category: "Mobile Design",
        href: "#",
        image: "/work/project4.jpg"
    }
];

export default function WorkPage() {
    return (
        <main className="flex min-h-screen flex-col items-center pt-32 px-4 max-w-7xl mx-auto mb-24">
            <TextReveal text="Selected Work" as="h1" className="text-4xl md:text-6xl font-bold mb-12 w-full text-center md:text-left" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                {projects.map((project, index) => (
                    <ProjectCard
                        key={index}
                        title={project.title}
                        category={project.category}
                        href={project.href}
                    // Passing undefined for image to use placeholder
                    />
                ))}
            </div>
        </main>
    );
}
