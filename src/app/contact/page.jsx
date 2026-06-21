"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Our Showroom",
    lines: ["42 Marble Lane, Design District", "New York, NY 10013"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+1 (800) 555-0192", "Mon–Sat, 9am – 6pm EST"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["hello@elitedecor.com", "support@elitedecor.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Mon – Fri: 9:00am – 7:00pm", "Sat – Sun: 10:00am – 5:00pm"],
  },
];

const faqs = [
  {
    q: "Do you offer interior design consultations?",
    a: "Yes! Our expert designers offer both in-person showroom consultations and virtual sessions via video call. Book through our contact form above.",
  },
  {
    q: "What is your return policy?",
    a: "We accept returns within 30 days of delivery for unused items in original packaging. Custom-made pieces are non-returnable.",
  },
  {
    q: "How long does delivery take?",
    a: "Standard delivery takes 5–10 business days. For large or custom furniture, please allow 3–6 weeks for production and shipping.",
  },
  {
    q: "Do you ship internationally?",
    a: "Currently we ship across the US and Canada. International shipping to select countries is coming soon — join our newsletter for updates.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="w-full bg-[#F7F2EE]">
        <div className="w-full md:w-10/12 mx-auto px-4 md:px-0 py-16 text-center">
          <p className="uppercase tracking-[3px] text-[#A57B4E] text-sm font-medium mb-4">
            Get In Touch
          </p>
          <h1 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-5">
            We Would Love to Hear From You
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
            Whether you have a question about a product, need design advice, or
            just want to say hello — our team is here for you.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="w-full md:w-10/12 mx-auto px-4 md:px-0 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map(({ icon: Icon, title, lines }) => (
            <div
              key={title}
              className="bg-amber-50 border border-amber-100 rounded-2xl p-7 hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-700 flex items-center justify-center mb-5">
                <Icon size={22} className="text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
              {lines.map((line, i) => (
                <p key={i} className="text-sm text-gray-500">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="w-full md:w-10/12 mx-auto px-4 md:px-0 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 md:p-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Send a Message
            </h2>
            <p className="text-gray-400 text-sm mb-8">
              Fill out the form and we will get back to you within 24 hours.
            </p>

            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-5 py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                  <CheckCircle size={36} className="text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">
                  Message Sent!
                </h3>
                <p className="text-gray-500 text-sm max-w-xs">
                  Thank you for reaching out. Our team will reply to{" "}
                  <span className="font-semibold text-amber-700">
                    {formData.email}
                  </span>{" "}
                  within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="mt-2 text-sm font-semibold text-amber-700 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all bg-white text-gray-600"
                  >
                    <option value="" disabled>
                      Select a topic...
                    </option>
                    <option>Product Inquiry</option>
                    <option>Design Consultation</option>
                    <option>Order & Delivery</option>
                    <option>Returns & Refunds</option>
                    <option>Partnership</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    rows={5}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-amber-700 hover:bg-amber-800 text-white font-semibold py-3.5 rounded-xl transition-colors duration-300 shadow-md shadow-amber-100"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Map + FAQ */}
          <div className="space-y-8">
            {/* Embedded Map */}
            <div className="rounded-3xl overflow-hidden border border-gray-100 shadow-sm h-64">
              <iframe
                title="EliteDecor Showroom Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9476519598053!2d-74.00601568459418!3d40.71277937933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316e5e744b%3A0xe21e8aefc994b3c9!2sTribeca%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* FAQ */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="border border-gray-100 rounded-2xl overflow-hidden"
                  >
                    <button
                      onClick={() =>
                        setOpenFaq(openFaq === i ? null : i)
                      }
                      className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-gray-800 hover:bg-amber-50 transition-colors duration-200"
                    >
                      <span>{faq.q}</span>
                      <span className="text-amber-600 text-xl font-light ml-4">
                        {openFaq === i ? "−" : "+"}
                      </span>
                    </button>
                    {openFaq === i && (
                      <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
