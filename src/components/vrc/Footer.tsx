import React, { useState } from 'react';
import { useNavigation, Page } from '@/contexts/NavigationContext';
import { MapPin, Mail, Phone, ArrowRight, Linkedin, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  const { navigate } = useNavigation();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const quickLinks: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About Us', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Industries', page: 'industries' },
    { label: 'Projects', page: 'projects' },
    { label: 'Insights', page: 'blog' },
    { label: 'Contact', page: 'contact' },
  ];

  const serviceLinks: { label: string; page: Page }[] = [
    { label: 'Cloud Services', page: 'cloud' },
    { label: 'Web Development', page: 'webdev' },
    { label: 'Data Analytics', page: 'data' },
    { label: 'AI Solutions', page: 'ai' },
  ];

  return (
    <footer className="bg-[#0A2463] text-white">
      {/* Newsletter Strip */}
      <div className="bg-gradient-to-r from-[#0A2463] via-[#0d2f7a] to-[#0A2463]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold">Stay Updated with VRC</h3>
              <p className="text-white/60 text-sm mt-1">Get the latest insights on technology and innovation.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 md:w-72 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#3BCEAC] focus:border-transparent transition-all"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#3BCEAC] text-[#0A2463] font-semibold text-sm rounded-lg hover:bg-[#2fb898] transition-all flex items-center gap-2 whitespace-nowrap"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#3BCEAC] flex items-center justify-center font-bold text-[#0A2463] text-lg">
                  V
                </div>
                <div>
                  <div className="font-bold text-lg leading-tight">VRC Pvt. Ltd</div>
                  <div className="text-[10px] text-white/50">Innovating Tomorrow</div>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                A forward-thinking IT startup based in Visakhapatnam, India. We build smart solutions that drive digital transformation.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com/public-profile/settings?trk=d_flagship3_profile_self_view_public_profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#0077B5] transition-colors group"
                >
                  <Linkedin className="w-4 h-4 text-white/60 group-hover:text-white" />
                </a>
                <a
                  href="https://www.instagram.com/vrc_pvt_lt/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F77737] transition-colors group"
                >
                  <Instagram className="w-4 h-4 text-white/60 group-hover:text-white" />
                </a>
                <a
                  href="https://x.com/vrcpvtlt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-black transition-colors group"
                >
                  <Twitter className="w-4 h-4 text-white/60 group-hover:text-white" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">Quick Links</h4>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.page}>
                    <button
                      onClick={() => navigate(link.page)}
                      className="text-sm text-white/50 hover:text-[#3BCEAC] transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">Our Services</h4>
              <ul className="space-y-2.5">
                {serviceLinks.map((link) => (
                  <li key={link.page}>
                    <button
                      onClick={() => navigate(link.page)}
                      className="text-sm text-white/50 hover:text-[#3BCEAC] transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/80">Contact Us</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#3BCEAC] mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-white/50">Visakhapatnam, Andhra Pradesh, India</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#3BCEAC] flex-shrink-0" />
                  <a href="mailto:info@vrcpvtltd.com" className="text-sm text-white/50 hover:text-[#3BCEAC] transition-colors">
                    info@vrcpvtltd.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#3BCEAC] flex-shrink-0" />
                  <a href="tel:+919876543210" className="text-sm text-white/50 hover:text-[#3BCEAC] transition-colors">
                    +91 98765 43210
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/40">
              &copy; {new Date().getFullYear()} VRC Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex gap-6">
              <button className="text-xs text-white/40 hover:text-white/60 transition-colors">Privacy Policy</button>
              <button className="text-xs text-white/40 hover:text-white/60 transition-colors">Terms of Service</button>
              <button className="text-xs text-white/40 hover:text-white/60 transition-colors">Sitemap</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
