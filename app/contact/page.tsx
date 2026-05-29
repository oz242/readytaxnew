"use client"

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react'
import ContactForm from '@/components/ContactForm'

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    content: '+91 96444 20478',
    link: 'tel:+919644420478',
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'meetgupta700@gmail.com',
    link: 'mailto:meetgupta700@gmail.com',
  },
  {
    icon: MapPin,
    title: 'Office',
    content: '11A/B Jai Ambay Colony, Gopalpura, Jaipur',
    link: null,
  },
  {
    icon: Clock,
    title: 'Working Hours',
    content: 'Mon - Sat: 9:00 AM - 7:00 PM',
    link: null,
  },
]

function ContactContent() {
  const searchParams = useSearchParams()
  const serviceFromUrl = searchParams.get('service') || ''

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-background to-muted/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Contact Us
            </span>
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground">
              Have questions about our services? We&apos;re here to help. Reach out to us 
              and our team will respond within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 text-2xl font-bold text-foreground sm:text-3xl">
                Contact Information
              </h2>
              <p className="mb-8 text-muted-foreground">
                Choose your preferred way to reach us. Our team is available to assist 
                you with any queries about our services.
              </p>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-sm font-semibold text-foreground">
                        {item.title}
                      </h3>
                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-muted-foreground transition-colors hover:text-primary"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-muted-foreground">{item.content}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <div className="mt-8 rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-green-500">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-sm font-semibold text-foreground">
                      Quick Chat on WhatsApp
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Get instant responses for urgent queries
                    </p>
                  </div>
                </div>
                <a
                  href="https://wa.me/919644420478?text=Hi,%20I%20would%20like%20to%20know%20more%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block w-full rounded-lg bg-green-500 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-green-600"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              {/* <ContactForm 
                title="Send us a Message"
                description="Fill out the form below and we'll get back to you within 24 hours."
                initialService={serviceFromUrl}
              /> */}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-2xl border border-border"
          >
            <div className="aspect-video w-full bg-muted/50">
            <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1779.7209602377463!2d75.79593946108315!3d26.857697270112816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db5dbe3f5b395%3A0xf165529d1f5616d!2sRUKMANI%20DEVI%20BENI%20PRASAD%20JAIPURIA%20HOSPITAL%2C%20Jaipur%2C%20Rajasthan%20302018!5e0!3m2!1sen!2sin!4v1779618910063!5m2!1sen!2sin"
  width="600"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Location Map"
/>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default function Contact() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ContactContent />
    </Suspense>
  )
}
