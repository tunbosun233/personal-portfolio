export function VideoTestimonial() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#273142]">
      <div className="container max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
          What Clients & <span className="text-[#00E9FF]">Students Say</span>
        </h2>

        <p className="text-gray-300 text-base sm:text-lg mb-8 sm:mb-12 px-4">
          Real feedback from people I've worked with through content creation and mentorship.
        </p>

        <div className="aspect-video rounded-lg sm:rounded-2xl overflow-hidden shadow-2xl border-2 border-[#00E9FF]/20">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/gBwMfnSw3UQ?si=p7aDgbrYvr3BBG27"
            title="Client Testimonial"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </div>
    </section>
  )
}
