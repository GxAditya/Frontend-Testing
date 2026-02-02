"use client";

import React from "react";
import Image from "next/image";

// ============================================
// VISUAL DECOMPOSITION ANALYSIS
// ============================================
//
// SECTION 1: HEADER (Navigation)
// - Layout: Flexbox with space-between, items-center
// - Left: Logo - stylized "S" icon in black rounded square
// - Center: Navigation links (Services dropdown, Case studies, Testimonials, About)
// - Right: "Sign up" button - black background, white text, rounded-full
// - Background: White/Light gray (#F8F9FA)
// - Padding: px-8 to px-12
//
// SECTION 2: HERO SECTION
// - Layout: Centered flex column, text-center
// - Headline: Large bold serif font "We turn ideas into products people love"
// - Subtext: Gray text describing services (branding, ui/ux, development)
// - CTA Button: Purple/violet rounded-full button "Start a Project"
// - Decorative: Small sparkle/star icon near button (purple lines)
// - Background: White with subtle gradient
//
// SECTION 3: IMAGE SHOWCASE SECTION
// - Layout: Relative container with overlapping floating cards
// - Main Image: Three men collaborating around laptop (office setting)
// - Floating Card 1 (Top-left): "Branding" with curved arrow pointing to image
// - Floating Card 2 (Top-right): "UI/UX Design" with colorful gradient circles
// - Play Button: Centered on image, purple circle with white play icon
// - Curved arrows connecting cards to main image
// - Background: White with soft purple/pink gradient overlay at top
//
// ============================================
// COMPONENT ISOLATION
// ============================================
//
// Reusable Components:
// 1. Logo - Black rounded square with white "S" curve
// 2. NavLink - Text link with hover state
// 3. Button - Primary (black rounded-full), CTA (purple rounded-full)
// 4. FloatingCard - White card with shadow, text label
// 5. PlayButton - Purple circle with play icon
// 6. SparkleIcon - Decorative purple lines near CTA
// 7. CurvedArrow - SVG arrow for connecting elements
//
// ============================================
// CONTENT EXTRACTION
// ============================================
//
// Navigation:
// - Logo: Stylized "S" in black square
// - Links: "Services" (with dropdown chevron), "Case studies", "Testimonials", "About"
// - CTA: "Sign up"
//
// Hero:
// - Headline: "We turn ideas into products people love"
// - Subtext: "We deliver branding, ui/ux, and development solutions that solve real problems, enhance user experiences, and drive meaningful business growth."
// - CTA: "Start a Project"
//
// Floating Cards:
// - Card 1: "Branding"
// - Card 2: "UI/UX Design"
//
// ============================================
// COLOR SCHEME
// ============================================
// Background: #F8F9FA (light gray-white)
// Primary Text: #111111 (black)
// Secondary Text: #6B7280 (gray)
// Primary Button: #111111 (black)
// CTA Button: #7C3AED (violet/purple)
// Card Background: #FFFFFF (white)
// Card Shadow: rgba(0,0,0,0.08)
// Accent: #A78BFA (light purple for sparkles)
// Gradient circles: Pink (#F472B6), Yellow (#FBBF24), Blue (#60A5FA), Green (#34D399)
//
// ============================================
// TYPOGRAPHY
// ============================================
// Headline: Serif font (Playfair Display or similar), 48-56px, font-weight 700
// Body: Sans-serif (Inter), 16px, font-weight 400, line-height 1.6
// Navigation: Sans-serif, 14-15px, font-weight 500
// Buttons: Sans-serif, 14-15px, font-weight 500
//
// ============================================
// SELF-CORRECTION PLAN
// ============================================
// 1. Using flexbox for header with justify-between for proper alignment
// 2. Using absolute positioning for floating cards to overlay on the image section
// 3. Using SVG for curved arrows to match the organic curved style
// 4. Using CSS gradients for the soft background effect behind hero
// 5. Using backdrop-blur and shadow for floating cards to create depth
// 6. Using negative margins and z-index to layer elements correctly
//

// Logo Component - Stylized "S" in black rounded square
const Logo = () => (
  <div className="flex items-center">
    <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M8 6C8 6 6 6 6 8C6 10 8 10 8 10L14 10C14 10 16 10 16 12C16 14 14 14 14 14L10 14"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 18C16 18 18 18 18 16C18 14 16 14 16 14L10 14C10 14 8 14 8 12C8 10 10 10 10 10L14 10"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  </div>
);

// Navigation Link Component
const NavLink = ({ children, hasDropdown = false }: { children: React.ReactNode; hasDropdown?: boolean }) => (
  <a
    href="#"
    className="flex items-center gap-1 text-[15px] font-medium text-gray-700 hover:text-black transition-colors"
  >
    {children}
    {hasDropdown && (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    )}
  </a>
);

// Sign Up Button Component
const SignUpButton = () => (
  <button className="px-5 py-2.5 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors">
    Sign up
  </button>
);

// CTA Button Component (Purple)
const CTAButton = ({ children }: { children: React.ReactNode }) => (
  <button className="px-8 py-3.5 bg-violet-600 text-white text-[15px] font-medium rounded-full hover:bg-violet-700 transition-colors shadow-lg shadow-violet-200">
    {children}
  </button>
);

// Sparkle Icon Component (decorative lines near CTA)
const SparkleIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -left-10 top-1/2 -translate-y-1/2">
    <path d="M8 8L12 12" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" />
    <path d="M4 16H10" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" />
    <path d="M8 24L12 20" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Curved Arrow Component (left arrow pointing right)
const CurvedArrowLeft = () => (
  <svg width="80" height="40" viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -right-16 top-1/2 -translate-y-1/2">
    <path
      d="M0 20C20 20 30 5 50 5C65 5 70 15 70 20"
      stroke="#374151"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M65 15L70 20L65 25"
      stroke="#374151"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

// Curved Arrow Component (right arrow pointing down-left)
const CurvedArrowRight = () => (
  <svg width="60" height="80" viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -left-12 top-full mt-2">
    <path
      d="M30 0C30 20 45 30 45 50C45 65 35 70 30 70"
      stroke="#374151"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M25 65L30 70L35 65"
      stroke="#374151"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

// Floating Card Component
const FloatingCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-2xl shadow-xl shadow-gray-200/50 px-6 py-4 ${className}`}>
    {children}
  </div>
);

// Play Button Component
const PlayButton = () => (
  <button className="w-16 h-16 bg-violet-500 rounded-full flex items-center justify-center hover:bg-violet-600 transition-colors shadow-lg shadow-violet-300">
    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  </button>
);

// Colorful Circles Component for UI/UX Design card
const ColorfulCircles = () => (
  <div className="flex items-center gap-1.5 mb-3">
    <div className="w-8 h-8 rounded-full bg-pink-400/80" />
    <div className="w-8 h-8 rounded-full bg-yellow-400/80 -ml-4" />
    <div className="w-8 h-8 rounded-full bg-blue-400/80 -ml-4" />
    <div className="w-8 h-8 rounded-full bg-green-400/80 -ml-4" />
  </div>
);

export default function DigitalAgency() {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* ============================================
          HEADER SECTION
          Using flexbox with justify-between for proper alignment
          ============================================ */}
      <header className="flex items-center justify-between px-8 lg:px-16 py-5">
        {/* Logo */}
        <Logo />

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink hasDropdown>Services</NavLink>
          <NavLink>Case studies</NavLink>
          <NavLink>Testimonials</NavLink>
          <NavLink>About</NavLink>
        </nav>

        {/* CTA Button */}
        <SignUpButton />
      </header>

      {/* ============================================
          HERO SECTION
          Centered flex column with gradient background
          ============================================ */}
      <section className="relative pt-12 pb-8 px-4">
        {/* Soft gradient background effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-violet-50/50 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative max-w-4xl mx-auto text-center">
          {/* Main Headline - Using serif font for elegance */}
          <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-black leading-[1.15] mb-6" style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}>
            We turn ideas into<br />
            products people love
          </h1>

          {/* Subtext */}
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            We deliver branding, ui/ux, and development solutions that solve real problems,<br className="hidden md:block" />
            enhance user experiences, and drive meaningful business growth.
          </p>

          {/* CTA Button with Sparkle */}
          <div className="relative inline-block">
            <SparkleIcon />
            <CTAButton>Start a Project</CTAButton>
          </div>
        </div>
      </section>

      {/* ============================================
          IMAGE SHOWCASE SECTION
          Using relative positioning with absolute floating cards
          ============================================ */}
      <section className="relative px-4 pb-20 pt-8">
        <div className="max-w-6xl mx-auto">
          {/* Floating Card - Branding (Top Left) 
              Using absolute positioning to overlay on the image section */}
          <div className="absolute left-4 lg:left-20 top-20 z-20">
            <FloatingCard className="relative">
              <span className="text-lg font-semibold text-gray-900">Branding</span>
              <CurvedArrowLeft />
            </FloatingCard>
          </div>

          {/* Floating Card - UI/UX Design (Top Right)
              Using absolute positioning with z-index for layering */}
          <div className="absolute right-4 lg:right-20 top-16 z-20">
            <FloatingCard className="relative min-w-[140px]">
              <ColorfulCircles />
              <span className="text-lg font-semibold text-gray-900">UI/UX Design</span>
              <CurvedArrowRight />
            </FloatingCard>
          </div>

          {/* Main Image Container
              Using rounded corners and overflow hidden for clean edges */}
          <div className="relative mt-16 mx-auto max-w-4xl">
            <div className="relative rounded-3xl overflow-hidden bg-gray-100">
              {/* Placeholder for the team collaboration image
                  Using a gradient background as placeholder since we don't have the exact image */}
              <div className="aspect-[16/10] bg-gradient-to-br from-gray-100 to-gray-200 relative">
                {/* Simulating the three men around laptop image with a placeholder */}
                <Image
                  src="/mountain-hero.jpg"
                  alt="Team collaborating on a project"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Overlay to make it look like an office scene */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>

              {/* Play Button - Centered on image
                  Using absolute positioning with transform for perfect centering */}
              <div className="absolute inset-0 flex items-center justify-center">
                <PlayButton />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
