import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { CoursesSection } from "@/components/courses-section";
import { LearningPaths } from "@/components/learning-paths";
import { CategoriesSection } from "@/components/categories-section";
import { InstructorsSection } from "@/components/instructors-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FAQSection } from "@/components/faq-section";
import { Newsletter } from "@/components/newsletter";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <main className="bg-slate-950 text-white">
        <Hero />
        <CoursesSection />
        <LearningPaths />
        <CategoriesSection />
        <InstructorsSection />
        <TestimonialsSection />
        <FAQSection />
        <Newsletter />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
