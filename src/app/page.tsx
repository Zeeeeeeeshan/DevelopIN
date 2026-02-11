import Hero from "@/components/ui/hero";
import ProjectCard from "@/components/ui/project-card";
import TextReveal from "@/components/ui/text-reveal";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import MagneticButton from "@/components/ui/magnetic-button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <section className="w-full max-w-7xl mx-auto px-4 py-24 min-h-screen">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <TextReveal text="Selected Work" as="h2" className="text-4xl md:text-6xl font-bold" />
          <Link href="/work" className="hidden md:block">
            <MagneticButton className="px-6 py-3 text-sm">
              View All Projects <ArrowRight size={16} />
            </MagneticButton>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ProjectCard
            title="E-Commerce Rebrand"
            category="Branding & Web Design"
            href="/work"
            image="/work/project1.jpg"
          />
          <ProjectCard
            title="Fintech Dashboard"
            category="Product Design"
            href="/work"
            image="/work/project2.jpg"
          />
        </div>

        <div className="mt-12 md:hidden flex justify-center">
          <Link href="/work">
            <MagneticButton className="px-6 py-3 text-sm">
              View All Projects <ArrowRight size={16} />
            </MagneticButton>
          </Link>
        </div>
      </section>
    </main>
  );
}
