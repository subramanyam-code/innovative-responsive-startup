import React from 'react';
import { useNavigation, Page } from '@/contexts/NavigationContext';
import { IMAGES } from './images';
import {
  ArrowRight, Cloud, Code, BarChart3, Brain, ChevronRight,
  CheckCircle2, Layers, Settings, Cpu
} from 'lucide-react';

const ServicesPage: React.FC = () => {
  const { navigate } = useNavigation();

  const services = [
    {
      icon: Cloud,
      title: 'Cloud Services',
      page: 'cloud' as Page,
      image: IMAGES.cloud,
      desc: 'Scalable cloud infrastructure, migration, and management solutions designed to optimize your operations and reduce costs.',
      features: ['Cloud Migration', 'Infrastructure Management', 'Serverless Architecture', 'Multi-Cloud Strategy'],
      color: 'from-blue-500 to-cyan-400',
    },
    {
      icon: Code,
      title: 'Web Development',
      page: 'webdev' as Page,
      image: IMAGES.webdev,
      desc: 'Full-stack web applications built with modern frameworks, responsive design, and exceptional user experiences.',
      features: ['React & Next.js', 'Progressive Web Apps', 'E-Commerce Platforms', 'API Development'],
      color: 'from-violet-500 to-purple-400',
    },
    {
      icon: BarChart3,
      title: 'Data Analytics',
      page: 'data' as Page,
      image: IMAGES.data,
      desc: 'Transform raw data into actionable insights with our advanced analytics, visualization, and reporting solutions.',
      features: ['Business Intelligence', 'Predictive Analytics', 'Data Visualization', 'ETL Pipelines'],
      color: 'from-emerald-500 to-teal-400',
    },
    {
      icon: Brain,
      title: 'AI Solutions',
      page: 'ai' as Page,
      image: IMAGES.ai,
      desc: 'Harness the power of artificial intelligence and machine learning to automate processes and unlock new possibilities.',
      features: ['Machine Learning Models', 'Natural Language Processing', 'Computer Vision', 'Intelligent Automation'],
      color: 'from-orange-500 to-amber-400',
    },
  ];

  const process = [
    { icon: Layers, title: 'Discovery', desc: 'We understand your business needs, challenges, and goals through in-depth consultation.' },
    { icon: Settings, title: 'Strategy', desc: 'We design a tailored solution architecture and development roadmap.' },
    { icon: Cpu, title: 'Development', desc: 'Our team builds your solution using agile methodologies and best practices.' },
    { icon: CheckCircle2, title: 'Delivery', desc: 'We deploy, test, and optimize to ensure peak performance and reliability.' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-[#0A2463] to-[#0d2f7a] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-[#3BCEAC] rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-[#3BCEAC] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Technology Solutions <span className="text-[#3BCEAC]">That Deliver</span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed">
              From cloud infrastructure to AI-powered automation, we offer comprehensive IT services designed to accelerate your digital transformation.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, i) => (
              <div
                key={i}
                className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'lg:direction-rtl' : ''}`}
              >
                <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-64 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A2463]/40 to-transparent" />
                  </div>
                </div>
                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#0A2463] mb-3">{service.title}</h3>
                  <p className="text-gray-500 leading-relaxed mb-6">{service.desc}</p>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {service.features.map((f, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#3BCEAC] flex-shrink-0" />
                        <span className="text-sm text-gray-600">{f}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => navigate(service.page)}
                    className="group inline-flex items-center gap-2 px-6 py-3 bg-[#0A2463] text-white font-semibold rounded-xl hover:bg-[#0d2f7a] transition-all"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-[#0A2463] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              How We Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2463] mb-4">Our Process</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              A proven methodology that ensures every project is delivered on time, on budget, and beyond expectations.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, i) => (
              <div key={i} className="relative bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-all">
                <div className="absolute -top-4 -left-2 w-10 h-10 bg-[#3BCEAC] rounded-full flex items-center justify-center text-[#0A2463] font-bold text-sm">
                  {i + 1}
                </div>
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 mt-2">
                  <step.icon className="w-6 h-6 text-[#0A2463]" />
                </div>
                <h3 className="text-lg font-bold text-[#0A2463] mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0A2463]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Need a Custom Solution?</h2>
          <p className="text-white/50 mb-8 max-w-xl mx-auto">
            Every business is unique. Let's discuss your specific requirements and build something extraordinary together.
          </p>
          <button
            onClick={() => navigate('contact')}
            className="group px-8 py-4 bg-[#3BCEAC] text-[#0A2463] font-semibold rounded-xl hover:bg-[#2fb898] transition-all flex items-center gap-2 mx-auto"
          >
            Start a Conversation
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
