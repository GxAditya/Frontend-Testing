"use client";

import React from "react";
import Image from "next/image";

// Diagonal stripe pattern component
const DiagonalStripes = ({ className = "" }: { className?: string }) => (
  <div
    className={`h-3 w-full ${className}`}
    style={{
      background: `repeating-linear-gradient(
        -45deg,
        transparent,
        transparent 2px,
        #1a1a1a 2px,
        #1a1a1a 4px
      )`,
    }}
  />
);

// Logo component - stylized infinity/link symbol
const Logo = () => (
  <svg
    width="40"
    height="24"
    viewBox="0 0 40 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-black"
  >
    <path
      d="M8 4C8 4 4 4 4 8C4 12 8 12 8 12L16 12C16 12 20 12 20 8C20 4 16 4 16 4L8 4Z"
      stroke="currentColor"
      strokeWidth="2.5"
      fill="none"
    />
    <path
      d="M24 12C24 12 20 12 20 16C20 20 24 20 24 20L32 20C32 20 36 20 36 16C36 12 32 12 32 12L24 12Z"
      stroke="currentColor"
      strokeWidth="2.5"
      fill="none"
    />
    <path
      d="M14 12L26 12"
      stroke="currentColor"
      strokeWidth="2.5"
    />
  </svg>
);

// Navigation link component
const NavLink = ({ children }: { children: React.ReactNode }) => (
  <a
    href="#"
    className="text-sm font-medium text-gray-800 hover:text-black transition-colors"
  >
    {children}
  </a>
);

// Primary button component
const PrimaryButton = ({ children }: { children: React.ReactNode }) => (
  <button
    className="px-5 py-2 bg-[#2a2a2a] text-white text-sm font-medium border border-white/20 hover:bg-[#1a1a1a] transition-colors"
    style={{
      boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.1)",
    }}
  >
    {children}
  </button>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f0f0f0]">
      {/* Main container - full width */}
      <div className="w-full bg-[#f0f0f0]">
        {/* Header */}
        <header className="border-b border-gray-400">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Logo />
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <NavLink>Research</NavLink>
              <NavLink>Team</NavLink>
              <NavLink>Connect</NavLink>
              <NavLink>Documentation</NavLink>
            </nav>

            {/* CTA Button */}
            <div className="flex-shrink-0">
              <PrimaryButton>Enter App</PrimaryButton>
            </div>
          </div>

          {/* Diagonal stripe border */}
          <DiagonalStripes />
        </header>

        {/* Hero Section */}
        <section className="relative border-b border-gray-400">
          {/* Vertical grid lines background */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `repeating-linear-gradient(
                90deg,
                transparent,
                transparent 140px,
                rgba(0,0,0,0.03) 140px,
                rgba(0,0,0,0.03) 141px
              )`,
            }}
          />

          <div className="relative px-6 py-16 md:py-20 lg:py-24 text-center">
            <h1 className="text-3xl md:text-4xl lg:text-[42px] font-[var(--font-playfair)] font-normal text-black leading-tight mb-4">
              The Fastest Way to Invest<br className="hidden md:block" />{" "}
              in AI&apos;s Future
            </h1>

            <p className="text-sm text-gray-500 max-w-lg mx-auto mb-8 leading-relaxed">
              The fastest way to access high-growth AI opportunities without complexity.
              <br className="hidden md:block" />
              Invest in cutting-edge artificial intelligence projects through a streamlined.
            </p>

            <PrimaryButton>Enter App</PrimaryButton>
          </div>
        </section>

        {/* Hero Image Section */}
        <section className="border-b border-gray-400">
          <div className="relative w-full aspect-[21/9] overflow-hidden">
            <Image
              src="/mountain-hero.jpg"
              alt="Snow-capped mountain landscape"
              fill
              className="object-cover"
              priority
            />
            {/* Fallback gradient if image doesn't load */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#87CEEB] via-[#4682B4] to-[#2F4F4F] -z-10" />
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-b border-gray-400">
          {/* Top diagonal stripe */}
          <DiagonalStripes />

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-400">
            {/* Stat 1 */}
            <div className="px-6 py-5">
              <div className="text-xl md:text-2xl font-semibold text-black mb-1">
                $3M+
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-wide">
                Total Assets Managed
              </div>
            </div>

            {/* Stat 2 */}
            <div className="px-6 py-5">
              <div className="text-xl md:text-2xl font-semibold text-black mb-1">
                1000+
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-wide">
                Active Investors
              </div>
            </div>

            {/* Stat 3 */}
            <div className="px-6 py-5">
              <div className="text-xl md:text-2xl font-semibold text-black mb-1">
                150+
              </div>
              <div className="text-xs text-gray-500 uppercase tracking-wide">
                Compatible Subnets
              </div>
            </div>
          </div>

          {/* Bottom diagonal stripe */}
          <DiagonalStripes />
        </section>
      </div>
    </div>
  );
}
