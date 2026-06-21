import { useState } from "react";
import ContactInfoCard from "../components/ui/ContactInfoCard";
import FAQAccordion from "../components/ui/FAQAccordion";
import { contactInfo, contactSubjects, faqs } from "../data/dummyData";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "",
  message: "",
};

const initialErrors = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "",
  message: "",
};

const ContactPage = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState(initialErrors);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = { ...initialErrors };
    let isValid = true;

    if (!form.firstName.trim()) {
      newErrors.firstName = "First name is required.";
      isValid = false;
    }
    if (!form.lastName.trim()) {
      newErrors.lastName = "Last name is required.";
      isValid = false;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
      isValid = false;
    }
    if (!form.subject) {
      newErrors.subject = "Please select a subject.";
      isValid = false;
    }
    if (form.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on input
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Simulate async submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm(initialForm);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 border rounded-lg text-sm font-inter text-gray-900 bg-gray-50 outline-none transition duration-300 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 ${
      errors[field]
        ? "border-red-400 bg-red-50"
        : form[field]
        ? "border-green-400"
        : "border-gray-200"
    }`;

  return (
    <div className="min-h-screen bg-gray-50 font-inter">

      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-purple-600 py-16 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-purple-500 opacity-20 -translate-y-1/2 translate-x-1/2" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white opacity-5 translate-y-1/2 -translate-x-1/2" aria-hidden="true" />
        <div className="relative z-10 max-w-xl mx-auto">
          <span className="inline-block bg-white/20 border border-white/30 text-white text-xs font-semibold rounded-full px-4 py-1.5 mb-5 tracking-wide">
            ✉ We'd love to hear from you
          </span>
          <h1 className="font-poppins text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Get in Touch with LearnX
          </h1>
          <p className="text-white/85 text-base leading-relaxed">
            Have a question, feedback, or need support? Our team is here to
            help you on your learning journey.
          </p>
        </div>
      </section>

      {/* ── Contact + Form ── */}
      <section className="py-16 px-6 md:px-10 lg:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left – Contact Info */}
          <div>
            <p className="text-sm font-semibold text-purple-600 uppercase tracking-widest mb-2">
              Contact Information
            </p>
            <h2 className="font-poppins text-3xl font-semibold text-gray-900 mb-3">
              Let's Start a Conversation
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Reach out through any channel below, or fill out the form and
              we'll get back to you within 24 hours.
            </p>

            <div className="space-y-4 mb-8">
              {contactInfo.map((item) => (
                <ContactInfoCard
                  key={item.id}
                  icon={item.icon}
                  title={item.title}
                  iconBg={item.iconBg}
                >
                  <p>{item.subDetail}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-blue-600 font-semibold hover:underline"
                    >
                      {item.detail}
                    </a>
                  ) : (
                    <span>{item.detail}</span>
                  )}
                </ContactInfoCard>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500 font-medium">
                Follow us:
              </span>
              {[
                { label: "X (Twitter)", symbol: "𝕏" },
                { label: "LinkedIn", symbol: "in" },
                { label: "Instagram", symbol: "▶" },
                { label: "YouTube", symbol: "▷" },
              ].map((s) => (
                <button
                  key={s.label}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-gray-200 bg-white text-gray-600 flex items-center justify-center text-sm font-semibold hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:-translate-y-1 transition duration-300"
                >
                  {s.symbol}
                </button>
              ))}
            </div>
          </div>

          {/* Right – Contact Form */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md">
            <p className="text-sm font-semibold text-purple-600 uppercase tracking-widest mb-1">
              Send a Message
            </p>
            <h3 className="font-poppins text-xl font-semibold text-gray-900 mb-6">
              We'll reply within 24 hours
            </h3>

            {/* Success Toast */}
            {submitted && (
              <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-3 mb-6" role="alert">
                <span className="text-lg">✅</span>
                Your message was sent successfully! We'll get back to you shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* Name Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="e.g. Saqlain"
                    className={inputClass("firstName")}
                  />
                  {errors.firstName && (
                    <p className="text-xs text-red-500 flex items-center gap-1">
                      ⚠ {errors.firstName}
                    </p>
                  )}
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-gray-700">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="e.g. Sajid"
                    className={inputClass("lastName")}
                  />
                  {errors.lastName && (
                    <p className="text-xs text-red-500 flex items-center gap-1">
                      ⚠ {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1 mb-4">
                <label className="text-sm font-semibold text-gray-700">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputClass("email")}
                />
                {errors.email && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    ⚠ {errors.email}
                  </p>
                )}
              </div>

              {/* Subject */}
              <div className="space-y-1 mb-4">
                <label className="text-sm font-semibold text-gray-700">
                  Subject <span className="text-red-500">*</span>
                </label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className={inputClass("subject")}
                >
                  <option value="">Select a topic...</option>
                  {contactSubjects.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errors.subject && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    ⚠ {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-1 mb-6">
                <label className="text-sm font-semibold text-gray-700">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  maxLength={500}
                  placeholder="Describe your question or concern in detail..."
                  className={`${inputClass("message")} resize-y leading-relaxed`}
                />
                <div className="flex justify-between items-center">
                  {errors.message ? (
                    <p className="text-xs text-red-500 flex items-center gap-1">
                      ⚠ {errors.message}
                    </p>
                  ) : (
                    <span />
                  )}
                  <span className="text-xs text-gray-400 ml-auto">
                    {form.message.length}/500
                  </span>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white rounded-xl px-6 py-3 font-medium transition duration-300 hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:bg-blue-300 disabled:cursor-not-allowed disabled:translate-y-0 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  "Send Message →"
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section className="py-16 px-6 md:px-10 lg:px-20 max-w-7xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-8 md:p-12">
          {/* FAQ Header */}
          <div className="text-center mb-10">
            <p className="text-sm font-semibold text-purple-600 uppercase tracking-widest mb-2">
              FAQ
            </p>
            <h2 className="font-poppins text-3xl font-semibold text-gray-900 mb-3">
              Got Questions? We've Got Answers.
            </h2>
            <p className="text-gray-500 text-base max-w-lg mx-auto leading-relaxed">
              Everything you need to know about LearnX. Can't find what you're
              looking for?{" "}
              <button className="text-blue-600 font-semibold hover:underline">
                Chat with us.
              </button>
            </p>
          </div>

          <FAQAccordion faqs={faqs} />
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
