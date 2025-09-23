import { getTranslations } from "next-intl/server";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Microservices from "@/components/sections/Microservices";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";

export default async function Home({ params }: { params: Promise<{ locale: string }>; }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'HomePage' });

    return (
        <main className="min-h-screen bg-gray-900">
            <Header />
            <Hero />
            <About />
            <Microservices />
            <Experience />
            <Projects />
            <Skills />
            <Contact />
            <Footer />
        </main>
    );
}
