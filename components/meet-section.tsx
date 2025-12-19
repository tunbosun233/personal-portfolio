export function MeetSection() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#1e2635]">
      <div className="container max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-4 sm:space-y-6 order-2 md:order-1">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">
              Meet <span className="text-[#00E9FF]">Abdul Qoyyum</span>
            </h2>

            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-gray-300 leading-relaxed">
              <p>
                I'm a Content Creator and Digital Marketer with over 3 years of experience in sales and marketing,
                focused on helping individuals and brands grow through intentional content.
              </p>

              <p>
                I combine content creation with proven sales and marketing principles to drive visibility, audience
                trust, and conversions not just engagement.
              </p>

              <p>
                My work centers on clarity, consistency, and impact. Every strategy I apply is designed to help creators
                and businesses position themselves better, communicate clearly, and achieve measurable growth.
              </p>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="flex justify-center order-1 md:order-2">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden bg-gradient-to-br from-[#00E9FF]/20 to-[#008C99]/20 border-4 border-[#00E9FF]/30">
              <img
                src="/qoyyum.png"
                alt="Abdul Qoyyum"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
