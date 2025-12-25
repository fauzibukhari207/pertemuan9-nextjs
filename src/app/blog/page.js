'use client';

import Link from 'next/link';
import { useState, useMemo } from 'react';
import { posts } from '../../data/posts';

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Extract unique categories from posts
  const categories = useMemo(() => {
    const uniqueCategories = new Set(posts.map(post => post.category || 'Uncategorized'));
    return ['all', ...Array.from(uniqueCategories)];
  }, []);

  // Filter posts based on search term and category
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = searchTerm === '' || 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (post.tags && post.tags.some(tag => 
          tag.toLowerCase().includes(searchTerm.toLowerCase())
        ));
      
      const matchesCategory = selectedCategory === 'all' || 
        (post.category || 'Uncategorized') === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  // Clear filters
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  return (
    <section className="min-h-screen py-16 px-4 md:px-8 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-500/5 rounded-full blur-3xl animate-pulse [animation-duration:3s]"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-500/5 rounded-full blur-3xl animate-pulse [animation-duration:3s]"></div>
        <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient_3s_ease_infinite]">
                Blog Artikel
              </span>
            </h1>
            <div className="h-1 w-32 md:w-48 mx-auto bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-full"></div>
          </div>
          
          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto">
            Kumpulan artikel, tutorial, dan pemikiran tentang pengembangan web modern
          </p>
          
          {/* Stats */}
          <div className="flex justify-center gap-8 mt-8">
            <div className="text-center">
              <div className={`text-3xl font-bold ${filteredPosts.length === posts.length ? 'text-blue-500' : 'text-green-500'}`}>
                {filteredPosts.length}
              </div>
              <div className="text-foreground/60">
                {filteredPosts.length === posts.length ? 'Total Artikel' : 'Hasil Filter'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-500">
                {new Set(posts.map(p => p.category || 'Uncategorized')).size}
              </div>
              <div className="text-foreground/60">Kategori</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-500">
                {posts.reduce((total, post) => total + (post.tags?.length || 0), 0)}
              </div>
              <div className="text-foreground/60">Total Tags</div>
            </div>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500"></div>
              <div className="relative flex items-center bg-background/50 backdrop-blur-xl border border-foreground/10 rounded-2xl px-6 py-4 shadow-lg">
                <span className="text-2xl mr-4 text-foreground/60">🔍</span>
                <input
                  type="text"
                  placeholder="Cari artikel berdasarkan judul, konten, atau tags..."
                  className="w-full bg-transparent border-none outline-none text-foreground placeholder-foreground/40 text-lg"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="mr-4 text-foreground/40 hover:text-foreground/60 transition-colors"
                  >
                    ✕
                  </button>
                )}
                <button 
                  className="ml-4 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!searchTerm}
                >
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Filter Controls */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Category Filters */}
              <div className="flex flex-wrap gap-2 justify-center">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                        : 'bg-foreground/5 text-foreground/60 hover:text-foreground hover:bg-foreground/10 border border-foreground/10'
                    }`}
                  >
                    {category === 'all' ? 'Semua Kategori' : category}
                  </button>
                ))}
              </div>

              {/* Clear Filters Button */}
              {(searchTerm || selectedCategory !== 'all') && (
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-red-500/10 to-pink-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 transition-colors border border-red-500/20 flex items-center gap-2"
                >
                  <span>✕</span>
                  <span>Clear Filters</span>
                </button>
              )}
            </div>

            {/* Active Filters Display */}
            {(searchTerm || selectedCategory !== 'all') && (
              <div className="mt-4 text-center">
                <p className="text-foreground/60 text-sm">
                  Menampilkan {filteredPosts.length} dari {posts.length} artikel
                  {searchTerm && ` untuk pencarian "${searchTerm}"`}
                  {selectedCategory !== 'all' && ` dalam kategori "${selectedCategory}"`}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Blog Posts Grid */}
        {filteredPosts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {filteredPosts.map((post, index) => (
                <div
                  key={post.id}
                  className="group relative animate-[fade-in_0.8s_ease-out]"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Card Glow Effect */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  
                  {/* Blog Card */}
                  <div className="relative rounded-3xl bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-xl border border-foreground/10 shadow-xl overflow-hidden transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-2 h-full flex flex-col">
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-medium border border-blue-500/20">
                        {post.category || "Web Dev"}
                      </span>
                    </div>
                    
                    {/* Featured Image Placeholder */}
                    <div className="h-48 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-5xl opacity-30">
                          {post.icon || "📝"}
                        </span>
                      </div>
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    {/* Card Content */}
                    <div className="p-6 flex-grow flex flex-col">
                      {/* Post Meta */}
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-foreground/60">
                            {post.author || "Muhammad Fauzi Al Bukhari"}
                          </span>
                        </div>
                        <span className="text-sm text-foreground/40">•</span>
                        <span className="text-sm text-foreground/60">
                          {post.date || "Dec 25, 2024"}
                        </span>
                      </div>
                      
                      {/* Post Title */}
                      <h2 className="text-xl font-bold text-foreground mb-3 group-hover:text-blue-500 transition-colors duration-300 line-clamp-2">
                        {post.title}
                      </h2>
                      
                      {/* Excerpt */}
                      <p className="text-foreground/70 mb-6 flex-grow line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {post.tags?.slice(0, 3).map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-2.5 py-1 rounded-lg bg-foreground/5 text-foreground/60 text-xs border border-foreground/10"
                          >
                            {tag}
                          </span>
                        )) || (
                          <>
                            <span className="px-2.5 py-1 rounded-lg bg-foreground/5 text-foreground/60 text-xs border border-foreground/10">
                              Next.js
                            </span>
                            <span className="px-2.5 py-1 rounded-lg bg-foreground/5 text-foreground/60 text-xs border border-foreground/10">
                              React
                            </span>
                          </>
                        )}
                      </div>
                      
                      {/* Read More Button */}
                      <div className="mt-auto">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="group/link inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                        >
                          <span>Baca Selengkapnya</span>
                          <span className="transform group-hover/link:translate-x-1 transition-transform duration-300">→</span>
                        </Link>
                      </div>
                    </div>
                    
                    {/* Hover Border Effect */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {filteredPosts.length > 6 && (
              <div className="flex justify-center items-center gap-4 mt-12">
                <button className="px-6 py-3 rounded-xl bg-foreground/5 border border-foreground/10 text-foreground/60 hover:text-foreground hover:border-foreground/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                  ← Previous
                </button>
                <div className="flex gap-2">
                  {[1, 2, 3].map((page) => (
                    <button
                      key={page}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        page === 1
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                          : 'bg-foreground/5 border border-foreground/10 text-foreground/60 hover:text-foreground hover:border-foreground/30'
                      } transition-all`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button className="px-6 py-3 rounded-xl bg-foreground/5 border border-foreground/10 text-foreground/60 hover:text-foreground hover:border-foreground/30 transition-all">
                  Next →
                </button>
              </div>
            )}
          </>
        ) : (
          /* No Results State */
          <div className="text-center py-16">
            <div className="text-6xl mb-6 text-foreground/20">🔍</div>
            <h3 className="text-2xl font-bold text-foreground mb-3">Tidak ditemukan artikel</h3>
            <p className="text-foreground/60 max-w-md mx-auto mb-6">
              Tidak ada artikel yang cocok dengan pencarian "{searchTerm}" 
              {selectedCategory !== 'all' && ` dalam kategori "${selectedCategory}"`}
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Tampilkan Semua Artikel
            </button>
          </div>
        )}

        {/* Newsletter CTA */}
        <div className="mt-20 max-w-3xl mx-auto">
          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            
            <div className="relative rounded-3xl bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-xl border border-foreground/10 shadow-xl p-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📧</span>
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Dapatkan Update Terbaru
              </h3>
              <p className="text-foreground/70 mb-6 max-w-md mx-auto">
                Berlangganan newsletter untuk mendapatkan artikel terbaru tentang pengembangan web langsung ke email Anda.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Email address"
                  className="flex-grow px-4 py-3 rounded-xl bg-background/50 border border-foreground/10 text-foreground placeholder-foreground/40 focus:outline-none focus:border-blue-500"
                />
                <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:opacity-90 transition-opacity whitespace-nowrap">
                  Subscribe
                </button>
              </div>
              
              <p className="text-foreground/40 text-sm mt-4">
                Tidak ada spam. Hanya konten berkualitas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}