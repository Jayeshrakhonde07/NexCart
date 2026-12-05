import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ShoppingBag,
  Heart,
  ShieldCheck,
  Truck,
  Headphones,
} from "lucide-react";

import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const footerLinks = {
    "Quick Links": [
      { name: "Home", path: "/" },
      { name: "Products", path: "/product" },
      { name: "About Us", path: "/about" },
      { name: "Contact Us", path: "/contact" },
    ],

    "Customer Support": [
      { name: "My Cart", path: "/cart" },
      { name: "FAQs", path: "/contact" },
      { name: "Order Tracking", path: "/cart" },
      { name: "Shipping & Returns", path: "/contact" },
    ],
  };

  const socialLinks = [
    {
      icon: FaFacebookF,
      href: "https://facebook.com",
      label: "Facebook",
    },
    {
      icon: FaInstagram,
      href: "https://instagram.com",
      label: "Instagram",
    },
    {
      icon: FaTwitter,
      href: "https://twitter.com",
      label: "Twitter",
    },
    {
      icon: FaYoutube,
      href: "https://youtube.com",
      label: "YouTube",
    },
  ];

  const benefits = [
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Delivery to your doorstep",
    },
    {
      icon: ShieldCheck,
      title: "Secure Payments",
      description: "Safe and secure checkout",
    },
    {
      icon: Headphones,
      title: "Customer Support",
      description: "We're here to help",
    },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Connect a newsletter API to save subscriber emails.
    setMessage("Thanks for your interest in NextCart!");
    setEmail("");
  };

  return (
    <footer className="mt-16 bg-slate-950 text-slate-300">
      {/* Benefits Section */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex items-center gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-white/5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Icon size={23} />
              </div>

              <div>
                <h3 className="font-heading text-sm font-bold text-white">
                  {title}
                </h3>

                <p className="mt-1 text-sm text-slate-400">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:px-8 lg:py-16">
        {/* Brand Information */}
        <div>
          <Link
            to="/"
            aria-label="NextCart home"
            className="group inline-flex items-center gap-3"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/20 transition-transform duration-300 group-hover:scale-105">
              <ShoppingBag size={24} strokeWidth={2.3} />
            </span>

            <span className="font-heading text-2xl font-extrabold tracking-tight text-white">
              NextCart<span className="text-blue-400">.</span>
            </span>
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
            Your one-stop destination for quality electronics and everyday
            essentials. Discover great products, great value, and a better
            shopping experience.
          </p>

          {/* Contact Information */}
          <div className="mt-6 space-y-3">
            <a
              href="mailto:support@nextcart.com"
              className="flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-blue-400"
            >
              <Mail size={17} className="shrink-0 text-blue-400" />
              support@nextcart.com
            </a>

            <a
              href="tel:+911234567890"
              className="flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-blue-400"
            >
              <Phone size={17} className="shrink-0 text-blue-400" />
              +91 12345 67890
            </a>

            <p className="flex items-center gap-3 text-sm text-slate-400">
              <MapPin size={17} className="shrink-0 text-blue-400" />
              India
            </p>
          </div>
        </div>

        {/* Quick Links and Customer Support */}
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h3 className="font-heading text-base font-bold text-white">
              {heading}
            </h3>

            <ul className="mt-5 space-y-3">
              {links.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-blue-400"
                  >
                    <ArrowRight
                      size={14}
                      className="text-blue-400 opacity-0 transition-opacity group-hover:opacity-100"
                    />

                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Newsletter and Social Media */}
        <div>
          <h3 className="font-heading text-base font-bold text-white">
            Stay in the Loop
          </h3>

          <p className="mt-4 text-sm leading-6 text-slate-400">
            Subscribe for new arrivals, exclusive offers, and the latest updates
            from NextCart.
          </p>

          <form onSubmit={handleSubscribe} className="mt-5">
            <label htmlFor="footer-email" className="sr-only">
              Your email address
            </label>

            <div className="flex items-center overflow-hidden rounded-xl border border-white/10 bg-white/5 p-1 transition-colors focus-within:border-blue-500">
              <input
                id="footer-email"
                type="email"
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setMessage("");
                }}
                placeholder="Enter your email"
                autoComplete="email"
                required
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-slate-500"
              />

              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="site-button flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
              >
                <ArrowRight size={19} />
              </button>
            </div>

            {message && (
              <p role="status" className="mt-3 text-sm text-blue-300">
                {message}
              </p>
            )}
          </form>

          <p className="mt-3 text-xs leading-5 text-slate-500">
            Stay connected for updates, offers, and more.
          </p>

          {/* Social Links */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="mr-1 text-sm font-semibold text-white">
              Follow us
            </span>

            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/15 hover:text-blue-400"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <p className="text-xs leading-5 text-slate-500 sm:text-sm">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white">NextCart</span>. All
            rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400 sm:text-sm">
            <Link to="/about" className="transition-colors hover:text-blue-400">
              About
            </Link>

            <Link
              to="/contact"
              className="transition-colors hover:text-blue-400"
            >
              Contact
            </Link>

            <span className="flex items-center gap-1.5">
              Made with
              <Heart size={13} className="fill-red-500 text-red-500" />
              for shoppers
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
