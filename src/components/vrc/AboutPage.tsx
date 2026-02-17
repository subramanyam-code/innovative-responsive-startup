import React from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { IMAGES } from './images';
import {
  ArrowRight, Target, Eye, Heart, Linkedin, ExternalLink,
  Lightbulb, Rocket, Users, Award
} from 'lucide-react';

const AboutPage: React.FC = () => {
  const { navigate } = useNavigation();

  const values = [
    { icon: Lightbulb, title: 'Innovation', desc: 'We constantly push boundaries, exploring new technologies and creative approaches to solve complex problems.' },
    { icon: Rocket, title: 'Excellence', desc: 'We deliver nothing less than exceptional quality in every project, every line of code, every interaction.' },
    { icon: Users, title: 'Collaboration', desc: 'We believe in the power of teamwork — both within our team and with our clients as true partners.' },
    { icon: Award, title: 'Integrity', desc: 'Transparency, honesty, and ethical practices form the foundation of everything we do.' },
  ];

  const timeline = [
    { year: '2025', title: 'VRC Founded', desc: 'M. Vishwananth and V. Hemanth establish VRC Pvt. Ltd in Visakhapatnam with a vision to innovate.' },
    { year: '2025', title: 'First Projects Launched', desc: 'CloudSync Platform and AnalytIQ Dashboard enter active development.' },
    { year: '2026', title: 'Expanding Horizons', desc: 'NeuralCommerce and EduVerse LMS join the portfolio, broadening our impact across industries.' },
    { year: '2026', title: 'Growing the Team', desc: 'Building a talented team of developers, designers, and data scientists to scale our operations.' },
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
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Driven by Vision, <span className="text-[#3BCEAC]">Powered by Innovation</span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed">
              VRC Pvt. Ltd is a forward-thinking IT startup from Visakhapatnam, India, dedicated to building smart technology solutions that shape the future.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <img src={IMAGES.about} alt="VRC Office" className="rounded-2xl shadow-xl w-full h-80 lg:h-[450px] object-cover" />
              <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-[#3BCEAC] rounded-2xl -z-10" />
            </div>
            <div className="space-y-10">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    <Eye className="w-6 h-6 text-[#0A2463]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0A2463]">Our Vision</h3>
                </div>
                <p className="text-gray-500 leading-relaxed">
                  To become a leading technology partner for businesses worldwide, empowering them with innovative digital solutions that create lasting impact and drive sustainable growth.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-[#3BCEAC]/10 flex items-center justify-center">
                    <Target className="w-6 h-6 text-[#3BCEAC]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0A2463]">Our Mission</h3>
                </div>
                <p className="text-gray-500 leading-relaxed">
                  To deliver cutting-edge IT solutions across cloud computing, web development, data analytics, and artificial intelligence — helping businesses of all sizes harness the power of technology to achieve their goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-[#0A2463] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              Our Values
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2463] mb-4">
              What Drives Us
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Our core values define who we are and guide every decision we make.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0A2463] to-[#3BCEAC] flex items-center justify-center mb-5">
                  <v.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#0A2463] mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-[#0A2463] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2463] mb-4">
              The VRC Story
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            {timeline.map((item, i) => (
              <div key={i} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#0A2463] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {item.year}
                  </div>
                  {i < timeline.length - 1 && <div className="w-0.5 flex-1 bg-gray-200 mt-2" />}
                </div>
                <div className="pb-8">
                  <h3 className="text-lg font-bold text-[#0A2463] mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-[#0A2463] to-[#0d2f7a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-[#3BCEAC] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Our Founders</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: 'M. Vishwananth',
                role: 'Founder & CEO',
                image: IMAGES.founder1,
                bio: 'A visionary entrepreneur with a passion for technology and innovation. Vishwananth leads VRC with a clear focus on building solutions that make a real difference in the digital landscape.',
              },
              {
                name: 'V. Hemanth',
                role: 'Co-Founder & CTO',
                image: IMAGES.founder2,
                bio: 'A technology enthusiast and strategic thinker, Hemanth drives the technical vision of VRC. His expertise in modern architectures and AI ensures we stay ahead of the curve.',
              },
            ].map((founder, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all">
                <div className="flex items-center gap-5 mb-5">
                  {/* photo removed per request */}
                  {/*
                  <div className="w-20 h-20 rounded-full overflow-hidden border-3 border-[#3BCEAC]/40 flex-shrink-0">
                    <img src={founder.image} alt={founder.name} className="w-full h-full object-cover" />
                  </div>
                  */}
                  <div>
                    <h3 className="text-xl font-bold text-white">{founder.name}</h3>
                    <p className="text-[#3BCEAC] text-sm font-medium">{founder.role}</p>
                  </div>
                </div>
                <p className="text-white/50 text-sm leading-relaxed mb-5">{founder.bio}</p>
                <a
                  href="https://www.linkedin.com/public-profile/settings?trk=d_flagship3_profile_self_view_public_profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg text-white/70 text-sm hover:bg-[#0077B5] hover:text-white transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  View Profile
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#0A2463] mb-4">Want to Work With Us?</h2>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            We're always looking for exciting projects and talented people. Let's connect.
          </p>
          <button
            onClick={() => navigate('contact')}
            className="group px-8 py-4 bg-[#3BCEAC] text-[#0A2463] font-semibold rounded-xl hover:bg-[#2fb898] transition-all flex items-center gap-2 mx-auto"
          >
            Get in Touch
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
