"use client";
import { motion } from 'framer-motion'
import { services, type Service } from '@/data/services'
import ServiceCard from '@/components/ServiceCard'
import CTASection from '@/components/CTASection'

export default function Services() {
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
              Our Services
            </span>
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">
              Tax & Compliance Services
            </h1>
            <p className="text-lg text-muted-foreground">
              From GST registration to company incorporation, we provide comprehensive 
              solutions for all your business regulatory needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service: Service, index: number) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection 
        title="Not Sure Which Service You Need?"
        description="Our experts can help you identify the right services for your business. Book a free consultation today!"
        primaryText="Book Free Consultation"
        primaryLink="/contact"
      />
    </>
  )
}

