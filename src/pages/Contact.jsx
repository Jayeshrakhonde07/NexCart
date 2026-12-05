import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Frontend-only form: no message is sent to a server.
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const contactDetails = [
    {
      icon: Mail,
      title: "Email Us",
      value: "support@nextcart.com",
      description: "Send us your questions anytime.",
      href: "mailto:support@nextcart.com",
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+91 98765 43210",
      description: "Talk to our support team.",
      href: "tel:+919876543210",
    },
    {
      icon: MapPin,
      title: "Our Location",
      value: "India",
      description: "Serving customers online.",
      href: null,
    },
    {
      icon: Clock,
      title: "Support Hours",
      value: "Monday – Saturday",
      description: "9:00 AM – 6:00 PM",
      href: null,
    },
  ];

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-blue-300">
            <MessageCircle size={16} />
            We're Here to Help
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Get in Touch with
            <span className="mt-2 block text-blue-400">
              NexCart
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Have a question about a product or need help with your shopping
            experience? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact Information */}
          <aside className="rounded-3xl bg-blue-700 p-7 text-white shadow-xl shadow-indigo-100 sm:p-9">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">
              Contact Information
            </span>

            <h2 className="mt-4 text-3xl font-extrabold">
              Let's start a conversation.
            </h2>

            <p className="mt-4 leading-7 text-blue-100">
              Our team is here to help with your questions, product enquiries,
              and general support.
            </p>

            <div className="mt-9 space-y-6">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                const content = (
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0 pt-0.5">
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="mt-1 break-words text-sm font-medium text-white">
                        {item.value}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-blue-100">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );

                return (
                  <div key={item.title}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="block rounded-xl transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-10 rounded-2xl border border-white/15 bg-white/10 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                  <MessageCircle size={20} />
                </div>

                <div>
                  <p className="font-bold">Need assistance?</p>
                  <p className="mt-1 text-sm text-blue-100">
                    Send us your enquiry using the form.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Contact Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
            <div className="mb-8">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Send Us a Message
              </span>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
                How can we help?
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Fill in the details below and let us know what you need.
              </p>
            </div>

            {submitted && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
              >
                <CheckCircle2 size={21} className="mt-0.5 shrink-0" />
                <p>
                  Your form passed validation, but no message was sent. Connect
                  a backend or email service to deliver enquiries.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  maxLength={254}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is your enquiry about?"
                  required
                  maxLength={150}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  rows={5}
                  required
                  maxLength={2000}
                  className={`${inputClass} resize-y`}
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-blue-200/60 transition hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30"
              >
                Send Message
                <Send size={18} />
              </button>

              <p className="text-center text-xs leading-5 text-slate-400">
                Please provide a valid email address so our team can respond.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:flex-row sm:p-8 sm:text-left">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Looking for something special?
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Explore our products and discover your next favorite item.
            </p>
          </div>

          <Link
            to="/product"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-bold text-white transition hover:bg-blue-700"
          >
            Browse Products
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Contact;