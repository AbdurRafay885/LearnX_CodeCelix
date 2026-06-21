// Shared dummy data — used across LearnX pages
// Do NOT create separate data structures in individual components

export const contactInfo = [
  {
    id: 1,
    icon: "📧",
    iconBg: "bg-blue-50",
    title: "Email Us",
    detail: "support@learnx.com",
    subDetail: "For general inquiries and support",
    href: "mailto:support@learnx.com",
  },
  {
    id: 2,
    icon: "📞",
    iconBg: "bg-purple-50",
    title: "Call Us",
    detail: "+92 300 123 4567",
    subDetail: "Mon–Fri, 9AM to 6PM PKT",
    href: "tel:+923001234567",
  },
  {
    id: 3,
    icon: "📍",
    iconBg: "bg-green-50",
    title: "Visit Us",
    detail: "F-7 Markaz, Islamabad",
    subDetail: "Pakistan – 44000",
    href: null,
  },
];

export const faqs = [
  {
    question: "How do I enroll in a course?",
    answer:
      "Browse our course catalog, click on any course that interests you, and hit the 'Enroll Now' button. If you're not logged in, you'll be prompted to sign in or create a free account first.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "Yes! LearnX offers a 7-day free trial on all Pro plan subscriptions. You can also access a selection of free courses without any subscription required.",
  },
  {
    question: "Can I get a certificate after completing a course?",
    answer:
      "Absolutely. Once you complete all modules and pass the final assessment, you'll receive a verified LearnX certificate you can share on LinkedIn or add to your resume.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "We accept all major credit and debit cards (Visa, MasterCard, Amex), JazzCash, Easypaisa, and bank transfers for institutional enrollments.",
  },
  {
    question: "Can I access courses on mobile?",
    answer:
      "Yes! LearnX is fully responsive and works on any device. You can also download our iOS and Android apps for offline access to your enrolled courses.",
  },
  {
    question: "How do I reset my password?",
    answer:
      "Go to the Login page and click 'Forgot Password'. Enter your registered email and we'll send you a reset link. The link is valid for 30 minutes.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "We offer a 30-day money-back guarantee. If you're not satisfied with a course, contact our support team within 30 days of purchase and we'll process a full refund.",
  },
  {
    question: "Can I switch between plans?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time from your account settings. Changes take effect immediately and unused time is credited proportionally.",
  },
];

export const contactSubjects = [
  "General Inquiry",
  "Course Support",
  "Billing & Payments",
  "Technical Issue",
  "Partnership Opportunity",
  "Other",
];
