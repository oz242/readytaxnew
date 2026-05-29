"use client";
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function TermsConditions() {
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
              Terms & Conditions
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
          >
            <div className="space-y-8">
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground">
                  By accessing or using ReadyTaxFile&apos;s services, you agree to be bound by 
                  these Terms and Conditions. If you do not agree to these terms, please do 
                  not use our services.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">2. Services Description</h2>
                <p className="mb-4 text-muted-foreground">
                  ReadyTaxFile provides professional tax and compliance services including but 
                  not limited to:
                </p>
                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                  <li>GST Registration and Return Filing</li>
                  <li>Income Tax Return Filing</li>
                  <li>Company and LLP Registration</li>
                  <li>Trademark Registration</li>
                  <li>ROC Compliance</li>
                  <li>Accounting and Bookkeeping</li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">3. Client Responsibilities</h2>
                <p className="mb-4 text-muted-foreground">As a client, you agree to:</p>
                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                  <li>Provide accurate and complete information for all services</li>
                  <li>Submit required documents in a timely manner</li>
                  <li>Respond to our queries within reasonable timeframes</li>
                  <li>Pay service fees as agreed</li>
                  <li>Not use our services for any illegal or fraudulent purposes</li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">4. Fees and Payment</h2>
                <p className="mb-4 text-muted-foreground">
                  Our fee structure is transparent and communicated upfront:
                </p>
                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                  <li>All prices are exclusive of applicable government fees and GST</li>
                  <li>Payment is required before service commencement unless agreed otherwise</li>
                  <li>We accept payments via UPI, Net Banking, Cards, and Bank Transfer</li>
                  <li>Fees for additional services will be quoted separately</li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">5. Refund Policy</h2>
                <p className="mb-4 text-muted-foreground">Our refund policy is as follows:</p>
                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                  <li>Full refund if service not started and government fees not paid</li>
                  <li>Partial refund based on work completed if service has begun</li>
                  <li>No refund for government fees already paid on your behalf</li>
                  <li>Refund requests must be made within 7 days of payment</li>
                  <li>Refunds are processed within 7-10 business days</li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">6. Service Delivery</h2>
                <p className="mb-4 text-muted-foreground">
                  We strive to deliver services within committed timelines. However:
                </p>
                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                  <li>Timelines depend on document submission by clients</li>
                  <li>Government processing times are beyond our control</li>
                  <li>Delays due to incomplete information are client responsibility</li>
                  <li>We will keep you informed of any delays or issues</li>
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">7. Limitation of Liability</h2>
                <p className="text-muted-foreground">
                  ReadyTaxFile shall not be liable for any indirect, incidental, special, 
                  consequential, or punitive damages resulting from your use of our services. 
                  Our liability is limited to the fees paid for the specific service in question.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">8. Confidentiality</h2>
                <p className="text-muted-foreground">
                  We maintain strict confidentiality of all client information and documents. 
                  Information is only shared with government authorities as required for 
                  compliance filings or with your explicit consent.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">9. Intellectual Property</h2>
                <p className="text-muted-foreground">
                  All content on our website, including text, graphics, logos, and software, 
                  is the property of ReadyTaxFile and is protected by intellectual property laws. 
                  You may not reproduce or distribute our content without written permission.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">10. Dispute Resolution</h2>
                <p className="text-muted-foreground">
                  Any disputes arising from these terms or our services shall be resolved through 
                  arbitration in New Delhi, India, in accordance with the Arbitration and 
                  Conciliation Act, 1996. The language of arbitration shall be English.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">11. Modifications</h2>
                <p className="text-muted-foreground">
                  We reserve the right to modify these terms at any time. Changes will be 
                  effective upon posting on our website. Your continued use of our services 
                  after changes constitutes acceptance of the modified terms.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h2 className="mb-4 text-xl font-bold text-foreground">12. Contact Information</h2>
                <p className="text-muted-foreground">
                  For any questions regarding these Terms and Conditions, please contact us at:
                </p>
                <div className="mt-4 text-muted-foreground">
                  <p>Email: legal@readytaxfile.com</p>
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

