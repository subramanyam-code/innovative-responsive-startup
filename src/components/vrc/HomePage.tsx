import React, { useState, useEffect } from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { IMAGES } from './images';
import { blogPosts } from './blogData';
import {
  ArrowRight, Cloud, Code, BarChart3, Brain, ChevronRight,
  Zap, Shield, Users, TrendingUp, Linkedin, ExternalLink,
  Clock, Calendar, User
} from 'lucide-react';

const StatCounter: React.FC<{ end: number; suffix: string; label: string }> = ({ end, suffix, label }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-white">
        {count}{suffix}
      </div>
      <div className="text-white/60 text-sm mt-1">{label}</div>
    </div>
  );
};

const HomePage: React.FC = () => {
  const { navigate, navigateToBlogPost } = useNavigation();
  const [activeService, setActiveService] = useState(0);

  const latestPosts = blogPosts.slice(0, 3);

  const services = [
    {
      icon: Cloud,
      title: 'Cloud Services',
      desc: 'Scalable cloud infrastructure and migration solutions tailored for modern businesses.',
      page: 'cloud' as const,
      color: 'from-blue-500 to-cyan-400',
    },
    {
      icon: Code,
      title: 'Web Development',
      desc: 'Full-stack web applications with cutting-edge frameworks and responsive design.',
      page: 'webdev' as const,
      color: 'from-violet-500 to-purple-400',
    },
    {
      icon: BarChart3,
      title: 'Data Analytics',
      desc: 'Transform raw data into actionable insights with advanced analytics pipelines.',
      page: 'data' as const,
      color: 'from-emerald-500 to-teal-400',
    },
    {
      icon: Brain,
      title: 'AI Solutions',
      desc: 'Intelligent automation and machine learning models that drive business growth.',
      page: 'ai' as const,
      color: 'from-orange-500 to-amber-400',
    },
  ];

  const projects = [
    {
      title: 'CloudSync Platform',
      category: 'Cloud Infrastructure',
      desc: 'A multi-tenant cloud management platform enabling seamless workload orchestration across hybrid environments.',
      image: IMAGES.project1,
      status: 'In Development',
    },
    {
      title: 'AnalytIQ Dashboard',
      category: 'Data Analytics',
      desc: 'Real-time business intelligence dashboard with predictive analytics and automated reporting capabilities.',
      image: IMAGES.project2,
      status: 'Beta Testing',
    },
    {
      title: 'NeuralCommerce',
      category: 'AI / E-Commerce',
      desc: 'AI-powered e-commerce recommendation engine that personalizes shopping experiences at scale.',
      image: IMAGES.project3,
      status: 'In Development',
    },
    {
      title: 'EduVerse LMS',
      category: 'Web Development',
      desc: 'Next-generation learning management system with interactive content delivery and progress tracking.',
      image: IMAGES.project4,
      status: 'Alpha Phase',
    },
  ];

  const whyUs = [
    { icon: Zap, title: 'Agile & Fast', desc: 'Rapid development cycles with continuous delivery and iteration.' },
    { icon: Shield, title: 'Secure & Reliable', desc: 'Enterprise-grade security practices from day one.' },
    { icon: Users, title: 'Client-Centric', desc: 'Collaborative approach with transparent communication.' },
    { icon: TrendingUp, title: 'Future-Ready', desc: 'Solutions built with scalability and innovation in mind.' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.hero} alt="Technology" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A2463]/95 via-[#0A2463]/80 to-[#0A2463]/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A2463]/60 via-transparent to-transparent" />
        </div>

        {/* Animated particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-[#3BCEAC] rounded-full animate-pulse"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${2 + i * 0.3}s`,
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6">
              <div className="w-2 h-2 bg-[#3BCEAC] rounded-full animate-pulse" />
              <span className="text-sm text-white/80 font-medium">Visakhapatnam, India</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
              VRC Pvt. Ltd
              <span className="block text-[#3BCEAC] mt-2">Innovating Tomorrow</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/70 leading-relaxed mb-8 max-w-2xl">
              Building Smart IT Solutions for a Smarter Future. We transform ideas into powerful digital experiences through cloud, AI, and modern web technologies.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('services')}
                className="group px-8 py-4 bg-[#3BCEAC] text-[#0A2463] font-semibold rounded-xl hover:bg-[#2fb898] transition-all duration-300 hover:shadow-xl hover:shadow-[#3BCEAC]/25 flex items-center justify-center gap-2"
              >
                Explore Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigate('about')}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-white/40 text-xs">Scroll</span>
          <div className="w-5 h-8 rounded-full border-2 border-white/30 flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#0d2f7a] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCounter end={4} suffix="+" label="Active Projects" />
            <StatCounter end={2} suffix="" label="Visionary Founders" />
            <StatCounter end={4} suffix="" label="Core Services" />
            <StatCounter end={100} suffix="%" label="Innovation Driven" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-[#0A2463] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              What We Do
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A2463] mb-4">
              Our Core Services
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              From cloud infrastructure to artificial intelligence, we deliver end-to-end technology solutions that power digital transformation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <button
                key={i}
                onClick={() => navigate(service.page)}
                onMouseEnter={() => setActiveService(i)}
                className={`group text-left p-6 rounded-2xl border transition-all duration-300 ${
                  activeService === i
                    ? 'border-[#0A2463]/20 shadow-xl shadow-[#0A2463]/5 -translate-y-1'
                    : 'border-gray-100 hover:border-[#0A2463]/10 hover:shadow-lg'
                }`}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#0A2463] mb-2">{service.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{service.desc}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#3BCEAC] group-hover:gap-2 transition-all">
                  Learn More <ChevronRight className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src={IMAGES.about} alt="VRC Team" className="w-full h-80 lg:h-[420px] object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#3BCEAC] rounded-2xl -z-10" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#0A2463]/10 rounded-2xl -z-10" />
            </div>
            <div>
              <span className="inline-block px-4 py-1.5 bg-blue-50 text-[#0A2463] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
                About VRC
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2463] mb-6">
                A Startup Built on Innovation & Purpose
              </h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                Founded in Visakhapatnam, VRC Pvt. Ltd is a dynamic IT startup driven by the vision of creating impactful technology solutions. With a lean team and an agile mindset, we tackle complex challenges across cloud computing, web development, data analytics, and artificial intelligence.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                Our mission is simple: empower businesses with smart, scalable, and secure digital solutions that drive real results.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {whyUs.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#3BCEAC]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-[#3BCEAC]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#0A2463]">{item.title}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => navigate('about')}
                className="group px-6 py-3 bg-[#0A2463] text-white font-semibold rounded-xl hover:bg-[#0d2f7a] transition-all flex items-center gap-2"
              >
                More About Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-[#0A2463] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              Our Work
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A2463] mb-4">
              Current Projects
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Explore the innovative solutions we're building to solve real-world challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <button
                key={i}
                onClick={() => navigate('projects')}
                className="group text-left rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#3BCEAC] text-[#0A2463] text-xs font-semibold rounded-full">
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="text-xs text-white/70 font-medium">{project.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#0A2463] mb-2 group-hover:text-[#3BCEAC] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{project.desc}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => navigate('projects')}
              className="group px-6 py-3 border-2 border-[#0A2463] text-[#0A2463] font-semibold rounded-xl hover:bg-[#0A2463] hover:text-white transition-all flex items-center gap-2 mx-auto"
            >
              View All Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════ Latest Insights Section ═══════════ */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="inline-block px-4 py-1.5 bg-blue-50 text-[#0A2463] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
                From Our Blog
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A2463]">
                Latest Insights
              </h2>
              <p className="text-gray-500 mt-3 max-w-xl">
                Stay ahead with our latest thinking on cloud, AI, web development, and the future of technology.
              </p>
            </div>
            <button
              onClick={() => navigate('blog')}
              className="group flex items-center gap-2 px-5 py-2.5 border-2 border-[#0A2463] text-[#0A2463] font-semibold rounded-xl hover:bg-[#0A2463] hover:text-white transition-all text-sm whitespace-nowrap"
            >
              View All Insights
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {latestPosts.map((post) => (
              <button
                key={post.id}
                onClick={() => navigateToBlogPost(post.id)}
                className="group text-left bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-[#0A2463] text-[10px] font-bold rounded-full uppercase tracking-wider">
                      {post.category}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <span className="flex items-center gap-1 px-2.5 py-1 bg-black/40 backdrop-blur-sm text-white text-[10px] font-medium rounded-full">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#0A2463] mb-2 line-clamp-2 group-hover:text-[#3BCEAC] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#0A2463] to-[#3BCEAC] flex items-center justify-center text-white text-[10px] font-bold">
                        {post.author.charAt(0)}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#0A2463]">{post.author}</div>
                        <div className="text-[10px] text-gray-400">
                          {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#3BCEAC] group-hover:gap-1.5 transition-all">
                      Read <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-[#0A2463] to-[#0d2f7a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-[#3BCEAC] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Meet Our Founders
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto">
              The visionary minds behind VRC Pvt. Ltd, driving innovation from Visakhapatnam to the world.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* removed founders photos per request */}
            {[
              { name: 'M. Vishwananth', role: 'Founder & CEO' },
              { name: 'V. Hemanth', role: 'Co-Founder & CTO' },
            ].map((founder, i) => (
              <div
                key={i}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300"
              >
                {/* <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-[#3BCEAC]/30 mb-6 group-hover:border-[#3BCEAC] transition-colors">
                  <img src={founder.image} alt={founder.name} className="w-full h-full object-cover" />
                </div> */}
                <h3 className="text-xl font-bold text-white mb-1">{founder.name}</h3>
                <p className="text-[#3BCEAC] text-sm font-medium mb-4">{founder.role}</p>
                <a
                  href="https://www.linkedin.com/public-profile/settings?trk=d_flagship3_profile_self_view_public_profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg text-white/70 text-sm hover:bg-[#0077B5] hover:text-white transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn Profile
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-r from-[#0A2463] to-[#0d2f7a] rounded-3xl p-10 lg:p-16 overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#3BCEAC]/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#3BCEAC]/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Transform Your Business?
              </h2>
              <p className="text-white/60 mb-8">
                Let's discuss how VRC can help you leverage technology to achieve your goals. Get in touch with our team today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => navigate('contact')}
                  className="group px-8 py-4 bg-[#3BCEAC] text-[#0A2463] font-semibold rounded-xl hover:bg-[#2fb898] transition-all flex items-center justify-center gap-2"
                >
                  Contact Us
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => navigate('services')}
                  className="px-8 py-4 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all flex items-center justify-center"
                >
                  View Services
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
