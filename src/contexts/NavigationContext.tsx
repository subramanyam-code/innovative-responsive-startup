import React, { createContext, useContext, useState, useCallback } from 'react';

type Page = 'home' | 'about' | 'services' | 'cloud' | 'webdev' | 'data' | 'ai' | 'industries' | 'projects' | 'contact' | 'blog';

interface NavigationContextType {
  currentPage: Page;
  navigate: (page: Page) => void;
  blogPostId: string | null;
  navigateToBlogPost: (postId: string) => void;
  clearBlogPost: () => void;
}

const NavigationContext = createContext<NavigationContextType>({
  currentPage: 'home',
  navigate: () => {},
  blogPostId: null,
  navigateToBlogPost: () => {},
  clearBlogPost: () => {},
});

export const useNavigation = () => useContext(NavigationContext);

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [blogPostId, setBlogPostId] = useState<string | null>(null);

  const navigate = useCallback((page: Page) => {
    setCurrentPage(page);
    setBlogPostId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToBlogPost = useCallback((postId: string) => {
    setCurrentPage('blog');
    setBlogPostId(postId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearBlogPost = useCallback(() => {
    setBlogPostId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <NavigationContext.Provider value={{ currentPage, navigate, blogPostId, navigateToBlogPost, clearBlogPost }}>
      {children}
    </NavigationContext.Provider>
  );
};

export type { Page };
