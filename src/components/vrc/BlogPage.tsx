import React, { useState, useMemo } from 'react';
import { useNavigation } from '@/contexts/NavigationContext';
import { blogPosts, BLOG_CATEGORIES, BlogPost } from './blogData';
import {
  ArrowRight, ArrowLeft, Search, Clock, Calendar, User, Tag,
  ChevronRight, BookOpen, X, Share2, Linkedin, Twitter, Copy, Check
} from 'lucide-react';

/* ─── Blog Post Detail View ─── */
const BlogPostDetail: React.FC<{ post: BlogPost; onBack: () => void }> = ({ post, onBack }) => {
  const { navigateToBlogPost } = useNavigation();
  const [copied, setCopied] = useState(false);

  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id && (p.category === post.category || p.tags.some((t) => post.tags.includes(t))))
    .slice(0, 3);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 bg-gradient-to-br from-[#0A2463] to-[#0d2f7a] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={post.image} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2463] via-[#0A2463]/80 to-[#0A2463]/60" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-white/50 text-sm hover:text-white/80 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Insights
          </button>
          <span className="inline-block px-3 py-1 bg-[#3BCEAC]/20 text-[#3BCEAC] text-xs font-semibold rounded-full mb-4">
            {post.category}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/50">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4" />
              {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_280px] gap-12">
            {/* Article Body */}
            <article>
              <div className="rounded-2xl overflow-hidden mb-10 shadow-lg">
                <img src={post.image} alt={post.title} className="w-full h-64 sm:h-80 object-cover" />
              </div>
              <div className="prose prose-lg max-w-none">
                {post.content.map((paragraph, i) => (
                  <p key={i} className="text-gray-600 leading-relaxed mb-5 text-[15px]">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Tags */}
              <div className="mt-10 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-4 h-4 text-gray-400" />
                  <span className="text-sm font-semibold text-gray-500">Tags</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1.5 bg-gray-50 text-gray-500 text-xs rounded-full font-medium border border-gray-100">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Author Card */}
              <div className="mt-8 p-6 bg-gray-50 rounded-2xl flex items-start gap-5">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0A2463] to-[#3BCEAC] flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-[#0A2463]">{post.author}</div>
                  <div className="text-sm text-[#3BCEAC] font-medium mb-2">{post.authorRole}</div>
                  <p className="text-sm text-gray-500">
                    Sharing insights on technology, innovation, and building the future at VRC Pvt. Ltd.
                  </p>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-8">
              {/* Share */}
              <div className="bg-gray-50 rounded-2xl p-5">
                <h4 className="text-sm font-bold text-[#0A2463] mb-3 flex items-center gap-2">
                  <Share2 className="w-4 h-4" />
                  Share this article
                </h4>
                <div className="space-y-2">
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-2.5 bg-white rounded-xl border border-gray-100 hover:border-[#0077B5] text-sm text-gray-600 hover:text-[#0077B5] transition-all group"
                  >
                    <Linkedin className="w-4 h-4" />
                    Share on LinkedIn
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-2.5 bg-white rounded-xl border border-gray-100 hover:border-gray-800 text-sm text-gray-600 hover:text-gray-800 transition-all group"
                  >
                    <Twitter className="w-4 h-4" />
                    Share on X
                  </a>
                  <button
                    onClick={handleCopyLink}
                    className="w-full flex items-center gap-3 p-2.5 bg-white rounded-xl border border-gray-100 hover:border-[#3BCEAC] text-sm text-gray-600 hover:text-[#3BCEAC] transition-all"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Link Copied!' : 'Copy Link'}
                  </button>
                </div>
              </div>

              {/* Table of Contents */}
              <div className="bg-gray-50 rounded-2xl p-5">
                <h4 className="text-sm font-bold text-[#0A2463] mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  In this article
                </h4>
                <ul className="space-y-2">
                  {post.content.slice(0, 4).map((p, i) => (
                    <li key={i} className="text-xs text-gray-500 leading-relaxed line-clamp-2 pl-3 border-l-2 border-gray-200 hover:border-[#3BCEAC] hover:text-gray-700 transition-colors cursor-default">
                      {p.substring(0, 80)}...
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#0A2463] mb-8">Related Articles</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((rp) => (
                <button
                  key={rp.id}
                  onClick={() => navigateToBlogPost(rp.id)}
                  className="group text-left bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative h-36 overflow-hidden">
                    <img src={rp.image} alt={rp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] font-semibold text-[#3BCEAC] uppercase tracking-wider">{rp.category}</span>
                    <h3 className="text-sm font-bold text-[#0A2463] mt-1 line-clamp-2 group-hover:text-[#3BCEAC] transition-colors">
                      {rp.title}
                    </h3>
                    <span className="text-[11px] text-gray-400 mt-2 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {rp.readTime}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

/* ─── Blog Listing Page ─── */
const BlogPage: React.FC = () => {
  const { navigate, blogPostId, navigateToBlogPost, clearBlogPost } = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(6);

  // If a blog post is selected, show detail view
  if (blogPostId) {
    const post = blogPosts.find((p) => p.id === blogPostId);
    if (post) return <BlogPostDetail post={post} onBack={clearBlogPost} />;
  }

  const filteredPosts = useMemo(() => {
    let result = blogPosts;

    if (activeCategory !== 'All') {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.author.toLowerCase().includes(q)
      );
    }

    return result;
  }, [activeCategory, searchQuery]);

  const displayedPosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  const featuredPost = blogPosts.find((p) => p.featured);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: blogPosts.length };
    blogPosts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(6);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setVisibleCount(6);
  };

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
              Blog & Insights
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Insights & <span className="text-[#3BCEAC]">Perspectives</span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed">
              Thought leadership on cloud computing, AI, web development, and the future of technology — straight from the VRC team.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && activeCategory === 'All' && !searchQuery && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              onClick={() => navigateToBlogPost(featuredPost.id)}
              className="group grid lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 text-left w-full"
            >
              <div className="relative h-64 lg:h-full overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#3BCEAC] text-[#0A2463] text-xs font-bold rounded-full">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <span className="text-xs font-semibold text-[#3BCEAC] uppercase tracking-wider mb-2">
                  {featuredPost.category}
                </span>
                <h2 className="text-2xl lg:text-3xl font-bold text-[#0A2463] mb-3 group-hover:text-[#3BCEAC] transition-colors leading-tight">
                  {featuredPost.title}
                </h2>
                <p className="text-gray-500 leading-relaxed mb-5 line-clamp-3">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-5">
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    {featuredPost.author}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(featuredPost.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {featuredPost.readTime}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0A2463] group-hover:text-[#3BCEAC] group-hover:gap-2 transition-all">
                  Read Article <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className="py-12 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[280px_1fr] gap-10">
            {/* Sidebar */}
            <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
              {/* Search */}
              <div>
                <label className="text-sm font-bold text-[#0A2463] mb-2 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearch}
                    placeholder="Search articles..."
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#3BCEAC] focus:border-transparent transition-all"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => { setSearchQuery(''); setVisibleCount(6); }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                      <X className="w-3 h-3 text-gray-500" />
                    </button>
                  )}
                </div>
              </div>

              {/* Categories */}
              <div>
                <label className="text-sm font-bold text-[#0A2463] mb-3 block">Categories</label>
                <div className="space-y-1">
                  {BLOG_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategoryChange(cat)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        activeCategory === cat
                          ? 'bg-[#0A2463] text-white shadow-md'
                          : 'bg-white text-gray-600 hover:bg-white hover:text-[#0A2463] border border-transparent hover:border-gray-200'
                      }`}
                    >
                      {cat}
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        activeCategory === cat ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {categoryCounts[cat] || 0}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Popular Tags */}
              <div>
                <label className="text-sm font-bold text-[#0A2463] mb-3 block">Popular Tags</label>
                <div className="flex flex-wrap gap-2">
                  {['Cloud', 'AI', 'React', 'TypeScript', 'Data', 'Kubernetes', 'LLM', 'Startup'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSearchQuery(tag)}
                      className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-500 hover:border-[#3BCEAC] hover:text-[#0A2463] transition-all"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Posts Grid */}
            <div>
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-gray-500">
                  {filteredPosts.length === 0
                    ? 'No articles found'
                    : `Showing ${displayedPosts.length} of ${filteredPosts.length} article${filteredPosts.length !== 1 ? 's' : ''}`}
                  {searchQuery && (
                    <span className="text-[#0A2463] font-medium"> for "{searchQuery}"</span>
                  )}
                </p>
                {(searchQuery || activeCategory !== 'All') && (
                  <button
                    onClick={() => { setSearchQuery(''); setActiveCategory('All'); setVisibleCount(6); }}
                    className="text-xs text-[#3BCEAC] font-semibold hover:underline"
                  >
                    Clear Filters
                  </button>
                )}
              </div>

              {filteredPosts.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                  <Search className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-[#0A2463] mb-2">No articles found</h3>
                  <p className="text-sm text-gray-400 mb-6">Try adjusting your search or filter criteria.</p>
                  <button
                    onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                    className="px-5 py-2.5 bg-[#0A2463] text-white text-sm font-semibold rounded-xl hover:bg-[#0d2f7a] transition-all"
                  >
                    View All Articles
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {displayedPosts.map((post) => (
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

                  {/* Load More */}
                  {hasMore && (
                    <div className="text-center mt-10">
                      <button
                        onClick={() => setVisibleCount((prev) => prev + 6)}
                        className="group px-6 py-3 border-2 border-[#0A2463] text-[#0A2463] font-semibold rounded-xl hover:bg-[#0A2463] hover:text-white transition-all flex items-center gap-2 mx-auto"
                      >
                        Load More Articles
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0A2463]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Want to Work With Us?</h2>
          <p className="text-white/50 mb-6 max-w-lg mx-auto text-sm">
            Explore how VRC can help bring your technology vision to life.
          </p>
          <button
            onClick={() => navigate('contact')}
            className="group px-7 py-3.5 bg-[#3BCEAC] text-[#0A2463] font-semibold rounded-xl hover:bg-[#2fb898] transition-all flex items-center gap-2 mx-auto"
          >
            Get in Touch
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
