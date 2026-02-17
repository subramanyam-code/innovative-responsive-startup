import React from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { IMAGES } from './images';
import {
  ArrowRight, Monitor, GraduationCap, HeartPulse, Building2,
  ShoppingBag, Landmark, Truck, Factory, CheckCircle2
} from 'lucide-react';

const IndustriesPage: React.FC = () => {
  const { navigate } = useNavigation();

  const industries = [
    {
      icon: Monitor,
      title: 'Information Technology',
      desc: 'Custom software solutions, cloud infrastructure, and DevOps automation for tech companies looking to scale.',
      solutions: ['Cloud Migration', 'DevOps Automation', 'SaaS Development', 'API Integration'],
      color: 'from-blue-500 to-cyan-400',
    },
    {
      icon: GraduationCap,
      title: 'Education',
      desc: 'Learning management systems, e-learning platforms, and educational analytics that transform how people learn.',
      solutions: ['LMS Platforms', 'E-Learning Apps', 'Student Analytics', 'Virtual Classrooms'],
      color: 'from-violet-500 to-purple-400',
    },
    {
      icon: HeartPulse,
      title: 'Healthcare',
      desc: 'Digital health solutions, patient management systems, and data analytics for better healthcare outcomes.',
      solutions: ['Patient Portals', 'Health Analytics', 'Telemedicine', 'EHR Systems'],
      color: 'from-rose-500 to-pink-400',
    },
    {
      icon: Building2,
      title: 'Real Estate',
      desc: 'Property management platforms, virtual tours, and market analytics for the real estate industry.',
      solutions: ['Property Listings', 'Virtual Tours', 'Market Analytics', 'CRM Systems'],
      color: 'from-emerald-500 to-teal-400',
    },
    {
      icon: ShoppingBag,
      title: 'E-Commerce',
      desc: 'Online stores, payment systems, and AI-powered recommendation engines that drive sales and engagement.',
      solutions: ['Online Stores', 'Payment Integration', 'Inventory Management', 'Recommendation AI'],
      color: 'from-orange-500 to-amber-400',
    },
    {
      icon: Landmark,
      title: 'Finance',
      desc: 'Fintech solutions, data analytics dashboards, and secure transaction systems for financial institutions.',
      solutions: ['Financial Dashboards', 'Risk Analytics', 'Payment Systems', 'Compliance Tools'],
      color: 'from-indigo-500 to-blue-400',
    },
    {
      icon: Truck,
      title: 'Logistics',
      desc: 'Supply chain optimization, fleet management, and real-time tracking solutions for logistics companies.',
      solutions: ['Route Optimization', 'Fleet Tracking', 'Warehouse Management', 'Supply Chain Analytics'],
      color: 'from-yellow-500 to-orange-400',
    },
    {
      icon: Factory,
      title: 'Manufacturing',
      desc: 'Smart factory solutions, IoT integration, and predictive maintenance systems for modern manufacturing.',
      solutions: ['IoT Integration', 'Predictive Maintenance', 'Quality Control', 'Production Analytics'],
      color: 'from-gray-500 to-slate-400',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-[#0A2463] to-[#0d2f7a] overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src={IMAGES.industries} alt="Industries" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A2463]/95 to-[#0A2463]/70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-[#3BCEAC] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              Industries
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Industries <span className="text-[#3BCEAC]">We Serve</span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed">
              From IT to healthcare, education to finance — we deliver tailored technology solutions across diverse industries.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${ind.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <ind.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#0A2463] mb-2">{ind.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{ind.desc}</p>
                <div className="space-y-2">
                  {ind.solutions.map((s, j) => (
                    <div key={j} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#3BCEAC] flex-shrink-0" />
                      <span className="text-xs text-gray-500">{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-[#0A2463] to-[#0d2f7a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">8+</div>
              <div className="text-white/50 text-sm mt-1">Industries Served</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">4</div>
              <div className="text-white/50 text-sm mt-1">Core Services</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">4+</div>
              <div className="text-white/50 text-sm mt-1">Active Projects</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white">100%</div>
              <div className="text-white/50 text-sm mt-1">Client Focus</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#0A2463] mb-4">Don't See Your Industry?</h2>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            We love tackling new challenges. If your industry isn't listed, let's talk about how we can help.
          </p>
          <button
            onClick={() => navigate('contact')}
            className="group px-8 py-4 bg-[#3BCEAC] text-[#0A2463] font-semibold rounded-xl hover:bg-[#2fb898] transition-all flex items-center gap-2 mx-auto"
          >
            Let's Talk
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default IndustriesPage;
