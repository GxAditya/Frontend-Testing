"use client";

import React from "react";
import Image from "next/image";

// ============================================
// VISUAL DECOMPOSITION NOTES:
// ============================================
// Layout Strategy: The page uses a full-width gradient background with a centered container
// Header: Flexbox row - Logo left, Nav center, Auth buttons right
// Hero: Two-column layout - Text content left (40%), Orbital visualization right (60%)
// Footer: Flexbox row with partner logos evenly distributed

// ============================================
// COMPONENT ISOLATION - Reusable Elements:
// ============================================
// 1. Logo component - Marketteam with icon
// 2. NavLink - Simple text navigation links
// 3. PrimaryButton - Dark pill-shaped button with arrow
// 4. TextButton - Ghost/transparent button (Log In)
// 5. OrbitalAvatar - Circular user images on orbit rings
// 6. AppIcon - Square icons with rounded corners for orbit
// 7. PartnerLogo - Grayscale logo display

// ============================================
// CONTENT EXTRACTION:
// ============================================
// Font: Sans-serif (Inter/system-ui), Bold weights for headlines
// Colors:
//   - Background: Gradient from light peach/beige (#F5E6D3) to purple (#8B5CF6) to dark purple/black
//   - Text Primary: Dark (#1a1a1a) for headings, White for highlighted text
//   - Accent: Purple (#8B5CF6) for "David" badge
//   - Button: Dark (#1a1a1a) with white text
// Spacing: Generous padding (px-8 to px-16), large section gaps

// ============================================
// SELF-CORRECTION PLAN - Complex Visual Elements:
// ============================================
// 1. Gradient Background: Using CSS radial-gradient to create the warm-to-cool
//    transition from peach/beige on left to deep purple on right
// 2. Orbital System: Using absolute positioning with transform rotate and translate
//    to place avatars and icons on concentric circular paths
// 3. Glassmorphism: Using backdrop-blur and semi-transparent backgrounds for the floating dock
// 4. Text Gradient: The "Now Just One Click Away!" text uses white color with subtle shadow

// Marketteam Logo Component
const MarketteamLogo = () => (
  <div className="flex items-center gap-2">
    {/* Logo icon - stylized "M" in a square */}
    <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 12V4L8 9L13 4V12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    <span className="text-lg font-semibold text-gray-900">Marketteam</span>
  </div>
);

// Navigation Link Component
const NavLink = ({ children, href = "#" }: { children: React.ReactNode; href?: string }) => (
  <a
    href={href}
    className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
  >
    {children}
  </a>
);

// Primary Button with arrow
const StartProjectButton = () => (
  <button className="group flex items-center gap-2 bg-[#1a1a1a] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#333] transition-all">
    Start Project
    <svg 
      className="w-4 h-4 group-hover:translate-x-1 transition-transform" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  </button>
);

// Ghost/Transparent Button
const TextButton = ({ children }: { children: React.ReactNode }) => (
  <button className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
    {children}
  </button>
);

// Dark pill button (Join Now)
const JoinNowButton = () => (
  <button className="bg-[#1a1a1a] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#333] transition-colors">
    Join Now
  </button>
);

// Orbital Avatar Component - for user images on the orbit rings
const OrbitalAvatar = ({ 
  src, 
  alt, 
  size = "md",
  className = ""
}: { 
  src: string; 
  alt: string; 
  size?: "sm" | "md" | "lg";
  className?: string;
}) => {
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-12 h-12",
    lg: "w-14 h-14"
  };

  return (
    <div className={`${sizeClasses[size]} rounded-full overflow-hidden border-2 border-white/50 shadow-lg ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={56}
        height={56}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

// App Icon Component - for the square icons on orbit
const AppIcon = ({ 
  icon, 
  bgColor = "bg-blue-500",
  className = "" 
}: { 
  icon: React.ReactNode; 
  bgColor?: string;
  className?: string;
}) => (
  <div className={`w-12 h-12 ${bgColor} rounded-2xl flex items-center justify-center shadow-lg ${className}`}>
    {icon}
  </div>
);

// Partner Logo Component
const PartnerLogo = ({ name, icon }: { name: string; icon: React.ReactNode }) => (
  <div className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
    {icon}
    <span className="text-sm font-medium">{name}</span>
  </div>
);

// Orbital Rings Visualization Component
// SELF-CORRECTION: Using absolute positioning with CSS transforms to create the orbital effect
// The rings are created with border-only circles, and elements are positioned using
// trigonometric placement around the circles
const OrbitalVisualization = () => {
  return (
    <div className="relative w-[500px] h-[500px] flex items-center justify-center">
      {/* Outer orbit ring */}
      <div className="absolute w-[420px] h-[420px] rounded-full border border-white/20" />
      
      {/* Middle orbit ring */}
      <div className="absolute w-[320px] h-[320px] rounded-full border border-white/20" />
      
      {/* Inner orbit ring */}
      <div className="absolute w-[220px] h-[220px] rounded-full border border-white/20" />
      
      {/* Center content - 20k+ Specialists */}
      <div className="absolute flex flex-col items-center justify-center text-white">
        <span className="text-5xl font-bold">20k+</span>
        <span className="text-sm text-white/70 mt-1">Specialists</span>
      </div>

      {/* Orbital Elements - positioned using absolute positioning with rotate transforms */}
      {/* Top avatar */}
      <div className="absolute top-[30px] left-1/2 -translate-x-1/2">
        <OrbitalAvatar 
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" 
          alt="Team member"
          size="sm"
        />
      </div>

      {/* Top-right avatar */}
      <div className="absolute top-[80px] right-[60px]">
        <OrbitalAvatar 
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face" 
          alt="Team member"
          size="md"
        />
      </div>

      {/* Right avatar */}
      <div className="absolute top-1/2 right-[20px] -translate-y-1/2">
        <OrbitalAvatar 
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face" 
          alt="Team member"
          size="md"
        />
      </div>

      {/* Bottom-right avatar */}
      <div className="absolute bottom-[60px] right-[80px]">
        <OrbitalAvatar 
          src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face" 
          alt="Team member"
          size="md"
        />
      </div>

      {/* Bottom avatar */}
      <div className="absolute bottom-[40px] left-1/2 -translate-x-1/2">
        <OrbitalAvatar 
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face" 
          alt="Team member"
          size="md"
        />
      </div>

      {/* Bottom-left avatar */}
      <div className="absolute bottom-[100px] left-[60px]">
        <OrbitalAvatar 
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face" 
          alt="Team member"
          size="sm"
        />
      </div>

      {/* Left avatar */}
      <div className="absolute top-[120px] left-[40px]">
        <OrbitalAvatar 
          src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face" 
          alt="Team member"
          size="sm"
        />
      </div>

      {/* App Icons on orbits */}
      {/* Blue app icon - middle orbit */}
      <div className="absolute top-[100px] left-[130px]">
        <AppIcon 
          bgColor="bg-blue-600"
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          }
        />
      </div>

      {/* Pink app icon - outer orbit right */}
      <div className="absolute top-[180px] right-[50px]">
        <AppIcon 
          bgColor="bg-pink-500"
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          }
        />
      </div>

      {/* Purple app icon - inner orbit bottom */}
      <div className="absolute bottom-[120px] right-[120px]">
        <AppIcon 
          bgColor="bg-purple-600"
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          }
        />
      </div>

      {/* Orange/Red app icon - outer orbit left */}
      <div className="absolute bottom-[180px] left-[80px]">
        <AppIcon 
          bgColor="bg-orange-500"
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          }
        />
      </div>
    </div>
  );
};

// Main Page Component
export default function MarketeamPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 
        SELF-CORRECTION: Background Gradient
        Using a complex radial-gradient to achieve the warm-to-cool transition
        from peach/beige on the left to deep purple on the right side
      */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 20% 30%, rgba(245, 230, 211, 0.9) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(88, 28, 135, 1) 0%, transparent 60%),
            linear-gradient(135deg, #f5e6d3 0%, #d4b8e0 30%, #7c3aed 60%, #1a0b2e 100%)
          `
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-16">
          {/* Logo */}
          <MarketteamLogo />

          {/* Navigation - Center */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink>Your Team</NavLink>
            <NavLink>Solutions</NavLink>
            <NavLink>Blog</NavLink>
            <NavLink>Pricing</NavLink>
          </nav>

          {/* Auth Buttons - Right */}
          <div className="flex items-center gap-4">
            <TextButton>Log In</TextButton>
            <JoinNowButton />
          </div>
        </header>

        {/* Hero Section */}
        <section className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          {/* Left Content */}
          <div className="flex-1 max-w-xl">
            {/* Main Headline */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Unlock Top Marketing Talent You Thought Was Out of Reach –{" "}
              <span className="text-white drop-shadow-md">Now Just One Click Away!</span>
            </h1>

            {/* CTA Button */}
            <div className="mb-8">
              <StartProjectButton />
            </div>

            {/* David Badge - Floating element */}
            {/* 
              SELF-CORRECTION: Using absolute positioning with transform 
              to place the badge in the lower left area with a cursor pointer
            */}
            <div className="relative inline-flex items-center gap-2">
              {/* Cursor pointer SVG */}
              <svg 
                className="w-6 h-6 text-purple-400" 
                fill="currentColor" 
                viewBox="0 0 24 24"
                style={{ transform: 'rotate(-15deg)' }}
              >
                <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 01.35-.15h6.87a.5.5 0 00.35-.85L6.35 2.85a.5.5 0 00-.85.35z" />
              </svg>
              <div className="bg-[#8B5CF6] text-white px-4 py-2 rounded-full text-sm font-medium">
                David
              </div>
            </div>
          </div>

          {/* Right Content - Orbital Visualization */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <OrbitalVisualization />
          </div>
        </section>

        {/* Partner Logos Footer */}
        <footer className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <PartnerLogo 
              name="Dreamure" 
              icon={
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              }
            />
            <PartnerLogo 
              name="SWITCH.WIN" 
              icon={
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="4" />
                </svg>
              }
            />
            <PartnerLogo 
              name="sphere" 
              icon={
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                </svg>
              }
            />
            <PartnerLogo 
              name="PinSpace" 
              icon={
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              }
            />
            <PartnerLogo 
              name="Visionix" 
              icon={
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                </svg>
              }
            />
          </div>
        </footer>
      </div>

    </div>
  );
}
