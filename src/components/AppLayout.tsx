import React from 'react';
import { NavigationProvider, useNavigation } from '@/contexts/NavigationContext';
import Navbar from './vrc/Navbar';
import Footer from './vrc/Footer';
import HomePage from './vrc/HomePage';
import AboutPage from './vrc/AboutPage';
import ServicesPage from './vrc/ServicesPage';
import ServiceDetailPage from './vrc/ServiceDetailPage';
import IndustriesPage from './vrc/IndustriesPage';
import ProjectsPage from './vrc/ProjectsPage';
import ContactPage from './vrc/ContactPage';
import BlogPage from './vrc/BlogPage';

const PageRouter: React.FC = () => {
  const { currentPage } = useNavigation();

  switch (currentPage) {
    case 'home':
      return <HomePage />;
    case 'about':
      return <AboutPage />;
    case 'services':
      return <ServicesPage />;
    case 'cloud':
      return <ServiceDetailPage serviceKey="cloud" />;
    case 'webdev':
      return <ServiceDetailPage serviceKey="webdev" />;
    case 'data':
      return <ServiceDetailPage serviceKey="data" />;
    case 'ai':
      return <ServiceDetailPage serviceKey="ai" />;
    case 'industries':
      return <IndustriesPage />;
    case 'projects':
      return <ProjectsPage />;
    case 'contact':
      return <ContactPage />;
    case 'blog':
      return <BlogPage />;
    default:
      return <HomePage />;
  }
};

const AppLayout: React.FC = () => {
  return (
    <NavigationProvider>
      <div className="min-h-screen bg-white font-sans antialiased">
        <Navbar />
        <main>
          <PageRouter />
        </main>
        <Footer />
      </div>
    </NavigationProvider>
  );
};

export default AppLayout;
