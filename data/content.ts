export interface FAQItem {
  question: string
  answer: string
}

export const generalFAQs: FAQItem[] = [
  {
    question: 'What services does ReadyTaxFile offer?',
    answer: 'ReadyTaxFile provides comprehensive tax and compliance services including GST Registration & Filing, Income Tax Returns, Company & LLP Registration, Trademark Registration, ROC Compliance, Accounting & Bookkeeping, TDS Filing, and Startup India Registration.',
  },
  {
    question: 'How do I get started with ReadyTaxFile?',
    answer: 'Getting started is simple! Click on "Book Consultation" to schedule a free call with our experts. You can also directly choose a service and fill out the online form. Our team will guide you through the entire process.',
  },
  {
    question: 'What are your working hours?',
    answer: 'Our team is available Monday to Saturday, 9:00 AM to 7:00 PM IST. For urgent queries, you can reach us via WhatsApp anytime. We respond to all queries within 2 hours during working hours.',
  },
  {
    question: 'How secure is my data with ReadyTaxFile?',
    answer: 'We take data security very seriously. All your documents and information are encrypted and stored securely. We follow strict confidentiality protocols and never share your data with third parties without consent.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major payment methods including UPI, Net Banking, Credit/Debit Cards, and Bank Transfers. All payments are processed through secure payment gateways.',
  },
  {
    question: 'Do you provide services across India?',
    answer: 'Yes, ReadyTaxFile provides services across all states and union territories of India. Our 100% online process ensures seamless service delivery regardless of your location.',
  },
  {
    question: 'Can I track my application status?',
    answer: 'Absolutely! Once you engage our services, you will receive regular updates via email and WhatsApp. You can also call your dedicated relationship manager for status updates.',
  },
  {
    question: 'What if I need to make changes after filing?',
    answer: 'Amendments and corrections are part of our service. Depending on the type of filing, we can help you with revisions, corrections, or updated filings as per government guidelines.',
  },
  {
    question: 'Do you offer customized packages for businesses?',
    answer: 'Yes, we offer customized annual packages for businesses that combine multiple services at discounted rates. Contact our team for a tailored quote based on your specific requirements.',
  },
  {
    question: 'What happens if there is a delay from the government?',
    answer: 'Government processing times can vary. We keep you informed of expected timelines and proactively follow up on pending applications. Any delays from authorities are communicated promptly.',
  },
]

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  content: string
  rating: number
  avatar?: string
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    role: 'Founder',
    company: 'TechStart Solutions',
    content: 'ReadyTaxFile made our company registration process incredibly smooth. Their team handled everything from name approval to bank account opening. Highly professional service!',
    rating: 5,
  },
  {
    id: '2',
    name: 'Priya Sharma',
    role: 'CEO',
    company: 'GreenLeaf Organics',
    content: 'We have been using ReadyTaxFile for our GST filing and accounting for over 2 years now. Their attention to detail and timely reminders have saved us from many potential penalties.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Amit Patel',
    role: 'Director',
    company: 'Patel Traders',
    content: 'The trademark registration service was excellent. They did thorough research and helped us protect our brand across multiple classes. Great value for money!',
    rating: 5,
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    role: 'Freelance Designer',
    company: 'Self-employed',
    content: 'As a freelancer, tax filing was always confusing for me. ReadyTaxFile simplified everything and helped me save significantly through proper deductions. Highly recommend!',
    rating: 5,
  },
  {
    id: '5',
    name: 'Vikram Singh',
    role: 'Managing Partner',
    company: 'Singh & Associates LLP',
    content: 'Professional and responsive team. They set up our LLP with customized partnership agreement and continue to handle our annual compliance flawlessly.',
    rating: 5,
  },
  {
    id: '6',
    name: 'Neha Gupta',
    role: 'Startup Founder',
    company: 'InnovateTech',
    content: 'Got our Startup India recognition within 2 weeks! The team understood our business model well and prepared an excellent pitch for the application. Thank you ReadyTaxFile!',
    rating: 5,
  },
]

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  author: string
  date: string
  readTime: string
  image: string
  featured?: boolean
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'gst-changes-2024-complete-guide',
    title: 'GST Changes in 2024: Complete Guide for Businesses',
    excerpt: 'Stay updated with the latest GST amendments, rate changes, and compliance requirements introduced in 2024 that affect your business.',
    content: 'Full article content here...',
    category: 'GST',
    author: 'CA Rahul Verma',
    date: '2024-03-15',
    readTime: '8 min read',
    image: '/placeholder.jpg',
    featured: true,
  },
  {
    id: '2',
    slug: 'income-tax-saving-tips-salaried',
    title: '10 Income Tax Saving Tips for Salaried Employees',
    excerpt: 'Maximize your tax savings with these expert-recommended strategies for salaried individuals under the new tax regime.',
    content: 'Full article content here...',
    category: 'Income Tax',
    author: 'CA Priya Mehta',
    date: '2024-03-10',
    readTime: '6 min read',
    image: '/placeholder.jpg',
  },
  {
    id: '3',
    slug: 'private-limited-vs-llp-which-is-better',
    title: 'Private Limited vs LLP: Which Structure is Right for You?',
    excerpt: 'A comprehensive comparison of Private Limited Company and LLP to help entrepreneurs choose the right business structure.',
    content: 'Full article content here...',
    category: 'Business Registration',
    author: 'CA Amit Shah',
    date: '2024-03-05',
    readTime: '10 min read',
    image: '/placeholder.jpg',
  },
  {
    id: '4',
    slug: 'trademark-registration-process-india',
    title: 'Complete Guide to Trademark Registration in India',
    excerpt: 'Learn the step-by-step process of trademark registration, timeline, costs, and common mistakes to avoid.',
    content: 'Full article content here...',
    category: 'Trademark',
    author: 'Adv. Sneha Patel',
    date: '2024-02-28',
    readTime: '7 min read',
    image: '/placeholder.jpg',
  },
  {
    id: '5',
    slug: 'startup-india-benefits-eligibility',
    title: 'Startup India: Benefits, Eligibility & Registration Process',
    excerpt: 'Everything you need to know about the Startup India scheme, its benefits, and how to get DPIIT recognition.',
    content: 'Full article content here...',
    category: 'Startups',
    author: 'CA Vikram Joshi',
    date: '2024-02-20',
    readTime: '9 min read',
    image: '/placeholder.jpg',
    featured: true,
  },
  {
    id: '6',
    slug: 'roc-compliance-checklist-companies',
    title: 'Annual ROC Compliance Checklist for Companies',
    excerpt: 'Never miss a compliance deadline with this comprehensive checklist of ROC filings required for private limited companies.',
    content: 'Full article content here...',
    category: 'Compliance',
    author: 'CS Anita Sharma',
    date: '2024-02-15',
    readTime: '5 min read',
    image: '/placeholder.jpg',
  },
]

export const stats = [
  { value: '1,000+', label: 'Happy Clients' },
  { value: '5,000+', label: 'Filings Completed' },
  { value: '5+', label: 'Years Experience' },
  { value: '99%', label: 'Client Satisfaction' },
]

export const whyChooseUs = [
  {
    title: 'Experienced Professionals',
    description: 'Our team of qualified CAs, CSs, and lawyers brings decades of combined expertise to every engagement.',
  },
  {
    title: 'Fast Service',
    description: 'Quick turnaround times with most registrations completed within promised timelines.',
  },
  {
    title: 'Affordable Pricing',
    description: 'Transparent pricing with no hidden charges. Get professional services at competitive rates.',
  },
  {
    title: 'Dedicated Support',
    description: 'Personal relationship manager for all your queries with multi-channel support availability.',
  },
  {
    title: '100% Online Process',
    description: 'Complete your filings from anywhere. No need to visit offices or stand in queues.',
  },
]

export const processSteps = [
  {
    step: 1,
    title: 'Submit Details',
    description: 'Fill our simple online form with your basic information and requirements.',
  },
  {
    step: 2,
    title: 'Upload Documents',
    description: 'Securely upload required documents through our encrypted portal.',
  },
  {
    step: 3,
    title: 'Expert Processing',
    description: 'Our qualified professionals review and process your application.',
  },
  {
    step: 4,
    title: 'Work Completion',
    description: 'Receive your certificates and documents with complete support.',
  },
]
