import Link from 'next/link'
import { redirect } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  Check, 
  FileText, 
  ArrowRight,
  Phone
} from 'lucide-react'
import { getServiceBySlug, services, type Service } from '@/data/services'
import FAQAccordion from '@/components/FAQAccordion'
import ContactForm from '@/components/ContactForm'
import ServiceCard from '@/components/ServiceCard'
import { cn } from '@/lib/utils'

import { use } from 'react'

export default function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const service = getServiceBySlug(slug || '')

  if (!service) {
    redirect('/services')
  }

  const Icon = service.icon
  const relatedServices = services
    .filter((s) => s.id !== service.id)
    .slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-background to-muted/30 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/services"
              className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Services
            </Link>
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-7 w-7" />
                </div>
                <h1 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
                  {service.title}
                </h1>
                <p className="mb-6 text-lg text-muted-foreground">
                  {service.description}
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#contact-form"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    <Phone className="h-4 w-4" />
                    Talk to Expert
                  </Link>
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-lg font-semibold text-foreground">
                  Starting at
                </h2>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-primary">
                    ₹{service.pricing[0].price}
                  </span>
                  <span className="text-muted-foreground"> + GST</span>
                </div>
                <ul className="space-y-3">
                  {service.pricing[0].features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-8 text-2xl font-bold text-foreground sm:text-3xl">
              Benefits of {service.title}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Check className="h-4 w-4" />
                  </div>
                  <p className="text-sm text-foreground">{benefit}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Documents Required */}
      <section className="bg-muted/30 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-8 text-2xl font-bold text-foreground sm:text-3xl">
              Documents Required
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.documents.map((doc, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 rounded-xl border border-border bg-card p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <FileText className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{doc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-8 text-2xl font-bold text-foreground sm:text-3xl">
              How It Works
            </h2>
            <div className="relative">
              <div className="absolute left-0 right-0 top-8 hidden h-0.5 bg-border lg:block" />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {service.process.map((step, index) => (
                  <div key={index} className="relative text-center lg:text-left">
                    <div className="relative z-10 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-4 border-background bg-primary text-xl font-bold text-primary-foreground shadow-lg lg:mx-0">
                      {step.step}
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-muted/30 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="mb-8 text-center">
              <h2 className="mb-4 text-2xl font-bold text-foreground sm:text-3xl">
                Choose Your Plan
              </h2>
              <p className="text-muted-foreground">
                Select the package that best fits your needs
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {service.pricing.map((plan, index) => (
                <div
                  key={index}
                  className={cn(
                    'relative rounded-2xl border bg-card p-6',
                    plan.popular
                      ? 'border-primary shadow-lg shadow-primary/10'
                      : 'border-border'
                  )}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-medium text-primary-foreground">
                      Most Popular
                    </span>
                  )}
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {plan.title}
                  </h3>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-foreground">₹{plan.price}</span>
                    <span className="text-sm text-muted-foreground"> + GST</span>
                  </div>
                  <ul className="mb-6 space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <Check className="h-4 w-4 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact-form"
                    className={cn(
                      'block w-full rounded-lg py-3 text-center text-sm font-medium transition-colors',
                      plan.popular
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                        : 'border border-border bg-background text-foreground hover:bg-accent'
                    )}
                  >
                    Get Started
                  </a>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4 text-2xl font-bold text-foreground sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <p className="mb-6 text-muted-foreground">
                Common questions about {service.title.toLowerCase()}. Need more help? 
                Contact our support team.
              </p>
              <Link
                href="/faq"
                className="text-sm font-medium text-primary hover:underline"
              >
                View All FAQs →
              </Link>
            </motion.div>
            <FAQAccordion faqs={service.faqs} />
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="bg-muted/30 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4 text-2xl font-bold text-foreground sm:text-3xl">
                Get Started with {service.title}
              </h2>
              <p className="mb-6 text-muted-foreground">
                Fill out the form and our team will get back to you within 24 hours 
                with a customized solution for your needs.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Check className="h-5 w-5 text-green-500" />
                  Free consultation with experts
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Check className="h-5 w-5 text-green-500" />
                  No hidden charges
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Check className="h-5 w-5 text-green-500" />
                  100% satisfaction guarantee
                </div>
              </div>
            </motion.div>
            <ContactForm variant="compact" />
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-foreground sm:text-3xl">
            Related Services
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((s: Service, index: number) => (
              <ServiceCard key={s.id} service={s} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
