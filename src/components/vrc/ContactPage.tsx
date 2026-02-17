import React, { useState } from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import {
  MapPin, Mail, Phone, Clock, Send, CheckCircle2,
  Linkedin, Instagram, Twitter, ArrowRight
} from 'lucide-react';

const ContactPage: React.FC = () => {
  const { navigate } = useNavigation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', company: '', service: '', message: '' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const contactInfo = [
    { icon: MapPin, title: 'Visit Us', lines: ['Visakhapatnam', 'Andhra Pradesh, India'] },
    { icon: Mail, title: 'Email Us', lines: ['info@vrcpvtltd.com', 'careers@vrcpvtltd.com'] },
    { icon: Phone, title: 'Call Us', lines: ['+91 98765 43210', 'Mon - Fri, 9AM - 6PM IST'] },
    { icon: Clock, title: 'Working Hours', lines: ['Monday - Friday', '9:00 AM - 6:00 PM IST'] },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-[#0A2463] to-[#0d2f7a] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-[#3BCEAC] rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-[#3BCEAC] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              Contact Us
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Let's Build <span className="text-[#3BCEAC]">Together</span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed">
              Have a project in mind? Want to learn more about our services? We'd love to hear from you. Reach out and let's start a conversation.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-28 relative z-10">
            {contactInfo.map((info, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all">
                <div className="w-12 h-12 rounded-xl bg-[#3BCEAC]/10 flex items-center justify-center mb-4">
                  <info.icon className="w-6 h-6 text-[#3BCEAC]" />
                </div>
                <h3 className="text-sm font-bold text-[#0A2463] mb-2">{info.title}</h3>
                {info.lines.map((line, j) => (
                  <p key={j} className="text-sm text-gray-500">{line}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="text-3xl font-bold text-[#0A2463] mb-2">Send Us a Message</h2>
              <p className="text-gray-500 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-10 text-center">
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-[#0A2463] mb-2">Message Sent!</h3>
                  <p className="text-gray-500 mb-6">Thank you for reaching out. We'll get back to you shortly.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 bg-[#0A2463] text-white font-semibold rounded-xl hover:bg-[#0d2f7a] transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#3BCEAC] transition-all ${
                          errors.name ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'
                        }`}
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#3BCEAC] transition-all ${
                          errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Company</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your Company"
                        className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#3BCEAC] focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Service of Interest</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#3BCEAC] focus:bg-white transition-all text-gray-600"
                      >
                        <option value="">Select a service</option>
                        <option value="cloud">Cloud Services</option>
                        <option value="webdev">Web Development</option>
                        <option value="data">Data Analytics</option>
                        <option value="ai">AI Solutions</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us about your project or inquiry..."
                      className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#3BCEAC] transition-all resize-none ${
                        errors.message ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'
                      }`}
                    />
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="group w-full sm:w-auto px-8 py-4 bg-[#3BCEAC] text-[#0A2463] font-semibold rounded-xl hover:bg-[#2fb898] transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {sending ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#0A2463]/30 border-t-[#0A2463] rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-8">
              {/* Map Placeholder */}
              <div className="bg-gray-100 rounded-2xl overflow-hidden h-64 relative">
                <iframe
                  title="VRC Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.31698726547!2d83.15547081640625!3d17.73001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39431389e6973f%3A0x92d9c20395498468!2sVisakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-2xl"
                />
              </div>

              {/* Social Links */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-[#0A2463] mb-4">Connect With Us</h3>
                <div className="space-y-3">
                  <a
                    href="https://www.linkedin.com/public-profile/settings?trk=d_flagship3_profile_self_view_public_profile"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 hover:border-[#0077B5] hover:shadow-md transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#0077B5]/10 flex items-center justify-center group-hover:bg-[#0077B5] transition-colors">
                      <Linkedin className="w-5 h-5 text-[#0077B5] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#0A2463]">LinkedIn</div>
                      <div className="text-xs text-gray-400">Follow our company page</div>
                    </div>
                  </a>
                  <a
                    href="https://www.instagram.com/vrc_pvt_lt/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 hover:border-pink-400 hover:shadow-md transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-pink-50 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#833AB4] group-hover:via-[#FD1D1D] group-hover:to-[#F77737] transition-colors">
                      <Instagram className="w-5 h-5 text-pink-500 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#0A2463]">Instagram</div>
                      <div className="text-xs text-gray-400">@vrc_pvt_lt</div>
                    </div>
                  </a>
                  <a
                    href="https://x.com/vrcpvtlt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100 hover:border-gray-800 hover:shadow-md transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center group-hover:bg-black transition-colors">
                      <Twitter className="w-5 h-5 text-gray-700 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#0A2463]">X (Twitter)</div>
                      <div className="text-xs text-gray-400">@vrcpvtlt</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-[#0A2463] rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Quick Navigation</h3>
                <div className="space-y-2">
                  {[
                    { label: 'View Our Services', page: 'services' as const },
                    { label: 'Explore Projects', page: 'projects' as const },
                    { label: 'About VRC', page: 'about' as const },
                  ].map((link, i) => (
                    <button
                      key={i}
                      onClick={() => navigate(link.page)}
                      className="w-full flex items-center justify-between p-3 bg-white/5 rounded-xl text-white/70 text-sm hover:bg-white/10 hover:text-white transition-all group"
                    >
                      {link.label}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
