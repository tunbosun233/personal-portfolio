import { Card } from "@/components/ui/card"

const testimonials = [
  {
    name: "Gbenga Emmanuel", // Replace with actual client name
    role: "Graphic Designer", // Replace with actual client role
    text: "Your video content is always vibrant, engaging, and straight to the point. It conveys the message you're trying to pass and causes people to take action.",
    image: "gbenga.png", // Replace with your client's image URL or use placeholder
  },
  {
    name: "Nickey Emmanuel", // Replace with actual client name
    role: "Personal Brand Strategist", // Replace with actual client role
    text: "I am incredibly impressed with your professional growth. Your execution is seamless, and I have full confidence in entrusting you with my video editing projects. You consistently implement every detail with excellence.",
    image: "nick.png", // Replace with your client's image URL or use placeholder
  },
  {
    name: "Abdul Basit", // Replace with actual client name
    role: "Sales and Marketing Expert", // Replace with actual client role
    text: "Your content creation has reached a level of sophistication that exceeds top-tier industry standards, delivering articulate communication and polished editing that far surpasses expectations.",
    image: "bas.png", // Replace with your client's image URL or use placeholder
  },
  {
    name: "Lukman Gbolahan", // Replace with actual client name
    role: "Graphic Designer", // Replace with actual client role
    text: "Your professional consistency across social platforms and bold approach to networking have been truly inspiring. You have mastered video content creation with a clear trajectory that promises significant industry impact.",
    image: "l.png", // Replace with your client's image URL or use placeholder
  },
  {
    name: "Amos", // Replace with actual client name
    role: "Affiliate Marketing Student", // Replace with actual client role
    text: "Abdul’s comprehensive guidance and industry insights have been transformative for my career. Under his tutelage, I evolved from a struggling student to a skilled creator capable of crafting compelling narratives and high-impact visual content that genuinely captivates and engages my target audience.",
    image: "a.png", // Replace with your client's image URL or use placeholder
  },
  {
    name: "Princewill Abba", // Replace with actual client name
    role: "Affiliate Marketing Student", // Replace with actual client role
    text: "Your 'quality over quantity' philosophy has been the fundamental driver of my success in content creation. Under your expert guidance, I have mastered the ability to deliver consistent value, allowing me to build a professional presence that effectively targets and attracts high-level business owners.",
    image: "p.png", // Replace with your client's image URL or use placeholder
  },
  {
    name: "Ayomide ", // Replace with actual client name
    role: "Email Marketer", // Replace with actual client role
    text: "Your professional journey and the strategic insights you share provide immense educational value. Your ability to communicate complex information with such clarity has made your content an essential resource, offering a distinct and valuable perspective for anyone looking to scale in the digital sector.",
    image: "ay.png", // Replace with your client's image URL or use placeholder
  },
  {
    name: "Oluebube Chuckwudum", // Replace with actual client name
    role: "Graphic Designer", // Replace with actual client role
    text: "Your video content is exceptional, demonstrating a genuine passion for the craft. The high-quality editing and engaging presentation of your work consistently captivate viewers and deliver a truly professional aesthetic.",
    image: "e.png", // Replace with your client's image URL or use placeholder
  },
  {
    name: "Yusuf Mac", // Replace with actual client name
    role: "High-Ticket Sales Closer", // Replace with actual client role
    text: "The evolution of your video content is remarkable; your delivery is articulate, high-impact, and consistently delivers value with professional clarity. Your recent promotional projects far exceeded expectations, demonstrating a level of sophistication and effectiveness that rivals top-tier industry experts",
    image: "y.png", // Replace with your client's image URL or use placeholder
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#1e2635]">
      <div className="container max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 sm:mb-16">
          Social <span className="text-[#00E9FF]">Proofs</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-[#273142] border-[#00E9FF]/20 p-5 sm:p-6 hover:border-[#00E9FF]/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,233,255,0.2)]"
            >
              <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                <img
                  src={testimonial.image || "/placeholder.svg?height=56&width=56"}
                  alt={testimonial.name}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-[#00E9FF]/30 flex-shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="font-semibold text-white text-sm sm:text-base break-words">{testimonial.name}</h3>
                  <p className="text-xs sm:text-sm text-[#00E9FF] break-words">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">"{testimonial.text}"</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
