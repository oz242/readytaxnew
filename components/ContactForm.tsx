"use client"
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ContactFormProps {
  variant?: 'default' | 'compact'
  title?: string
  description?: string
  initialService?: string
}

export default function ContactForm({
  variant = 'default',
  title = 'Get in Touch',
  description = 'Fill out the form below and our team will get back to you within 24 hours.',
  initialService = '',
}: ContactFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: initialService,
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const inputClasses = 'w-full rounded-lg border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors'

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-8 text-center"
      >
        <CheckCircle className="mb-4 h-16 w-16 text-green-500" />
        <h3 className="mb-2 text-xl font-semibold text-foreground">Thank You!</h3>
        <p className="text-muted-foreground">
          We have received your message and will get back to you shortly.
        </p>
      </motion.div>
    )
  }

  return (
    <div className={cn(
      'rounded-2xl border border-border bg-card',
      variant === 'default' ? 'p-8' : 'p-6'
    )}>
      {variant === 'default' && (
        <div className="mb-6">
          <h3 className="mb-2 text-xl font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="John Doe"
              className={inputClasses}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="john@example.com"
              className={inputClasses}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              placeholder="+91 9644420478"
              className={inputClasses}
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>
          <div>
            <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-foreground">
              Service Required
            </label>
            <input
              type="text"
              id="service"
              placeholder="e.g., GST Registration, Income Tax Filing"
              className={inputClasses}
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
            Message
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Tell us about your requirements..."
            className={cn(inputClasses, 'resize-none')}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Send Message
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  )
}

