"use client";
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface CTASectionProps {
  title?: string
  description?: string
  primaryText?: string
  primaryLink?: string
  secondaryText?: string
  secondaryLink?: string
  variant?: 'default' | 'centered'
}

export default function CTASection({
  title = 'Ready to Get Started?',
  description = 'Join thousands of businesses who trust ReadyTaxFile for their tax and compliance needs. Book a free consultation today!',
  primaryText = 'Book Free Consultation',
  primaryLink = '/contact',
  secondaryText = 'View All Services',
  secondaryLink = '/services',
  variant = 'default',
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-primary py-16 sm:py-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/20" />
        <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white/20" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className={variant === 'centered' ? 'text-center' : 'flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left'}
        >
          <div className={variant === 'centered' ? 'mx-auto max-w-2xl' : 'max-w-2xl'}>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
              {title}
            </h2>
            <p className="text-lg text-primary-foreground/80">
              {description}
            </p>
          </div>
          <div className={`flex flex-col gap-3 sm:flex-row ${variant === 'centered' ? 'mt-8 justify-center' : ''}`}>
            <Link
              href={primaryLink}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-white/90"
            >
              {primaryText}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={secondaryLink}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-white/10"
            >
              {secondaryText}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

