import React from 'react';
import { useNavigation, Page } from '@/contexts/NavigationContext';
import { IMAGES } from './images';
import {
  ArrowRight, CheckCircle2, Cloud, Code, BarChart3, Brain,
  Server, Database, Globe, Shield, Zap, Layers, Settings,
  Monitor, Smartphone, ShoppingCart, FileCode, LineChart,
  PieChart, TrendingUp, Filter, Cpu, Bot, Scan, Workflow
} from 'lucide-react';

interface ServiceConfig {
  title: string;
  subtitle: string;
  description: string;
  icon: React.FC<any>;
  image: string;
  color: string;
  benefits: { icon: React.FC<any>; title: string; desc: string }[];
  technologies: string[];
  approach: { title: string; desc: string }[];
  relatedPages: { label: string; page: Page }[];
}

const serviceConfigs: Record<string, ServiceConfig> = {
  cloud: {
    title: 'Cloud Services',
    subtitle: 'Scale Without Limits',
    description: 'Our cloud services help businesses migrate, manage, and optimize their cloud infrastructure. We work with leading cloud platforms to deliver scalable, secure, and cost-effective solutions.',
    icon: Cloud,
    image: IMAGES.cloud,
    color: 'from-blue-500 to-cyan-400',
    benefits: [
      { icon: Server, title: 'Infrastructure as Code', desc: 'Automated provisioning and management of cloud resources using modern IaC tools.' },
      { icon: Shield, title: 'Security First', desc: 'Enterprise-grade security with encryption, access controls, and compliance monitoring.' },
      { icon: Zap, title: 'High Availability', desc: 'Multi-region deployments with auto-scaling and load balancing for 99.9% uptime.' },
      { icon: Database, title: 'Data Management', desc: 'Managed databases, data lakes, and storage solutions optimized for performance.' },
      { icon: Globe, title: 'Multi-Cloud Strategy', desc: 'Leverage the best of AWS, Azure, and GCP with unified management.' },
      { icon: Layers, title: 'Containerization', desc: 'Docker and Kubernetes orchestration for microservices architecture.' },
    ],
    technologies: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'CloudFormation', 'Ansible'],
    approach: [
      { title: 'Assessment', desc: 'We evaluate your current infrastructure and identify migration opportunities.' },
      { title: 'Architecture Design', desc: 'We design a cloud-native architecture tailored to your needs.' },
      { title: 'Migration & Deployment', desc: 'Seamless migration with minimal downtime and zero data loss.' },
      { title: 'Optimization', desc: 'Continuous monitoring and cost optimization for peak efficiency.' },
    ],
    relatedPages: [
      { label: 'Web Development', page: 'webdev' },
      { label: 'Data Analytics', page: 'data' },
      { label: 'AI Solutions', page: 'ai' },
    ],
  },
  webdev: {
    title: 'Web Development',
    subtitle: 'Build Digital Experiences',
    description: 'We create stunning, high-performance web applications using modern frameworks and best practices. From responsive websites to complex enterprise platforms, we bring your digital vision to life.',
    icon: Code,
    image: IMAGES.webdev,
    color: 'from-violet-500 to-purple-400',
    benefits: [
      { icon: Monitor, title: 'Responsive Design', desc: 'Pixel-perfect interfaces that work flawlessly across all devices and screen sizes.' },
      { icon: Smartphone, title: 'Progressive Web Apps', desc: 'Native-like experiences with offline support, push notifications, and fast loading.' },
      { icon: ShoppingCart, title: 'E-Commerce Solutions', desc: 'Custom online stores with payment integration, inventory, and analytics.' },
      { icon: FileCode, title: 'Custom CMS', desc: 'Content management systems tailored to your workflow and content needs.' },
      { icon: Settings, title: 'API Development', desc: 'RESTful and GraphQL APIs for seamless integration with third-party services.' },
      { icon: Zap, title: 'Performance Optimization', desc: 'Lightning-fast load times with code splitting, caching, and CDN delivery.' },
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Tailwind CSS'],
    approach: [
      { title: 'UI/UX Design', desc: 'Wireframes and prototypes that align with your brand and user needs.' },
      { title: 'Frontend Development', desc: 'Modern, responsive interfaces built with React and TypeScript.' },
      { title: 'Backend Engineering', desc: 'Scalable server-side logic with robust APIs and databases.' },
      { title: 'Testing & Launch', desc: 'Comprehensive QA, performance testing, and smooth deployment.' },
    ],
    relatedPages: [
      { label: 'Cloud Services', page: 'cloud' },
      { label: 'Data Analytics', page: 'data' },
      { label: 'AI Solutions', page: 'ai' },
    ],
  },
  data: {
    title: 'Data Analytics',
    subtitle: 'Insights That Drive Growth',
    description: 'Turn your data into a strategic asset. Our analytics solutions help you collect, process, and visualize data to make informed decisions and uncover hidden opportunities.',
    icon: BarChart3,
    image: IMAGES.data,
    color: 'from-emerald-500 to-teal-400',
    benefits: [
      { icon: LineChart, title: 'Business Intelligence', desc: 'Interactive dashboards and reports that give you real-time visibility into KPIs.' },
      { icon: PieChart, title: 'Data Visualization', desc: 'Beautiful, intuitive charts and graphs that make complex data easy to understand.' },
      { icon: TrendingUp, title: 'Predictive Analytics', desc: 'Machine learning models that forecast trends and identify opportunities.' },
      { icon: Filter, title: 'ETL Pipelines', desc: 'Automated data extraction, transformation, and loading from multiple sources.' },
      { icon: Database, title: 'Data Warehousing', desc: 'Centralized data storage optimized for fast querying and analysis.' },
      { icon: Shield, title: 'Data Governance', desc: 'Policies and tools to ensure data quality, privacy, and compliance.' },
    ],
    technologies: ['Python', 'Apache Spark', 'Tableau', 'Power BI', 'SQL', 'Snowflake', 'Apache Kafka', 'dbt'],
    approach: [
      { title: 'Data Audit', desc: 'We assess your data sources, quality, and current analytics capabilities.' },
      { title: 'Pipeline Design', desc: 'We build automated pipelines to collect and process your data.' },
      { title: 'Dashboard Development', desc: 'Interactive dashboards tailored to your business questions.' },
      { title: 'Insights & Action', desc: 'We help you interpret results and implement data-driven strategies.' },
    ],
    relatedPages: [
      { label: 'Cloud Services', page: 'cloud' },
      { label: 'Web Development', page: 'webdev' },
      { label: 'AI Solutions', page: 'ai' },
    ],
  },
  ai: {
    title: 'AI Solutions',
    subtitle: 'Intelligence at Scale',
    description: 'Leverage artificial intelligence and machine learning to automate processes, enhance decision-making, and create intelligent products that learn and adapt.',
    icon: Brain,
    image: IMAGES.ai,
    color: 'from-orange-500 to-amber-400',
    benefits: [
      { icon: Cpu, title: 'Machine Learning', desc: 'Custom ML models trained on your data for classification, prediction, and optimization.' },
      { icon: Bot, title: 'NLP & Chatbots', desc: 'Natural language processing for sentiment analysis, chatbots, and text understanding.' },
      { icon: Scan, title: 'Computer Vision', desc: 'Image recognition, object detection, and visual inspection systems.' },
      { icon: Workflow, title: 'Process Automation', desc: 'Intelligent automation that reduces manual work and improves accuracy.' },
      { icon: TrendingUp, title: 'Recommendation Engines', desc: 'Personalized recommendations that boost engagement and conversions.' },
      { icon: Shield, title: 'Responsible AI', desc: 'Ethical AI practices with fairness, transparency, and explainability.' },
    ],
    technologies: ['TensorFlow', 'PyTorch', 'scikit-learn', 'OpenAI', 'Hugging Face', 'LangChain', 'FastAPI', 'MLflow'],
    approach: [
      { title: 'Problem Definition', desc: 'We identify the right AI use cases that deliver maximum business value.' },
      { title: 'Data Preparation', desc: 'We clean, label, and prepare your data for model training.' },
      { title: 'Model Development', desc: 'We build, train, and validate models using state-of-the-art techniques.' },
      { title: 'Deployment & Monitoring', desc: 'We deploy models to production with continuous monitoring and retraining.' },
    ],
    relatedPages: [
      { label: 'Cloud Services', page: 'cloud' },
      { label: 'Web Development', page: 'webdev' },
      { label: 'Data Analytics', page: 'data' },
    ],
  },
};

interface ServiceDetailPageProps {
  serviceKey: 'cloud' | 'webdev' | 'data' | 'ai';
}

const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceKey }) => {
  const { navigate } = useNavigation();
  const config = serviceConfigs[serviceKey];

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-[#0A2463] to-[#0d2f7a] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={config.image} alt={config.title} className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A2463]/95 to-[#0A2463]/70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <button
              onClick={() => navigate('services')}
              className="inline-flex items-center gap-2 text-white/50 text-sm hover:text-white/80 transition-colors mb-6"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              Back to Services
            </button>
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${config.color} flex items-center justify-center mb-6`}>
              <config.icon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              {config.title}
            </h1>
            <p className="text-xl text-[#3BCEAC] font-medium mb-4">{config.subtitle}</p>
            <p className="text-lg text-white/60 leading-relaxed">{config.description}</p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-[#0A2463] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2463] mb-4">What We Offer</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.benefits.map((b, i) => (
              <div key={i} className="p-6 rounded-2xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center mb-4`}>
                  <b.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#0A2463] mb-2">{b.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0A2463] mb-4">Technologies We Use</h2>
            <p className="text-gray-500">Industry-leading tools and frameworks powering our solutions.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {config.technologies.map((tech, i) => (
              <span
                key={i}
                className="px-5 py-2.5 bg-white border border-gray-200 rounded-full text-sm font-medium text-[#0A2463] hover:border-[#3BCEAC] hover:bg-[#3BCEAC]/5 transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-[#0A2463] text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              Our Approach
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2463] mb-4">How We Deliver</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {config.approach.map((step, i) => (
              <div key={i} className="relative">
                <div className="bg-gradient-to-br from-[#0A2463] to-[#0d2f7a] p-6 rounded-2xl text-white h-full">
                  <div className="text-4xl font-bold text-[#3BCEAC]/30 mb-3">0{i + 1}</div>
                  <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0A2463] mb-8 text-center">Explore Related Services</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {config.relatedPages.map((rp, i) => (
              <button
                key={i}
                onClick={() => navigate(rp.page)}
                className="group px-6 py-3 bg-white border border-gray-200 rounded-xl text-[#0A2463] font-medium hover:border-[#3BCEAC] hover:shadow-lg transition-all flex items-center gap-2"
              >
                {rp.label}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0A2463]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-white/50 mb-8 max-w-xl mx-auto">
            Let's discuss how our {config.title.toLowerCase()} can transform your business.
          </p>
          <button
            onClick={() => navigate('contact')}
            className="group px-8 py-4 bg-[#3BCEAC] text-[#0A2463] font-semibold rounded-xl hover:bg-[#2fb898] transition-all flex items-center gap-2 mx-auto"
          >
            Contact Us
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;
