'use client';

import './globals.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Set mounted state untuk client-only features
  useEffect(() => {
    setIsMounted(true);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home', icon: '🏠' },
    { href: '/blog', label: 'Blog', icon: '📝' },
    { href: '/about', label: 'About', icon: '👨‍💻' },
  ];

  const socialLinks = [
    { 
      href: 'https://github.com/fauzibukhari207', 
      label: 'GitHub', 
      icon: '🐙',
      color: 'bg-gray-800/10 hover:bg-gray-800/20 text-gray-700 dark:text-gray-300',
      tooltip: 'Lihat proyek saya di GitHub'
    },
    { 
      href: 'https://linkedin.com', 
      label: 'LinkedIn', 
      icon: '💼',
      color: 'bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400',
      tooltip: 'Hubungi saya di LinkedIn'
    },
  ];

  const linkClass = (path) => {
    const isActive = pathname === path;
    return `
      relative flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300
      ${isActive 
        ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-900/30' 
        : 'text-foreground/80 hover:text-foreground hover:bg-foreground/10'
      }
      group
    `;
  };

  return (
    <html lang="id">
      <head>
        {/* Tambahkan keyframes di sini */}
        <style>
          {`
            @keyframes fade-in {
              from { opacity: 0; transform: translateY(-10px); }
              to { opacity: 1; transform: translateY(0); }
            }
            
            @keyframes gradient {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
            
            /* Tooltip styling */
            .tooltip {
              position: relative;
            }
            
            .tooltip:hover::after {
              content: attr(data-tooltip);
              position: absolute;
              bottom: 100%;
              left: 50%;
              transform: translateX(-50%);
              background: rgba(0, 0, 0, 0.8);
              color: white;
              padding: 4px 8px;
              border-radius: 4px;
              font-size: 12px;
              white-space: nowrap;
              z-index: 1000;
              margin-bottom: 8px;
              animation: fade-in 0.2s ease-out;
            }
            
            .tooltip:hover::before {
              content: '';
              position: absolute;
              bottom: 100%;
              left: 50%;
              transform: translateX(-50%);
              border: 4px solid transparent;
              border-top-color: rgba(0, 0, 0, 0.8);
              margin-bottom: 0;
              z-index: 1000;
            }
          `}
        </style>
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {/* Navigation */}
        <nav className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${isScrolled 
            ? 'bg-background/90 backdrop-blur-xl border-b border-foreground/10 py-3 shadow-xl' 
            : 'bg-transparent py-5'
          }
        `}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between">
              {/* Logo/Brand */}
              <Link 
                href="/" 
                className="group flex items-center gap-3"
              >
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                  <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
                    <span className="text-xl font-bold text-white">MFB</span>
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    Fauzi Bukhari
                  </span>
                  <span className="text-xs text-foreground/60 hidden sm:block">Web Developer</span>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={linkClass(link.href)}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="text-lg">{link.icon}</span>
                    <span className="font-medium">{link.label}</span>
                    {pathname === link.href && (
                      <div className="absolute -bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                    )}
                  </Link>
                ))}
                
                {/* Social Links dengan Label */}
                <div className="ml-4 pl-4 border-l border-foreground/10 flex items-center gap-4">
                  {socialLinks.map((social) => (
                    <a 
                      key={social.label}
                      href={social.href}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={`
                        group/social flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-300
                        ${social.color} border border-foreground/10 hover:border-foreground/20
                        tooltip
                      `}
                      data-tooltip={social.tooltip}
                      aria-label={social.label}
                    >
                      <span className="text-lg">{social.icon}</span>
                      <span className="font-medium text-sm hidden lg:inline">
                        {social.label}
                      </span>
                      <span className="text-xs opacity-0 group-hover/social:opacity-100 transition-opacity lg:hidden">
                        →
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden w-10 h-10 rounded-xl bg-foreground/5 flex items-center justify-center text-foreground/80 hover:text-foreground hover:bg-foreground/10 transition-all"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              >
                <span className="text-2xl">
                  {isMobileMenuOpen ? '✕' : '☰'}
                </span>
              </button>
            </div>

            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
              <div className="md:hidden mt-4 pb-4" style={{ animation: 'fade-in 0.3s ease-out' }}>
                <div className="rounded-2xl bg-gradient-to-b from-background/90 to-background/50 backdrop-blur-xl border border-foreground/10 p-4 space-y-2">
                  {/* Navigation Links */}
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`
                        flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                        ${pathname === link.href
                          ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-blue-600 dark:text-blue-400'
                          : 'hover:bg-foreground/10 text-foreground/80 hover:text-foreground'
                        }
                      `}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="text-xl">{link.icon}</span>
                      <span className="font-medium">{link.label}</span>
                      {pathname === link.href && (
                        <span className="ml-auto w-2 h-2 bg-blue-500 rounded-full"></span>
                      )}
                    </Link>
                  ))}
                  
                  {/* Social Links di Mobile dengan Label Jelas */}
                  <div className="pt-3 border-t border-foreground/10">
                    <p className="text-foreground/60 text-sm mb-3 px-2">Connect with me:</p>
                    <div className="grid grid-cols-2 gap-2">
                      {socialLinks.map((social) => (
                        <a 
                          key={social.label}
                          href={social.href}
                          target="_blank" 
                          rel="noopener noreferrer"
                          className={`
                            flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                            ${social.color} border border-foreground/10 hover:border-foreground/20
                          `}
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <span className="text-xl">{social.icon}</span>
                          <div className="flex flex-col">
                            <span className="font-medium">{social.label}</span>
                            <span className="text-xs text-foreground/60">{social.tooltip}</span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Main Content */}
        <main className="pt-20 md:pt-24">
          {children}
        </main>

        {/* Footer - hanya render di client untuk menghindari hydration mismatch */}
        {isMounted && (
          <footer className="border-t border-foreground/10 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Brand Section */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
                      <span className="text-xl font-bold text-white">MFB</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Muhammad Fauzi Al Bukhari</h3>
                      <p className="text-sm text-foreground/60">Web Developer & Student</p>
                    </div>
                  </div>
                  <p className="text-foreground/70 text-sm">
                    Portofolio pribadi dan blog tentang pengembangan web modern menggunakan Next.js, React, dan Tailwind CSS.
                  </p>
                </div>

                {/* Quick Links */}
                <div>
                  <h4 className="text-lg font-bold mb-4">Quick Links</h4>
                  <div className="space-y-2">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="flex items-center gap-2 text-foreground/70 hover:text-foreground transition-colors"
                      >
                        <span>{link.icon}</span>
                        <span>{link.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Contact & Social Links */}
                <div>
                  <h4 className="text-lg font-bold mb-4">Connect With Me</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-foreground/70">
                      <span className="text-xl">📧</span>
                      <span>fauzimuhammad111@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-3 text-foreground/70">
                      <span className="text-xl">🎓</span>
                      <span>Sistem Informasi Student</span>
                    </div>
                    <div className="flex items-center gap-3 text-foreground/70">
                      <span className="text-xl">📍</span>
                      <span>Indonesia</span>
                    </div>
                  </div>
                  
                  {/* Social Links dengan Label di Footer */}
                  <div className="mt-6">
                    <p className="text-foreground/60 text-sm mb-3">Find me on:</p>
                    <div className="flex flex-wrap gap-3">
                      {socialLinks.map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank" 
                          rel="noopener noreferrer"
                          className={`
                            flex items-center gap-2 px-3 py-2 rounded-xl transition-all
                            ${social.color} border border-foreground/10 hover:border-foreground/20
                          `}
                        >
                          <span className="text-lg">{social.icon}</span>
                          <span className="font-medium text-sm">{social.label}</span>
                        </a>
                      ))}
                      {/* Additional social links */}
                      <a
                        href="https://www.instagram.com/fauzybukhary7?igsh=MW5pcGJ1bmlpb3JjYw%3D%3D&utm_source=qr"
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all bg-pink-500/10 hover:bg-pink-500/20 text-pink-600 dark:text-pink-400 border border-foreground/10 hover:border-foreground/20"
                      >
                        <span className="text-lg">📷</span>
                        <span className="font-medium text-sm hidden sm:inline">Instagram</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Copyright */}
              <div className="border-t border-foreground/10 mt-8 pt-6 text-center">
                <p className="text-foreground/60 text-sm">
                  © {new Date().getFullYear()} Muhammad Fauzi Al Bukhari. All rights reserved.
                </p>
                <p className="text-foreground/40 text-xs mt-1">
                  Dibuat dengan ❤️ menggunakan Next.js & Tailwind CSS
                </p>
              </div>
            </div>
          </footer>
        )}

        {/* Scroll to Top Button - hanya render di client */}
        {isMounted && isScrolled && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 w-12 h-12 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 z-40"
            aria-label="Scroll to top"
          >
            <span className="text-xl">↑</span>
          </button>
        )}
      </body>
    </html>
  );
}