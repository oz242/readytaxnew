"use client";
import { motion } from 'framer-motion'
import { 
  Users, 
  Target, 
  Award, 
  CheckCircle,
  Building2,
  Scale,
  Lightbulb,
  Heart
} from 'lucide-react'
import { stats } from '@/data/content'
import CTASection from '@/components/CTASection'

const values = [
  {
    icon: CheckCircle,
    title: 'Integrity',
    description: 'We maintain the highest standards of professional ethics and transparency in all our dealings.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We leverage technology to simplify complex compliance processes and deliver better outcomes.',
  },
  {
    icon: Users,
    title: 'Client Focus',
    description: 'Every decision we make is centered around delivering exceptional value to our clients.',
  },
  {
    icon: Heart,
    title: 'Commitment',
    description: 'We are committed to going the extra mile to ensure our clients achieve their goals.',
  },
]

const team = [
  {
    name: 'CA Rajesh Sharma',
    role: 'Founder & Managing Partner',
    experience: '20+ years in taxation and audit',
  },
  {
    name: 'CA Priya Mehta',
    role: 'Partner - GST & Indirect Tax',
    experience: '15+ years in GST consulting',
  },
  {
    name: 'CS Amit Kumar',
    role: 'Partner - Corporate Law',
    experience: '12+ years in company law',
  },
  {
    name: 'Adv. Sneha Reddy',
    role: 'Legal Head',
    experience: '10+ years in corporate litigation',
  },
]

const milestones = [
  { year: '2009', title: 'Founded', description: 'Started as a small tax consultancy firm' },
  { year: '2013', title: 'Growth', description: 'Expanded to 50+ team members' },
  { year: '2017', title: 'Digital', description: 'Launched online service platform' },
  { year: '2020', title: '10,000+', description: 'Served over 10,000 clients' },
  { year: '2024', title: 'Pan India', description: 'Services across all states' },
]

export default function About() {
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
              About Us
            </span>
            <h1 className="mb-4 text-4xl font-bold text-foreground sm:text-5xl">
              Your Trusted Partner in Tax & Compliance
            </h1>
            <p className="text-lg text-muted-foreground">
              For over 15 years, ReadyTaxFile has been helping businesses navigate 
              complex tax and regulatory requirements with expertise and care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6 rounded-2xl border border-border bg-card/50 p-6 sm:grid-cols-4 sm:p-8"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-primary sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  ReadyTaxFile was founded in 2009 with a simple mission: to make tax 
                  compliance accessible and hassle-free for every business owner in India.
                </p>
                <p>
                  What started as a small consultancy has grown into a comprehensive 
                  platform serving over 10,000 clients across India. Our journey has been 
                  marked by a relentless focus on client satisfaction and continuous innovation.
                </p>
                <p>
                  Today, we combine the expertise of qualified Chartered Accountants, 
                  Company Secretaries, and Lawyers with modern technology to deliver 
                  seamless services that save time and reduce complexity for our clients.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-6 text-center">
                <Building2 className="mb-3 h-10 w-10 text-primary" />
                <p className="text-2xl font-bold text-foreground">15+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-6 text-center">
                <Users className="mb-3 h-10 w-10 text-primary" />
                <p className="text-2xl font-bold text-foreground">50+</p>
                <p className="text-sm text-muted-foreground">Team Members</p>
              </div>
              <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-6 text-center">
                <Target className="mb-3 h-10 w-10 text-primary" />
                <p className="text-2xl font-bold text-foreground">28+</p>
                <p className="text-sm text-muted-foreground">States Served</p>
              </div>
              <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-6 text-center">
                <Award className="mb-3 h-10 w-10 text-primary" />
                <p className="text-2xl font-bold text-foreground">99%</p>
                <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-muted/30 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-border bg-card p-8"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-foreground">Our Mission</h3>
              <p className="text-muted-foreground">
                To empower businesses and individuals with accessible, affordable, and 
                reliable tax and compliance services, enabling them to focus on what they 
                do best while we handle the complexities of regulatory requirements.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-border bg-card p-8"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Scale className="h-6 w-6" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-foreground">Our Vision</h3>
              <p className="text-muted-foreground">
                To become India&apos;s most trusted and accessible platform for business 
                compliance, where every entrepreneur can navigate regulatory requirements 
                with confidence and ease.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Our Values
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-border bg-card p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-muted/30 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Our Journey
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Key milestones in our growth story
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-border lg:block" />
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative flex flex-col lg:flex-row ${
                    index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'
                  }`}
                >
                  <div className="hidden lg:absolute lg:left-1/2 lg:block lg:-translate-x-1/2">
                    <div className="flex h-4 w-4 items-center justify-center rounded-full border-4 border-background bg-primary" />
                  </div>
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <div className="rounded-xl border border-border bg-card p-6">
                      <span className="text-2xl font-bold text-primary">{milestone.year}</span>
                      <h3 className="mt-2 text-lg font-semibold text-foreground">{milestone.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Our Leadership Team
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Meet the experts who make ReadyTaxFile a trusted partner for thousands of businesses
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-border bg-card p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="text-2xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="mb-1 text-lg font-semibold text-foreground">{member.name}</h3>
                <p className="mb-2 text-sm font-medium text-primary">{member.role}</p>
                <p className="text-xs text-muted-foreground">{member.experience}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  )
}

