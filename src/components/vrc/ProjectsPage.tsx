import React, { useState } from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { IMAGES } from './images';
import {
  ArrowRight, Cloud, Code, BarChart3, Brain, ExternalLink,
  Calendar, Users, CheckCircle2, X
} from 'lucide-react';

interface Project {
  title: string;
  category: string;
  status: string;
  statusColor: string;
  image: string;
  icon: React.FC<any>;
  desc: string;
  longDesc: string;
  features: string[];
  techStack: string[];
  timeline: string;
  team: string;
}

const ProjectsPage: React.FC = () => {
  const { navigate } = useNavigation();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState('all');

  const projects: Project[] = [
    {
      title: 'CloudSync Platform',
      category: 'cloud',
      status: 'In Development',
      statusColor: 'bg-blue-100 text-blue-700',
      image: IMAGES.project1,
      icon: Cloud,
      desc: 'A multi-tenant cloud management platform enabling seamless workload orchestration across hybrid environments.',
      longDesc: 'CloudSync Platform is our flagship cloud management solution designed for businesses operating across multiple cloud providers. It provides a unified dashboard for monitoring, managing, and optimizing cloud resources, with intelligent workload distribution and cost optimization algorithms.',
      features: ['Multi-cloud orchestration', 'Real-time monitoring dashboard', 'Cost optimization engine', 'Automated scaling policies', 'Security compliance checks', 'Resource tagging & governance'],
      techStack: ['AWS', 'Azure', 'Terraform', 'React', 'Node.js', 'PostgreSQL'],
      timeline: 'Q1 2026 - Q3 2026',
      team: '4 Engineers',
    },
    {
      title: 'AnalytIQ Dashboard',
      category: 'data',
      status: 'Beta Testing',
      statusColor: 'bg-emerald-100 text-emerald-700',
      image: IMAGES.project2,
      icon: BarChart3,
      desc: 'Real-time business intelligence dashboard with predictive analytics and automated reporting capabilities.',
      longDesc: 'AnalytIQ is a next-generation business intelligence platform that transforms raw data into actionable insights. With built-in predictive analytics, automated report generation, and an intuitive drag-and-drop interface, it empowers decision-makers to act on data in real-time.',
      features: ['Drag-and-drop dashboard builder', 'Predictive analytics models', 'Automated report scheduling', 'Data source connectors', 'Custom KPI tracking', 'Team collaboration tools'],
      techStack: ['Python', 'Apache Spark', 'React', 'D3.js', 'FastAPI', 'Redis'],
      timeline: 'Q4 2025 - Q2 2026',
      team: '3 Engineers',
    },
    {
      title: 'NeuralCommerce',
      category: 'ai',
      status: 'In Development',
      statusColor: 'bg-orange-100 text-orange-700',
      image: IMAGES.project3,
      icon: Brain,
      desc: 'AI-powered e-commerce recommendation engine that personalizes shopping experiences at scale.',
      longDesc: 'NeuralCommerce leverages deep learning and natural language processing to deliver hyper-personalized product recommendations. By analyzing user behavior, purchase history, and contextual signals, it creates unique shopping experiences that increase conversion rates and customer satisfaction.',
      features: ['Deep learning recommendation engine', 'Real-time personalization', 'A/B testing framework', 'Customer segmentation', 'Sentiment analysis on reviews', 'Dynamic pricing suggestions'],
      techStack: ['PyTorch', 'TensorFlow', 'FastAPI', 'React', 'MongoDB', 'Redis'],
      timeline: 'Q1 2026 - Q4 2026',
      team: '3 Engineers',
    },
    {
      title: 'EduVerse LMS',
      category: 'webdev',
      status: 'Alpha Phase',
      statusColor: 'bg-violet-100 text-violet-700',
      image: IMAGES.project4,
      icon: Code,
      desc: 'Next-generation learning management system with interactive content delivery and progress tracking.',
      longDesc: 'EduVerse is a modern learning management system designed for educational institutions and corporate training. It features interactive content creation tools, gamified learning paths, real-time progress tracking, and AI-powered adaptive learning that adjusts difficulty based on student performance.',
      features: ['Interactive course builder', 'Gamified learning paths', 'AI-adaptive difficulty', 'Real-time progress tracking', 'Video conferencing integration', 'Certificate generation'],
      techStack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebRTC', 'AWS'],
      timeline: 'Q2 2026 - Q1 2027',
      team: '4 Engineers',
    },
  ];

  const categories = [
    { key: 'all', label: 'All Projects' },
    { key: 'cloud', label: 'Cloud' },
    { key: 'webdev', label: 'Web Dev' },
    { key: 'data', label: 'Data' },
    { key: 'ai', label: 'AI' },
  ];

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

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
              Our Projects
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Building the <span className="text-[#3BCEAC]">Future</span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed">
              Explore the innovative projects we're currently developing — each one designed to solve real-world challenges with cutting-edge technology.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Projects */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setFilter(cat.key)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  filter === cat.key
                    ? 'bg-[#0A2463] text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Project Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {filtered.map((project, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 ${project.statusColor} text-xs font-semibold rounded-full`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <project.icon className="w-5 h-5 text-[#3BCEAC]" />
                    <span className="text-white/80 text-sm font-medium">{project.category === 'cloud' ? 'Cloud' : project.category === 'webdev' ? 'Web Dev' : project.category === 'data' ? 'Data Analytics' : 'AI'}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0A2463] mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">{project.desc}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-400 mb-5">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {project.timeline}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {project.team}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.techStack.slice(0, 4).map((tech, j) => (
                      <span key={j} className="px-2.5 py-1 bg-gray-50 text-gray-500 text-xs rounded-md font-medium">
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="px-2.5 py-1 bg-gray-50 text-gray-400 text-xs rounded-md">
                        +{project.techStack.length - 4} more
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-[#0A2463] hover:text-[#3BCEAC] transition-colors"
                  >
                    View Details
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedProject(null)}>
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 overflow-hidden rounded-t-2xl">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2463]/80 to-transparent" />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6">
                <span className={`px-3 py-1 ${selectedProject.statusColor} text-xs font-semibold rounded-full`}>
                  {selectedProject.status}
                </span>
              </div>
            </div>
            <div className="p-6 lg:p-8">
              <h2 className="text-2xl font-bold text-[#0A2463] mb-2">{selectedProject.title}</h2>
              <p className="text-gray-500 leading-relaxed mb-6">{selectedProject.longDesc}</p>

              <h4 className="text-sm font-semibold text-[#0A2463] uppercase tracking-wider mb-3">Key Features</h4>
              <div className="grid grid-cols-2 gap-2 mb-6">
                {selectedProject.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3BCEAC] flex-shrink-0" />
                    <span className="text-sm text-gray-600">{f}</span>
                  </div>
                ))}
              </div>

              <h4 className="text-sm font-semibold text-[#0A2463] uppercase tracking-wider mb-3">Tech Stack</h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.techStack.map((tech, i) => (
                  <span key={i} className="px-3 py-1.5 bg-blue-50 text-[#0A2463] text-xs rounded-full font-medium">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#3BCEAC]" />
                  {selectedProject.timeline}
                </span>
                <span className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#3BCEAC]" />
                  {selectedProject.team}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[#0A2463] mb-4">Have a Project Idea?</h2>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            We're always excited to take on new challenges. Share your vision and let's build something amazing together.
          </p>
          <button
            onClick={() => navigate('contact')}
            className="group px-8 py-4 bg-[#3BCEAC] text-[#0A2463] font-semibold rounded-xl hover:bg-[#2fb898] transition-all flex items-center gap-2 mx-auto"
          >
            Start a Project
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
