"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

// Floating Dock Navigation Component
const FloatingDock = () => (
  <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
    <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md rounded-full px-4 py-3 shadow-xl border border-gray-200">
      <Link
        href="/"
        className="flex flex-col items-center gap-1 px-3 py-1 rounded-lg hover:bg-gray-100 transition-colors"
      >
        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span className="text-[10px] font-medium text-gray-600">Home</span>
      </Link>
      
      <div className="w-px h-8 bg-gray-300" />
      
      <Link
        href="/business-consulting"
        className="flex flex-col items-center gap-1 px-3 py-1 rounded-lg hover:bg-purple-50 transition-colors group"
      >
        <svg className="w-5 h-5 text-purple-600 group-hover:text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <span className="text-[10px] font-medium text-purple-600 group-hover:text-purple-700">Consulting</span>
      </Link>

      <div className="w-px h-8 bg-gray-300" />
      
      <Link
        href="/crypto-banking"
        className="flex flex-col items-center gap-1 px-3 py-1 rounded-lg hover:bg-blue-50 transition-colors group"
      >
        <svg className="w-5 h-5 text-blue-600 group-hover:text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="text-[10px] font-medium text-blue-600 group-hover:text-blue-700">Crypto</span>
      </Link>

      <div className="w-px h-8 bg-gray-300" />
      
      <Link
        href="/digital-agency"
        className="flex flex-col items-center gap-1 px-3 py-1 rounded-lg hover:bg-violet-50 transition-colors group"
      >
        <svg className="w-5 h-5 text-violet-600 group-hover:text-violet-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <span className="text-[10px] font-medium text-violet-600 group-hover:text-violet-700">Agency</span>
      </Link>
    </div>
  </div>
);

// ============================================
// VISUAL DECOMPOSITION ANALYSIS
// ============================================
//
// SECTION 1: HEADER (Navigation)
// - Layout: Flexbox with space-between
// - Left: Logo "Advize" with gradient icon
// - Center: Navigation links (Home, Pages, Portfolio, Blogs, Contacts)
// - Right: Purple "Register" button with rounded corners
// - Background: White
//
// SECTION 2: HERO SECTION
// - Layout: Two-column grid (60% text, 40% image)
// - Left: Large headline, subtext, CTA buttons
// - Right: Woman image with purple decorative shape behind
// - Floating elements: "100+ success client" badge, response rate indicator
// - Using absolute positioning for overlay badges
//
// SECTION 3: TRUSTED COMPANIES
// - Layout: Horizontal flex row with centered logos
// - 7 company logos evenly spaced
// - Light gray background
//
// SECTION 4: SERVICES SECTION
// - Layout: Complex grid with center image
// - 4 service cards positioned around a central person image
// - Cards have icons, titles, and descriptions
// - Center image has purple circular background
// ============================================

// Logo Component - "Advize" with gradient triangle icon
const Logo = () => (
  <div className="flex items-center gap-2">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      <path d="M12 4L20 18H4L12 4Z" fill="url(#logoGradient)" />
    </svg>
    <span className="text-xl font-bold text-gray-900">Advize</span>
  </div>
);

// Navigation Link Component
const NavLink = ({ children, href = "#", active = false }: { children: React.ReactNode; href?: string; active?: boolean }) => (
  <Link
    href={href}
    className={`text-sm font-medium transition-colors ${
      active ? "text-purple-600" : "text-gray-600 hover:text-gray-900"
    }`}
  >
    {children}
  </Link>
);

// Primary Button - Purple with rounded corners
const PrimaryButton = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <button
    className={`px-6 py-2.5 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-colors ${className}`}
  >
    {children}
  </button>
);

// Secondary Button - Yellow circular with icon
const IconButton = ({ children, label }: { children: React.ReactNode; label: string }) => (
  <button className="flex items-center gap-2 group">
    <span className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center group-hover:bg-yellow-500 transition-colors">
      {children}
    </span>
    <span className="text-sm font-medium text-gray-700">{label}</span>
  </button>
);

// Service Card Component
const ServiceCard = ({
  icon,
  title,
  description,
  position,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) => {
  const positionClasses = {
    "top-left": "md:col-start-1 md:row-start-1",
    "top-right": "md:col-start-3 md:row-start-1",
    "bottom-left": "md:col-start-1 md:row-start-2",
    "bottom-right": "md:col-start-3 md:row-start-2",
  };

  return (
    <div
      className={`bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow ${positionClasses[position]}`}
    >
      <div className="w-12 h-12 mb-4 text-purple-600">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
};

// Company Logo Placeholder
const CompanyLogo = ({ name, color }: { name: string; color: string }) => (
  <div className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" stroke={color} strokeWidth="2" fill="none" />
      <path d="M10 16L14 20L22 12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span className="text-sm font-medium text-gray-600">{name}</span>
  </div>
);

// Icons
const PhoneIcon = () => (
  <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const BusinessConsultingIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="8" y="12" width="32" height="24" rx="2" />
    <path d="M16 20h4M16 28h12" strokeLinecap="round" />
    <circle cx="32" cy="22" r="4" />
    <path d="M28 32l4-6 4 6" />
  </svg>
);

const CreativeDevelopmentIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="24" cy="24" r="8" />
    <path d="M24 8v4M24 36v4M8 24h4M36 24h4" strokeLinecap="round" />
    <circle cx="24" cy="24" r="12" strokeDasharray="4 4" />
  </svg>
);

const EcommerceIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 16h24l-2 16H14L12 16z" />
    <path d="M18 16v-4a6 6 0 0112 0v4" />
    <circle cx="20" cy="38" r="2" />
    <circle cx="28" cy="38" r="2" />
  </svg>
);

export default function BusinessConsultingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ============================================
          HEADER SECTION
          Layout: Flexbox with justify-between
          ============================================ */}
      <header className="w-full px-6 lg:px-12 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Logo />

          {/* Navigation - Center */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink href="#" active>
              Home
            </NavLink>
            <NavLink href="#">Pages</NavLink>
            <NavLink href="#">Portfolio</NavLink>
            <NavLink href="#">Blogs</NavLink>
            <NavLink href="#">Contacts</NavLink>
          </nav>

          {/* CTA Button */}
          <PrimaryButton>Register</PrimaryButton>
        </div>
      </header>

      {/* ============================================
          HERO SECTION
          Layout: CSS Grid with 2 columns
          Left: Text content (headline, description, CTAs)
          Right: Hero image with decorative purple shape
          ============================================ */}
      <section className="w-full px-6 lg:px-12 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                How To Easily Start Your Online Business.
              </h1>
              <p className="text-gray-500 text-base lg:text-lg max-w-lg">
                Unleash your business transforming dreams into reality through expert guidance and cutting-edge tools.
                Join the journey to success today!
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <PrimaryButton className="px-8">Discover Now</PrimaryButton>
                <IconButton label="Call for Consulting">
                  <PhoneIcon />
                </IconButton>
              </div>
            </div>

            {/* Right Column - Hero Image with Decorative Elements */}
            <div className="relative">
              {/* Purple decorative shape behind image */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[90%] bg-purple-600 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] -z-10" />
              
              {/* Main hero image - Woman with pink hoodie */}
              <div className="relative z-10">
                <Image
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=700&fit=crop&crop=faces"
                  alt="Business consultant"
                  width={500}
                  height={600}
                  className="mx-auto object-contain"
                  priority
                />
              </div>

              {/* Floating badge - 100+ success client */}
              {/* Using absolute positioning for the overlay badge to match the top-right alignment in the source image */}
              <div className="absolute top-8 right-0 bg-white rounded-xl px-4 py-2 shadow-lg flex items-center gap-2">
                <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-gray-700">100+ success client</span>
              </div>

              {/* Response rate indicator */}
              <div className="absolute top-1/4 left-0 bg-white rounded-xl px-3 py-2 shadow-lg">
                <div className="flex gap-0.5 mb-1">
                  {[...Array(7)].map((_, i) => (
                    <div key={i} className={`w-1 h-4 rounded-full ${i < 5 ? "bg-yellow-400" : "bg-gray-200"}`} />
                  ))}
                </div>
                <span className="text-[10px] text-gray-500">Response rate</span>
              </div>

              {/* Floating decorative elements */}
              <div className="absolute bottom-20 left-0 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <div className="absolute bottom-8 right-8 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          TRUSTED COMPANIES SECTION
          Layout: Flexbox row with justify-around
          7 company logos evenly distributed
          ============================================ */}
      <section className="w-full px-6 lg:px-12 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-lg font-semibold text-gray-900 mb-8">Trusted By Top 10+ Companies</h2>
          <div className="flex flex-wrap items-center justify-between gap-8">
            <CompanyLogo name="company" color="#3B82F6" />
            <CompanyLogo name="KPCapital" color="#EF4444" />
            <CompanyLogo name="A" color="#3B82F6" />
            <CompanyLogo name="company" color="#3B82F6" />
            <CompanyLogo name="KPCapital" color="#EF4444" />
            <CompanyLogo name="A" color="#3B82F6" />
            <CompanyLogo name="company" color="#F97316" />
          </div>
        </div>
      </section>

      {/* ============================================
          SERVICES SECTION
          Layout: CSS Grid with 3 columns
          Center: Large image with purple circular background
          Corners: 4 service cards positioned around center
          ============================================ */}
      <section className="w-full px-6 lg:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-sm text-gray-500 mb-2">We Providing</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Expert Consulting Service</h2>
          </div>

          {/* Services Grid with Center Image */}
          <div className="grid md:grid-cols-3 gap-6 items-center">
            {/* Top Left Card */}
            <ServiceCard
              icon={<BusinessConsultingIcon />}
              title="Business Consulting"
              description="Unleash your business transforming dreams into reality through expert guidance and cutting-edge tools."
              position="top-left"
            />

            {/* Top Right Card */}
            <ServiceCard
              icon={<CreativeDevelopmentIcon />}
              title="Creative Development"
              description="Unleash your business transforming dreams into reality through expert guidance and cutting-edge tools."
              position="top-right"
            />

            {/* Center Image with Purple Background */}
            <div className="md:col-start-2 md:row-start-1 md:row-span-2 relative flex items-center justify-center py-8">
              {/* Purple circular background */}
              <div className="absolute w-[280px] h-[280px] lg:w-[320px] lg:h-[320px] bg-purple-600 rounded-full -z-10" />
              
              {/* Center person image */}
              <Image
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&crop=faces"
                alt="Business expert"
                width={300}
                height={400}
                className="object-contain relative z-10"
              />
            </div>

            {/* Bottom Left Card */}
            <ServiceCard
              icon={<EcommerceIcon />}
              title="E-commerce Solutions"
              description="Unleash your business transforming dreams into reality through expert guidance and cutting-edge tools."
              position="bottom-left"
            />

            {/* Bottom Right Card */}
            <ServiceCard
              icon={<EcommerceIcon />}
              title="E-commerce Solutions"
              description="Unleash your business transforming dreams into reality through expert guidance and cutting-edge tools."
              position="bottom-right"
            />
          </div>
        </div>
      </section>
      
    </div>
  );
}
