import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0a0f1c] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-sky-400/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-sky-400" />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-white">Message Sent!</h2>
          <p className="text-gray-400 mb-6">
            Thanks for reaching out. I'll get back to you as soon as possible.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-2 bg-sky-400 text-black font-semibold rounded-lg hover:bg-sky-500 transition-colors"
          >
            Send Another Message
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white pt-20">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-2">Contact</h1>
        <p className="text-gray-400 mb-10">Get in touch — I'd love to hear from you.</p>

        {/* Contact details */}
        <div className="bg-[#111827] rounded-2xl p-8 border border-[#1f2937] mb-8 space-y-4">
          <div className="flex items-center gap-3 text-gray-300">
            <Mail className="w-5 h-5 text-sky-400 shrink-0" />
            <a href="mailto:molatelopholone@gmail.com" className="hover:text-sky-400 transition-colors">
              molatelopholone@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <Phone className="w-5 h-5 text-sky-400 shrink-0" />
            <a href="tel:+27815621169" className="hover:text-sky-400 transition-colors">
              081 562 1169
            </a>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <MapPin className="w-5 h-5 text-sky-400 shrink-0" />
            <span>Johannesburg, South Africa</span>
          </div>
        </div>

        {/* Contact form */}
        <form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={(e) => {
            e.preventDefault()
            const form = e.currentTarget
            const formData = new FormData(form)
            fetch('/contact.html', {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: new URLSearchParams(
                formData as unknown as Record<string, string>,
              ).toString(),
            }).then(() => setSubmitted(true))
          }}
          className="space-y-6"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Don't fill this out: <input name="bot-field" />
            </label>
          </p>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-2 bg-[#111827] border border-[#1f2937] rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-sky-400 focus:border-sky-400 outline-none transition-colors"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-2 bg-[#111827] border border-[#1f2937] rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-sky-400 focus:border-sky-400 outline-none transition-colors"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              className="w-full px-4 py-2 bg-[#111827] border border-[#1f2937] rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-sky-400 focus:border-sky-400 outline-none transition-colors resize-none"
              placeholder="Your message..."
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 bg-sky-400 text-black font-semibold rounded-lg hover:bg-sky-500 transition-colors"
          >
            <Send size={16} />
            Send Message
          </button>
        </form>
      </div>

      <footer className="text-center py-8 bg-[#030712] text-gray-500 text-sm mt-16">
        © 2026 Molatelo Pholoane | Electrical Engineering Portfolio
      </footer>
    </div>
  )
}
