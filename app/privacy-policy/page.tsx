"use client";
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function PrivacyPolicy() {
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
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground">
              Last updated: March 15, 2024
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="prose prose-slate max-w-none dark:prose-invert"
          >
            <div className="space-y-8">
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">1. Introduction</h2>
                <p className="text-muted-foreground">
                  ReadyTaxFile (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your 
                  information when you use our website and services.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">2. Information We Collect</h2>
                <p className="mb-4 text-muted-foreground">We collect information that you provide directly to us, including:</p>
                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                  <li>Personal identification information (name, email address, phone number)</li>
                  <li>Business information (company name, GSTIN, PAN, etc.)</li>
                  <li>Financial documents required for our services</li>
                  <li>Communication records between you and our team</li>
                  <li>Payment information for service fees</li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">3. How We Use Your Information</h2>
                <p className="mb-4 text-muted-foreground">We use the information we collect to:</p>
                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Process your tax filings and compliance requirements</li>
                  <li>Communicate with you about our services</li>
                  <li>Send you updates and marketing communications (with your consent)</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">4. Data Security</h2>
                <p className="text-muted-foreground">
                  We implement appropriate technical and organizational measures to protect your 
                  personal information against unauthorized access, alteration, disclosure, or 
                  destruction. This includes encryption, secure servers, and regular security audits.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">5. Data Sharing</h2>
                <p className="mb-4 text-muted-foreground">
                  We do not sell your personal information. We may share your information only with:
                </p>
                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                  <li>Government authorities as required for compliance filings</li>
                  <li>Service providers who assist in our operations</li>
                  <li>Professional advisors (lawyers, accountants) when necessary</li>
                  <li>Other parties with your explicit consent</li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">6. Data Retention</h2>
                <p className="text-muted-foreground">
                  We retain your personal information for as long as necessary to fulfill the 
                  purposes outlined in this policy, unless a longer retention period is required 
                  by law. For tax-related documents, we follow the statutory retention requirements.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">7. Your Rights</h2>
                <p className="mb-4 text-muted-foreground">You have the right to:</p>
                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your information (subject to legal requirements)</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Lodge a complaint with relevant data protection authorities</li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">8. Cookies</h2>
                <p className="text-muted-foreground">
                  We use cookies and similar tracking technologies to enhance your experience 
                  on our website. You can control cookie preferences through your browser settings.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">9. Contact Us</h2>
                <p className="text-muted-foreground">
                  If you have any questions about this Privacy Policy or our data practices, 
                  please contact us at:
                </p>
                <div className="mt-4 text-muted-foreground">
                  <p>Email: privacy@readytaxfile.com</p>
                  <p>Phone: +91 9644420478</p>
                  <p>Address: 123 Business Hub, Connaught Place, New Delhi - 110001</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-8 text-center">
            <Link
              href="/contact"
              className="text-sm font-medium text-primary hover:underline"
            >
              Contact us with any questions →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

