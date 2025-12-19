import { Card } from "@/components/ui/card"

const services = [
  {
    title: "Content Strategy & Creation",
    description: "Content designed to attract attention and convert audiences.",
    icon: "📝",
  },
  {
    title: "Personal Branding",
    description: "Positioning creators clearly using storytelling and consistency.",
    icon: "✨",
  },
  {
    title: "Sales & Marketing Support",
    description: "Applying sales psychology and marketing structure to content.",
    icon: "📈",
  },
  {
    title: "Mentorship & Guidance",
    description: "Supporting aspiring creators with clarity and direction.",
    icon: "🎯",
  },
]

export function ServicesSection() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#273142]">
      <div className="container max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-3 sm:mb-4">
          What I <span className="text-[#00E9FF]">Offer</span>
        </h2>

        <p className="text-center text-gray-300 text-base sm:text-lg mb-12 sm:mb-16 max-w-2xl mx-auto px-4">
          Strategic services designed to help you grow through intentional content and proven marketing principles.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-[#1e2635] border-[#00E9FF]/20 p-6 sm:p-8 hover:border-[#00E9FF]/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,233,255,0.2)] group"
            >
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-white">{service.title}</h3>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
