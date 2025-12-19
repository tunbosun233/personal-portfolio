"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#1e2635]">
      <div className="container max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-3 sm:mb-4">
          Let's <span className="text-[#00E9FF]">Connect</span>
        </h2>

        <p className="text-center text-gray-300 text-base sm:text-lg mb-8 sm:mb-12 px-4">
          Ready to grow your brand through strategic content? Get in touch today.
        </p>

        <Card className="bg-[#273142] border-[#00E9FF]/20 p-6 sm:p-8 md:p-12">
          <form action="https://api.web3forms.com/submit" method="POST" className="space-y-5 sm:space-y-6">
            <input type="hidden" name="access_key" value="aacf2f30-03e0-42a5-a4bc-b33900a8a7d8" />

            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-[#1e2635] border border-[#00E9FF]/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#00E9FF] transition-colors"
              />
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-[#1e2635] border border-[#00E9FF]/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#00E9FF] transition-colors"
              />
            </div>

            <div>
              <textarea
                name="message"
                placeholder="Your Message"
                required
                rows={6}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-[#1e2635] border border-[#00E9FF]/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#00E9FF] transition-colors resize-none"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-gradient-to-r from-[#00E9FF] to-[#008C99] hover:shadow-[0_0_30px_rgba(0,233,255,0.4)] transition-all duration-300 text-white font-semibold py-5 sm:py-6 text-base sm:text-lg rounded-lg"
            >
              Send Message
            </Button>
          </form>
        </Card>
      </div>
    </section>
  )
}
