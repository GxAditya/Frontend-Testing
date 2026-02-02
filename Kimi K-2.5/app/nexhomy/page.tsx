"use client";

import React from "react";
import Image from "next/image";

// Nexhomy Logo Component - Infinity/link symbol
const NexhomyLogo = () => (
  <div className="flex items-center gap-2">
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-black"
    >
      {/* Infinity/link chain icon */}
      <path
        d="M7 10C7 10 4 10 4 13C4 16 7 16 7 16L12 16C12 16 15 16 15 13C15 10 12 10 12 10L7 10Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M16 16C16 16 13 16 13 19C13 22 16 22 16 22L21 22C21 22 24 22 24 19C24 16 21 16 21 16L16 16Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M11 16L17 16"
        stroke="currentColor"
        strokeWidth="2"
      />
      {/* Small decorative dots */}
      <circle cx="6" cy="6" r="2" fill="currentColor" />
      <circle cx="22" cy="6" r="2" fill="currentColor" />
    </svg>
    <span className="text-lg font-semibold text-black">Nexhomy</span>
  </div>
);

// Navigation Link Component
const NavLink = ({ children }: { children: React.ReactNode }) => (
  <a
    href="#"
    className="text-sm font-medium text-gray-800 hover:text-black transition-colors"
  >
    {children}
  </a>
);

// Contact Button - Black pill button
const ContactButton = () => (
  <button className="px-6 py-2.5 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors">
    Contact
  </button>
);

// Hero CTA Button - Yellow pill button
const HeroButton = () => (
  <button className="px-8 py-3 bg-[#F5D900] text-black text-sm font-semibold rounded-full hover:bg-[#E5C900] transition-colors shadow-lg">
    Explore Property
  </button>
);

// Search Select Component
const SearchSelect = ({ 
  icon, 
  label, 
  placeholder 
}: { 
  icon: React.ReactNode; 
  label: string; 
  placeholder: string;
}) => (
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-gray-800">{label}</label>
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
        {icon}
      </div>
      <select className="w-full pl-10 pr-10 py-3 bg-gray-100 border-0 rounded-lg text-sm text-gray-600 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-200">
        <option value="">{placeholder}</option>
        <option value="option1">Option 1</option>
        <option value="option2">Option 2</option>
      </select>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  </div>
);

// Search Button Component
const SearchButton = () => (
  <button className="px-8 py-3 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
    Search
  </button>
);

export default function NexhomyPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[85vh]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/nexhomy-hero.jpg"
            alt="White house with dark roof against cloudy sky"
            fill
            className="object-cover"
            priority
          />
          {/* Fallback gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-300 via-gray-400 to-gray-500 -z-10" />
        </div>

        {/* Header/Navbar */}
        <header className="relative z-10 flex items-center justify-between px-8 lg:px-16 py-6">
          {/* Logo */}
          <NexhomyLogo />

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink>Property list</NavLink>
            <NavLink>Our Agent</NavLink>
            <NavLink>About us</NavLink>
            <NavLink>Blogs</NavLink>
          </nav>

          {/* Contact Button */}
          <ContactButton />
        </header>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-20 pb-48">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 drop-shadow-lg">
            Buy, Rent or Sell<br />Property
          </h1>
          <HeroButton />
        </div>

        {/* Search Form - Overlapping Hero */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-5xl px-4 z-20">
          <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8">
            <h2 className="text-xl font-semibold text-black mb-6">Find your perfect place!</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              {/* Location Select */}
              <SearchSelect
                label="Location"
                placeholder="Location"
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                }
              />

              {/* Property Type Select */}
              <SearchSelect
                label="Property type"
                placeholder="Apartment name"
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                }
              />

              {/* Price Select */}
              <SearchSelect
                label="Price"
                placeholder="Price"
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
              />

              {/* Search Button */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-transparent">Search</label>
                <SearchButton />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spacer for overlapping search form */}
      <div className="h-32 bg-gray-100" />

    </div>
  );
}
