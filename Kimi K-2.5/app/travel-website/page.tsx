"use client";

import React from "react";
import Image from "next/image";

// Search icon as inline SVG to avoid external dependency
const SearchIcon = () => (
  <svg
    className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

// ============================================
// VISUAL DECOMPOSITION ANALYSIS:
// ============================================
// Main Sections:
// 1. Header/Navbar - Flexbox layout, logo left, nav center, CTA button right
// 2. Hero Section - Full-width background image with gradient overlay, centered content
// 3. Destination Cards - 3-column grid with overlapping card design
// 4. Stats Section - 4-column grid with large numbers and labels
//
// Layout Strategy:
// - Header: Flexbox with justify-between
// - Hero: Flexbox column, centered, with background image
// - Cards: CSS Grid with specific overlapping positioning
// - Stats: CSS Grid 4 columns
// ============================================

// ============================================
// COMPONENT ISOLATION - Reusable Elements:
// ============================================
// 1. Logo - Script/cursive font "Wonderly"
// 2. NavLink - Simple text links with hover states
// 3. Primary Button - White background, rounded-lg, with shadow
// 4. Search Input - White background, rounded-full, with icon
// 5. Search Button - Orange (#F97316) background, white text
// 6. Destination Card - Image with rounded corners, location label
// 7. Stat Item - Large number + descriptive label
// ============================================

// ============================================
// CONTENT EXTRACTION:
// ============================================
// Logo: "Wonderly" - Script/cursive font, white color
// Nav Items: Home, Destinations, Tours, Contact
// CTA Button: "Explore"
// Hero Title: "EXPLORE THE WORLD" - Bold, uppercase, white, large
// Hero Subtitle: "Explore stunning destinations that transform every journey into unforgettable memories you will cherish forever." - White, regular weight
// Search Placeholder: "Search destinations..."
// Search Button: "Search"
// Destination 1: "Copacabana, Brazil"
// Destination 2: "Cinque Terre, Italy"
// Stats: "4K+" / "Happy travelers", "2K+" / "Flights booked", "1K+" / "Tours organized", "3K+" / "Hotel stays"
//
// COLOR SCHEME:
// - Primary Orange: #F97316 (search button)
// - White: #FFFFFF (text, backgrounds)
// - Dark Text: #1F2937 (stats numbers)
// - Gray Text: #6B7280 (stats labels)
// - Background: Light gray/off-white #F5F5F5
// - Hero Overlay: Gradient from transparent to semi-transparent orange/peach
//
// TYPOGRAPHY:
// - Logo: Cursive/script font (Pacifico or similar)
// - Nav: Sans-serif, medium weight, ~14px
// - Hero Title: Sans-serif, bold/extrabold, uppercase, ~48-56px
// - Hero Subtitle: Sans-serif, regular, ~16px
// - Stats Numbers: Sans-serif, bold, ~32-36px
// - Stats Labels: Sans-serif, regular, ~14px
// ============================================

// Logo Component - Script/cursive style font
const Logo = () => (
  <div className="text-2xl text-white tracking-wide" style={{ fontFamily: "'Brush Script MT', 'Segoe Script', cursive" }}>
    Wonderly
  </div>
);

// Navigation Link Component
const NavLink = ({ children, href = "#" }: { children: React.ReactNode; href?: string }) => (
  <a
    href={href}
    className="text-white/90 hover:text-white text-[15px] font-medium transition-colors duration-200"
  >
    {children}
  </a>
);

// Primary Button (CTA)
const PrimaryButton = ({ children }: { children: React.ReactNode }) => (
  <button className="bg-white text-gray-900 px-6 py-2.5 rounded-lg text-[15px] font-semibold shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all duration-200">
    {children}
  </button>
);

// Search Button (Orange)
const SearchButton = ({ children }: { children: React.ReactNode }) => (
  <button className="bg-[#F97316] hover:bg-[#EA580C] text-white px-8 py-3 rounded-r-xl text-[15px] font-medium transition-colors duration-200">
    {children}
  </button>
);

// Destination Card Component
// SELF-CORRECTION: Using relative positioning with negative margins to create
// the overlapping effect seen in the design where cards extend beyond hero section
const DestinationCard = ({
  imageSrc,
  location,
  className = "",
}: {
  imageSrc: string;
  location: string;
  className?: string;
}) => (
  <div className={`relative group ${className}`}>
    {/* Image Container with rounded corners */}
    <div className="relative w-full h-[220px] rounded-2xl overflow-hidden shadow-lg">
      <Image
        src={imageSrc}
        alt={location}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {/* Subtle gradient overlay at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
    </div>
    {/* Location Label - positioned at bottom right with white background */}
    <div className="absolute -bottom-3 right-4 bg-white px-4 py-2 rounded-lg shadow-md">
      <span className="text-gray-800 text-sm font-medium">{location}</span>
    </div>
  </div>
);

// Stat Item Component
const StatItem = ({ number, label }: { number: string; label: string }) => (
  <div className="flex flex-col items-center text-center">
    <span className="text-[32px] font-bold text-gray-900">{number}</span>
    <span className="text-[15px] text-gray-500 mt-1">{label}</span>
  </div>
);

// ============================================
// MAIN PAGE COMPONENT
// ============================================
export default function TravelWebsite() {
  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* ============================================
          HERO SECTION
          Layout: Full-width container with background image
          Strategy: Using relative positioning for background,
          flexbox column for centered content
      ============================================ */}
      <div className="relative mx-4 sm:mx-6 lg:mx-8 mt-4 sm:mt-6 rounded-3xl overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0">
          <Image
            src="/mountain-hero.jpg"
            alt="Mountain landscape at sunset"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient overlay - peachy/orange tint matching the design */}
          <div 
            className="absolute inset-0"
            style={{
              background: `linear-gradient(
                135deg,
                rgba(251, 146, 60, 0.4) 0%,
                rgba(249, 115, 22, 0.3) 50%,
                rgba(194, 65, 12, 0.4) 100%
              )`
            }}
          />
        </div>

        {/* Header/Navbar */}
        <header className="relative z-10 flex items-center justify-between px-6 sm:px-10 lg:px-16 py-5">
          {/* Logo */}
          <Logo />

          {/* Navigation Links - Hidden on mobile */}
          <nav className="hidden md:flex items-center gap-10">
            <NavLink href="#">Home</NavLink>
            <NavLink href="#">Destinations</NavLink>
            <NavLink href="#">Tours</NavLink>
            <NavLink href="#">Contact</NavLink>
          </nav>

          {/* CTA Button */}
          <PrimaryButton>Explore</PrimaryButton>
        </header>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 pt-16 pb-48 sm:pt-20 sm:pb-56">
          {/* Main Title */}
          <h1 className="text-white text-4xl sm:text-5xl lg:text-[56px] font-bold uppercase tracking-wide mb-6">
            Explore the World
          </h1>

          {/* Subtitle */}
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mb-10 leading-relaxed">
            Explore stunning destinations that transform every journey into unforgettable
            memories you will cherish forever.
          </p>

          {/* Search Bar */}
          <div className="flex w-full max-w-xl bg-white rounded-xl shadow-xl overflow-hidden">
            <div className="flex items-center flex-1 px-5 py-3">
              <SearchIcon />
              <input
                type="text"
                placeholder="Search destinations..."
                className="flex-1 text-gray-700 placeholder-gray-400 text-[15px] outline-none bg-transparent"
              />
            </div>
            <SearchButton>Search</SearchButton>
          </div>
        </div>
      </div>

      {/* ============================================
          DESTINATION CARDS SECTION
          Layout: 3-column grid with overlapping positioning
          Strategy: Using negative margin-top to overlap hero,
          grid layout for card arrangement
          SELF-CORRECTION: Cards overlap the hero section by using
          negative margin-top. The first card is larger (spans full height)
          while the other two are stacked.
      ============================================ */}
      <div className="relative z-20 px-4 sm:px-6 lg:px-8 -mt-32 sm:-mt-36 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* First Card - Larger, full height */}
            <DestinationCard
              imageSrc="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=800&fit=crop"
              location="Swiss Alps, Switzerland"
              className="md:row-span-1"
            />

            {/* Second Card */}
            <DestinationCard
              imageSrc="https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=600&h=400&fit=crop"
              location="Copacabana, Brazil"
            />

            {/* Third Card */}
            <DestinationCard
              imageSrc="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=600&h=400&fit=crop"
              location="Cinque Terre, Italy"
            />
          </div>
        </div>
      </div>

      {/* ============================================
          STATS SECTION
          Layout: 4-column grid
          Strategy: Simple grid with equal columns,
          centered content in each cell
      ============================================ */}
      <section className="bg-[#F5F5F5] py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <StatItem number="4K+" label="Happy travelers" />
            <StatItem number="2K+" label="Flights booked" />
            <StatItem number="1K+" label="Tours organized" />
            <StatItem number="3K+" label="Hotel stays" />
          </div>
        </div>
      </section>

    </div>
  );
}
