import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { emailjsConfig, personalInfo, socialLinks } from '../data/portfolioData'

export default function Contact() {
  const sectionRef = useRef(null)
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '30%'])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return

    setStatus('sending')
    const form = formRef.current
    const firstName = form.firstName?.value?.trim() || ''
    const lastName = form.lastName?.value?.trim() || ''
    const email = form.email?.value?.trim() || ''
    const message = form.message?.value?.trim() || ''

    if (!firstName || !email || !message) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
      return
    }

    const { serviceId, templateId, publicKey } = emailjsConfig
    const isConfigured = Boolean(
      serviceId &&
      templateId &&
      publicKey &&
      serviceId !== 'YOUR_EMAILJS_SERVICE_ID' &&
      templateId !== 'YOUR_EMAILJS_TEMPLATE_ID' &&
      publicKey !== 'YOUR_EMAILJS_PUBLIC_KEY',
    )

    if (!isConfigured) {
      window.open(
        `mailto:${personalInfo.emails.primary}?subject=Portfolio Contact from ${firstName} ${lastName}&body=${encodeURIComponent(
          `From: ${firstName} ${lastName}\nEmail: ${email}\n\n${message}`,
        )}`,
        '_blank',
      )
      setStatus('success')
      form.reset()
      setTimeout(() => setStatus('idle'), 3000)
    } else {
      try {
        const emailjs = await import('@emailjs/browser')
        await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
        setStatus('success')
        form.reset()
      } catch (err) {
        console.error('EmailJS submission failed:', err)
        setStatus('error')
      } finally {
        setTimeout(() => setStatus('idle'), 4000)
      }
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="bg-[#0a0a0a] w-full min-h-screen relative overflow-hidden flex items-end pt-32 border-t border-gray-900"
    >
      {/* Background Parallax Typography */}
      <motion.div
        style={{ y }}
        className="absolute top-10 left-0 w-full pointer-events-none z-0 overflow-hidden flex justify-center"
      >
        <div
          className="text-[25vw] leading-[0.75] font-black uppercase tracking-tighter select-none scale-y-[1.6] origin-top text-white/5"
          style={{ fontFamily: "'Impact', 'Arial Black', sans-serif" }}
        >
          Contact
        </div>
      </motion.div>

      {/* Foreground Red Card */}
      <div
        data-aos="fade-up"
        className="relative z-10 w-full md:w-[85%] lg:w-[75%] p-8 md:p-16 ml-auto bg-[#ff2a2a] rounded-tl-3xl shadow-2xl"
      >
        {/* Header Row */}
        <div className="flex items-center justify-between gap-4 mb-10 pb-6 border-b border-black/10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-black/70">
            Reach Me
          </span>
          <a
            href={socialLinks?.instagram || 'https://instagram.com'}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 rounded-full bg-black/20 hover:bg-black/30 border border-black/10 text-white text-xs font-semibold backdrop-blur transition-all"
          >
            DM on Instagram
          </a>
        </div>

        {/* Contact Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex flex-col gap-10"
        >
          {/* Two-Column Form Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Left Inputs */}
            <div className="flex flex-col space-y-8">
              <div>
                <input
                  type="text"
                  id="firstName"
                  name="first_name"
                  required
                  placeholder="First Name *"
                  className="w-full bg-transparent border-b border-white/40 pb-3 text-lg placeholder-white/80 text-white focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <div>
                <input
                  type="text"
                  id="lastName"
                  name="last_name"
                  placeholder="Last Name"
                  className="w-full bg-transparent border-b border-white/40 pb-3 text-lg placeholder-white/80 text-white focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <div>
                <input
                  type="email"
                  id="email"
                  name="user_email"
                  required
                  placeholder="Email Address *"
                  className="w-full bg-transparent border-b border-white/40 pb-3 text-lg placeholder-white/80 text-white focus:outline-none focus:border-white transition-colors"
                />
              </div>
            </div>

            {/* Right Textarea */}
            <div className="flex flex-col">
              <textarea
                id="message"
                name="message"
                required
                rows="5"
                placeholder="Your Message *"
                className="w-full h-full bg-transparent border-b border-white/40 pb-3 text-lg placeholder-white/80 text-white focus:outline-none focus:border-white transition-colors resize-none min-h-[120px]"
              />
            </div>
          </div>

          {/* Form Bottom Area */}
          <div className="space-y-6 pt-4">
            {/* Permission Checkbox */}
            <label className="flex items-start gap-3 text-xs md:text-sm text-white/90 cursor-pointer select-none">
              <input
                type="checkbox"
                required
                className="w-4 h-4 accent-black rounded mt-0.5 shrink-0"
              />
              <span>
                I consent to having this website store my submitted information so they can respond to my inquiry.
              </span>
            </label>

            {/* Delivery Note */}
            <p className="text-xs text-white/80">
              Your message will be sent directly to my inbox. I typically respond within 24-48 hours.
            </p>

            {/* Urgent Inquiries Mailto Link */}
            <p className="text-xs text-white/80">
              For urgent inquiries, email directly:{' '}
              <a
                href={`mailto:${personalInfo.emails.primary}`}
                className="underline font-bold text-white hover:text-black transition-colors"
              >
                {personalInfo.emails.primary}
              </a>
            </p>

            {/* Submit Button */}
            <div className="pt-2">
              {status === 'sending' ? (
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/20 border border-white/30 text-white/80 font-bold cursor-wait"
                >
                  <svg
                    className="animate-spin w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                  <span>Sending...</span>
                </button>
              ) : status === 'success' ? (
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-emerald-600 text-white font-bold shadow-lg"
                >
                  <span>Sent Successfully ✓</span>
                </button>
              ) : status === 'error' ? (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-red-950 border border-red-500 text-red-200 font-bold"
                >
                  <span>Failed — Try Again</span>
                </button>
              ) : (
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-black text-white font-bold border border-black hover:bg-white hover:text-[#ff2a2a] transition-all cursor-pointer shadow-lg"
                >
                  <span>Send Message</span>
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
