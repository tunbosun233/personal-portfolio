import { HeroSection } from "@/components/hero-section"
import { MeetSection } from "@/components/meet-section"
import { VideoTestimonial } from "@/components/video-testimonial"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ServicesSection } from "@/components/services-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#273142] text-white">
      <HeroSection />
      <MeetSection />
      <VideoTestimonial />
      <TestimonialsSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
