"use client";
import { motion } from 'framer-motion'
import { generalFAQs } from '@/data/content'
import FAQAccordion from '@/components/FAQAccordion'
import CTASection from '@/components/CTASection'

export default function FAQ() {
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
              Help Center
            </span>
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about our services. Can&apos;t find what 
              you&apos;re looking for? Feel free to contact us.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FAQAccordion faqs={generalFAQs} />
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="bg-muted/30 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-border bg-card p-8 text-center sm:p-12"
          >
            <h2 className="mb-4 text-2xl font-bold text-foreground sm:text-3xl">
              Still Have Questions?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
              Our support team is always here to help. Reach out to us via phone, 
              email, or WhatsApp and we&apos;ll get back to you within 24 hours.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="tel:+919876543210"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Call Us: +91 9644420478
              </a>
              <a
                href="mailto:hello@readytaxfile.com"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Email: hello@readytaxfile.com
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <CTASection variant="centered" />
    </>
  )
}

