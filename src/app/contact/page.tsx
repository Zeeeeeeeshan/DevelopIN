import ContactForm from "@/components/ui/contact-form";
import SectionHeading from "@/components/ui/section-heading";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact | DevelopIN",
    description: "Get in touch with us for your next project.",
};

export default function ContactPage() {
    return (
        <main className="flex min-h-screen flex-col items-center pt-32 px-4 max-w-7xl mx-auto mb-24">
            <SectionHeading title="Get In Touch" subtitle="Contact" className="w-full text-center md:text-left" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full">
                <div className="space-y-8">
                    <p className="text-xl text-neutral-300 leading-relaxed">
                        Ready to start your next project? We'd love to hear from you.
                        Fill out the form or reach out directly.
                    </p>

                    <div className="space-y-4">
                        <div>
                            <h3 className="text-sm font-bold text-neutral-500 uppercase tracking-wider mb-1">Email</h3>
                            <a href="mailto:shahidmdzeeshan@gmail.com" className="text-xl md:text-2xl font-bold hover:text-neutral-300 transition-colors break-all">
                                shahidmdzeeshan@gmail.com
                            </a>
                        </div>

                        <div>
                            <h3 className="text-sm font-bold text-neutral-500 uppercase tracking-wider mb-1">Phone</h3>
                            <a href="tel:+919065813072" className="text-2xl font-bold hover:text-neutral-300 transition-colors">
                                +91 9065813072
                            </a>
                        </div>

                        <div>
                            <h3 className="text-sm font-bold text-neutral-500 uppercase tracking-wider mb-1">Location</h3>
                            <p className="text-xl font-medium text-white">
                                Kolkata, West Bengal
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-neutral-900/50 p-8 rounded-2xl border border-neutral-800">
                    <ContactForm />
                </div>
            </div>
        </main>
    );
}
