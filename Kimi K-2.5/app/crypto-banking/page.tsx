"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

// ============================================
// VISUAL DECOMPOSITION ANALYSIS
// ============================================
//
// SECTION 1: HEADER (Navigation)
// - Layout: Flexbox with space-between
// - Left: Logo "Volio" with blue circle icon
// - Center: Navigation links (Home, Features, How It Works, Pricing, FAQ)
// - Right: "Log In" text button + "Sign Up" dark button
// - Background: White
//
// SECTION 2: HERO SECTION
// - Layout: Two-column grid (50% text, 50% phone mockup)
// - Left: Badge "Crypto banking", Large headline, description, CTA button
// - Right: iPhone mockup showing app interface with balance, cards, transactions
// - Background: Light blue gradient (#E8F4FC to #F0F9FF)
// - Floating decorative elements: Blue circle, yellow star
//
// SECTION 3: ABOUT SECTION
// - Layout: Centered text block
// - Badge "About", Large heading, subtext
// - Background: White
//
// SECTION 4: KEY ADVANTAGES
// - Layout: Complex grid layout
// - Left: "Swap in Seconds" card with circular icon
// - Center: Stats card showing $950.00 with line chart
// - Right: "Full control over your assets" with rocket icon
// - Bottom row: "Watch Your Crypto Grow" + "99.9%" stat
// - Background: White with light blue card backgrounds
//
// SECTION 5: BUILT FOR REAL-WORLD CRYPTO USERS
// - Layout: 2x2 grid of feature cards
// - Each card: Icon, title, description
// - Topics: Fiat + Crypto card, Instant Swaps, Transaction History, Security
// - Background: White
//
// SECTION 6: TESTIMONIALS
// - Layout: 3-column grid of testimonial cards
// - Each card: Avatar, name, role, quote
// - Background: Light blue (#F0F7FF)
//
// SECTION 7: PRICING
// - Layout: 3-column grid
// - Cards: Free Plan, Pro + AI, Business Plan
// - Each: Price, features list, CTA button
// - Background: White
//
// SECTION 8: FAQ
// - Layout: Centered accordion-style list
// - Questions with expand/collapse functionality
// - Background: White
//
// SECTION 9: CTA SECTION
// - Layout: Two-column (text left, phone mockup right)
// - Badge "Grow with Us", heading, App Store + Google Play buttons
// - Background: Light blue gradient
//
// SECTION 10: FOOTER
// - Layout: Multi-column grid
// - Left: Logo, tagline, social links
// - Center: Navigation columns
// - Right: Download buttons
// - Background: Dark (#0F172A)
//
// ============================================
// COMPONENT ISOLATION
// ============================================
//
// Reusable Components:
// 1. Badge - Small rounded pill with icon + text
// 2. Button - Primary (dark), Secondary (outline), Ghost
// 3. Card - Feature cards, pricing cards, testimonial cards
// 4. PhoneMockup - iPhone frame with app content
// 5. SectionHeading - Badge + Title + Subtitle pattern
// 6. FAQItem - Accordion item with expand/collapse
//
// ============================================
// COLOR SCHEME
// ============================================
// Primary Blue: #3B82F6 (buttons, accents)
// Dark Navy: #0F172A (footer, primary text)
// Light Blue BG: #F0F7FF, #E8F4FC (section backgrounds)
// Card BG: #FFFFFF (cards on light bg)
// Text Primary: #1E293B (headings)
// Text Secondary: #64748B (body text)
// Success Green: #10B981 (positive indicators)
// Accent Yellow: #FBBF24 (decorative elements)
//
// ============================================

// Badge Component - Small rounded pill with optional icon
const Badge = ({ children, icon, variant = "blue" }: { children: React.ReactNode; icon?: React.ReactNode; variant?: "blue" | "dark" }) => (
  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
    variant === "blue" ? "bg-blue-50 text-blue-600" : "bg-gray-900 text-white"
  }`}>
    {icon && <span>{icon}</span>}
    {children}
  </div>
);

// Button Components
const PrimaryButton = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <button className={`px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors ${className}`}>
    {children}
  </button>
);

const SecondaryButton = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <button className={`px-6 py-3 bg-white text-gray-900 text-sm font-medium rounded-full border border-gray-200 hover:bg-gray-50 transition-colors ${className}`}>
    {children}
  </button>
);

// Logo Component
const Logo = () => (
  <div className="flex items-center gap-2">
    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
      </svg>
    </div>
    <span className="text-xl font-bold text-gray-900">Volio</span>
  </div>
);

// Navigation Link
const NavLink = ({ children, href = "#", active = false }: { children: React.ReactNode; href?: string; active?: boolean }) => (
  <Link href={href} className={`text-sm font-medium transition-colors ${active ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}`}>
    {children}
  </Link>
);

// Phone Mockup Component - Self-correction: Using CSS borders and shadows to create iPhone frame
const PhoneMockup = ({ children }: { children?: React.ReactNode }) => (
  <div className="relative">
    {/* Phone Frame */}
    <div className="relative w-[280px] h-[580px] bg-gray-900 rounded-[40px] p-3 shadow-2xl">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-2xl z-10" />
      {/* Screen */}
      <div className="w-full h-full bg-white rounded-[32px] overflow-hidden">
        {children}
      </div>
    </div>
  </div>
);

// Feature Card Component
const FeatureCard = ({ icon, title, description, className = "" }: { icon: React.ReactNode; title: string; description: string; className?: string }) => (
  <div className={`p-6 rounded-2xl ${className}`}>
    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
  </div>
);

// Pricing Card Component
const PricingCard = ({ name, price, period, description, features, buttonText, highlighted = false }: {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  buttonText: string;
  highlighted?: boolean;
}) => (
  <div className={`p-6 rounded-2xl ${highlighted ? "bg-blue-50 border-2 border-blue-200" : "bg-white border border-gray-200"}`}>
    <h3 className="text-lg font-semibold text-gray-900 mb-1">{name}</h3>
    <p className="text-sm text-gray-600 mb-4">{description}</p>
    <div className="mb-6">
      <span className="text-4xl font-bold text-gray-900">{price}</span>
      <span className="text-gray-600">{period}</span>
    </div>
    <ul className="space-y-3 mb-6">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
          <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          {feature}
        </li>
      ))}
    </ul>
    <button className={`w-full py-3 rounded-full text-sm font-medium transition-colors ${
      highlighted 
        ? "bg-gray-900 text-white hover:bg-gray-800" 
        : "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50"
    }`}>
      {buttonText}
    </button>
  </div>
);

// Testimonial Card Component
const TestimonialCard = ({ name, role, quote }: { name: string; role: string; quote: string }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-10 h-10 bg-gray-200 rounded-full" />
      <div>
        <h4 className="font-semibold text-gray-900 text-sm">{name}</h4>
        <p className="text-xs text-gray-500">{role}</p>
      </div>
    </div>
    <p className="text-sm text-gray-600 leading-relaxed">{quote}</p>
  </div>
);

// FAQ Item Component with expand/collapse
const FAQItem = ({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) => (
  <div className="border-b border-gray-200 last:border-0">
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between py-5 text-left"
    >
      <span className="text-base font-medium text-gray-900">{question}</span>
      <svg 
        className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? "rotate-45" : ""}`} 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
    </button>
    {isOpen && (
      <div className="pb-5">
        <p className="text-sm text-gray-600 leading-relaxed">{answer}</p>
      </div>
    )}
  </div>
);

// Main Page Component
export default function CryptoBankingPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const faqs = [
    {
      question: "How can I buy or sell cryptocurrency in the app?",
      answer: "Simply tap the 'Invest' or 'Exchange' button right on the home screen. Connect your card or crypto wallet, choose the currency you want to buy or sell, and follow the clear step-by-step instructions. It takes just a few moments to complete your transaction securely."
    },
    {
      question: "Is my crypto safe in this app?",
      answer: "Yes, we use bank-grade encryption and security measures to protect your assets. Your funds are stored in secure, insured wallets with multi-factor authentication required for all transactions."
    },
    {
      question: "What cryptocurrencies are supported?",
      answer: "We support all major cryptocurrencies including Bitcoin (BTC), Ethereum (ETH), USDT, and many more. We're constantly adding new currencies based on user demand and security standards."
    },
    {
      question: "Are there any fees for transactions?",
      answer: "Transaction fees vary depending on the type of transaction and currency. We offer competitive rates with no hidden fees. View our pricing page for detailed fee information."
    },
    {
      question: "Can I send or receive crypto to/from other wallets?",
      answer: "Absolutely! You can easily send and receive crypto to any external wallet. Simply use the 'Send' or 'Receive' buttons and enter the wallet address or scan the QR code."
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Logo />
            
            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <NavLink href="#" active>Home</NavLink>
              <NavLink href="#features">Features</NavLink>
              <NavLink href="#how-it-works">How It Works</NavLink>
              <NavLink href="#pricing">Pricing</NavLink>
              <NavLink href="#faq">FAQ</NavLink>
            </nav>
            
            {/* Auth Buttons */}
            <div className="flex items-center gap-4">
              <button className="text-sm font-medium text-gray-600 hover:text-gray-900">Log In</button>
              <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      {/* Self-correction: Using absolute positioning for floating decorative elements to match design */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #E8F4FC 0%, #F0F9FF 50%, #E0F2FE 100%)" }}>
        {/* Decorative Elements */}
        <div className="absolute top-20 right-20 w-16 h-16 bg-blue-400 rounded-full opacity-60" />
        <div className="absolute top-40 right-40 w-8 h-8 bg-yellow-400 rounded-full opacity-80" />
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-blue-300 rounded-full opacity-40" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="max-w-xl">
              <Badge icon={<span className="w-2 h-2 bg-blue-500 rounded-full" />}>Crypto banking</Badge>
              <h1 className="mt-6 text-5xl font-bold text-gray-900 leading-tight">
                Manage your money freely with a digital card.
              </h1>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                Send, receive, and store crypto and fiat in one simple app — with instant transfers, secure storage, and a smooth interface.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <PrimaryButton>Start your free trial →</PrimaryButton>
              </div>
            </div>
            
            {/* Right Content - Phone Mockup */}
            <div className="flex justify-center lg:justify-end">
              <PhoneMockup>
                {/* App Content inside Phone */}
                <div className="p-4 h-full bg-gray-50">
                  {/* Status Bar */}
                  <div className="flex items-center justify-between mb-6 pt-2">
                    <span className="text-xs font-semibold">9:41</span>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zm6-4a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zm6-3a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                      </svg>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M17.778 8.232c-2.403-1.302-4.11-1.304-6.684-1.938-.441-.11-.806-.218-1.096-.312-.658-.22-.906-.48-1.126-.96-.22-.48-.18-.88-.18-1.38s0-.9.18-1.38c.22-.48.468-.74 1.126-.96.29-.094.655-.202 1.096-.312 2.574-.634 4.281-.636 6.684-1.938.34-.184.722-.184 1.062 0 .34.184.552.532.552.916v7.336c0 .384-.212.732-.552.916-.34.184-.722.184-1.062 0zM4 8a1 1 0 011-1h4a1 1 0 011 1v8a1 1 0 01-1 1H5a1 1 0 01-1-1V8z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* User Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gray-300 rounded-full" />
                      <span className="text-sm font-medium">Hi, Alex</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <div className="w-5 h-5 bg-gray-200 rounded" />
                    </div>
                  </div>
                  
                  {/* Balance */}
                  <div className="text-center mb-6">
                    <p className="text-xs text-gray-500 mb-1">Total balance</p>
                    <h2 className="text-3xl font-bold text-gray-900">8600,48€</h2>
                    <p className="text-xs text-green-500 mt-1">+4.15%</p>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex justify-center gap-4 mb-6">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </div>
                      <span className="text-[10px] text-gray-600">Invest</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                      </div>
                      <span className="text-[10px] text-gray-600">Top Up</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                        </svg>
                      </div>
                      <span className="text-[10px] text-gray-600">Exchange</span>
                    </div>
                  </div>
                  
                  {/* Buy/Sell Tabs */}
                  <div className="flex bg-gray-200 rounded-lg p-1 mb-4">
                    <button className="flex-1 py-2 text-xs font-medium bg-white rounded-md shadow-sm">Buy</button>
                    <button className="flex-1 py-2 text-xs font-medium text-gray-500">Sell</button>
                  </div>
                  
                  {/* Card Preview */}
                  <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-4 mb-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs text-gray-300">EUR Card</span>
                      <span className="text-xs text-gray-300">7890.53 EUR</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        <div className="w-6 h-4 bg-red-500 rounded" />
                        <div className="w-6 h-4 bg-yellow-500 rounded" />
                      </div>
                      <span className="text-xs text-gray-300">•••• 4242</span>
                    </div>
                  </div>
                  
                  {/* Transactions Header */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-gray-900">Transactions</span>
                    <span className="text-xs text-blue-500">Show All ›</span>
                  </div>
                  
                  {/* Transaction Item */}
                  <div className="flex items-center justify-between py-2 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-green-600">$</span>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-900">USDT</p>
                        <p className="text-[10px] text-gray-500">7:24 PM</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-green-500">+€20</span>
                  </div>
                  
                  {/* Binance Item */}
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-yellow-600">B</span>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-900">Binance</p>
                        <p className="text-[10px] text-gray-500">Yesterday</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-red-500">-€45</span>
                  </div>
                </div>
              </PhoneMockup>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge icon={<span className="w-2 h-2 bg-blue-500 rounded-full" />}>About</Badge>
          <h2 className="mt-6 text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Send, receive, and store crypto and fiat in one simple app — with instant transfers & an intuitive interface.
          </h2>
        </div>
      </section>

      {/* KEY ADVANTAGES SECTION */}
      {/* Self-correction: Using CSS Grid with specific column spans to match the asymmetric layout */}
      <section className="py-20 bg-white" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Key Advantages</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Swap in Seconds */}
            <div className="bg-blue-50 rounded-3xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Swap in Seconds</h3>
              <p className="text-sm text-gray-600 mb-6">Fast, secure, and seamless crypto exchange at your fingertips.</p>
              {/* Circular Icons */}
              <div className="flex items-center justify-center gap-4">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">$</span>
                </div>
                <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">₿</span>
                </div>
              </div>
            </div>
            
            {/* Stats Card */}
            <div className="bg-blue-50 rounded-3xl p-8">
              <div className="text-center">
                <p className="text-4xl font-bold text-gray-900 mb-2">$950.00</p>
                <p className="text-sm text-gray-500 mb-6">Amount Spent This Week</p>
                {/* Line Chart SVG */}
                <svg className="w-full h-24" viewBox="0 0 200 80">
                  <path 
                    d="M0 60 Q30 50, 50 55 T100 35 T150 45 T200 25" 
                    fill="none" 
                    stroke="#3B82F6" 
                    strokeWidth="3"
                  />
                  <path 
                    d="M0 60 Q30 50, 50 55 T100 35 T150 45 T200 25 L200 80 L0 80 Z" 
                    fill="url(#gradient)" 
                    opacity="0.2"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            
            {/* Full Control */}
            <div className="bg-blue-50 rounded-3xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Full control over your assets</h3>
              <p className="text-sm text-gray-600 mb-6">Track, trade, and transfer in seconds — no complexity, no compromise.</p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">Z</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Bottom Row */}
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            {/* Watch Your Crypto Grow */}
            <div className="bg-blue-50 rounded-3xl p-8 flex items-center gap-8">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Watch Your Crypto Grow</h3>
                <p className="text-sm text-gray-600 mb-4">From your first swap to your first profit — stay in control of your progress.</p>
                <Link href="#" className="text-sm font-medium text-blue-600 hover:text-blue-700 inline-flex items-center gap-1">
                  Learn more →
                </Link>
              </div>
              {/* Bar Chart */}
              <div className="flex items-end gap-2 h-24">
                <div className="w-4 bg-blue-200 rounded-t" style={{ height: "40%" }} />
                <div className="w-4 bg-blue-300 rounded-t" style={{ height: "60%" }} />
                <div className="w-4 bg-blue-400 rounded-t" style={{ height: "80%" }} />
                <div className="w-4 bg-blue-500 rounded-t" style={{ height: "100%" }} />
              </div>
            </div>
            
            {/* 99.9% Stat */}
            <div className="bg-blue-50 rounded-3xl p-8 flex flex-col justify-center">
              <p className="text-5xl font-bold text-gray-900 mb-2">99.9%</p>
              <p className="text-sm text-gray-600">Loved by users who value speed, simplicity, and control.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BUILT FOR REAL-WORLD CRYPTO USERS */}
      <section className="py-20 bg-white" id="how-it-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge icon={<span className="w-2 h-2 bg-blue-500 rounded-full" />}>Advantages</Badge>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900">Built for Real-World Crypto Users</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Fiat and crypto on one card, instant swaps, full transparency, and top-tier security.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <FeatureCard
              icon={<span className="text-xl">💳</span>}
              title="Fiat + Crypto on one card"
              description="Top up in EUR or crypto like USDT and BTC. Spend online or in-store with a card that works like any regular bank card."
              className="bg-blue-50"
            />
            <FeatureCard
              icon={<span className="text-xl">⚡</span>}
              title="Instant Swaps Without Signup"
              description="Exchange crypto in seconds — no signup, no KYC required. Easily swap fiat or crypto with one tap."
              className="bg-blue-50"
            />
            <FeatureCard
              icon={<span className="text-xl">📊</span>}
              title="Smart & Transparent Transaction History"
              description="Easily track all your activity — from payments and crypto transfers to card usage and top-ups — all clearly organized and always at your fingertips."
              className="bg-blue-50"
            />
            <FeatureCard
              icon={<span className="text-xl">🔒</span>}
              title="Bank-Grade Security. Built for Crypto"
              description="Your safety comes first. We use advanced technologies to keep your funds and data secure."
              className="bg-blue-50"
            />
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-20" style={{ backgroundColor: "#F0F7FF" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge icon={<span className="w-2 h-2 bg-blue-500 rounded-full" />}>Advantages</Badge>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900">What Our Happy Customers<br />Are Saying About Volio</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <TestimonialCard
              name="James Carter"
              role="Financial Analyst"
              quote="Volio made crypto feel like regular banking — but faster and smarter. I can manage both EUR and crypto with zero hassle."
            />
            <TestimonialCard
              name="David Kim"
              role="Startup Founder"
              quote="I was fully set up in just 5 minutes — no paperwork, no KYC delays. I topped up my card, bought ETH instantly, and was able to use it right away. Everything felt smooth and intuitive. Easily the best onboarding experience I've had with a crypto app."
            />
            <TestimonialCard
              name="Emily Zhao"
              role="UX Designer"
              quote="As a freelancer, I get paid in crypto all the time. With Volio, I instantly convert it and spend it using the same app. Total game changer."
            />
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <TestimonialCard
              name="Daniel Novak"
              role="Product Manager"
              quote="The clean design, instant swaps, and easy card setup make Volio stand out. It just works — no delays, no confusion."
            />
            <TestimonialCard
              name="Alex Tumanov"
              role="UX Designer"
              quote="I got started with the app in under 5 minutes — no paperwork, no KYC, nothing complicated. I topped up my balance, bought ETH directly with my card, and everything worked instantly. The whole experience felt smooth, fast, and super user-friendly. It's honestly the easiest way I've ever used crypto."
            />
            <TestimonialCard
              name="Sofia Laurent"
              role="Digital Creator"
              quote="I was set up in 5 minutes. No forms, no KYC. Bought ETH right from my card — amazing."
            />
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="py-20 bg-white" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge icon={<span className="w-2 h-2 bg-blue-500 rounded-full" />}>Pricing</Badge>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900">Flexible Plans for Every Need</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Whether you're a solo creator or managing a team, TrendTide offers pricing options tailored to your needs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <PricingCard
              name="Free Plan"
              price="$0"
              period="/month"
              description="For daily spending, transfers, and crypto tracking."
              features={[
                "Secure storage & transfers",
                "Real-time balance in EUR & crypto",
                "Market tracking",
                "Basic AI support"
              ]}
              buttonText="Get started"
            />
            <PricingCard
              name="Pro + AI"
              price="$23"
              period="/month"
              description="For active investors who need advanced tools and insights."
              features={[
                "Everything in Free",
                "Smart AI assistant",
                "Personalized tips based on your activity",
                "Multi-currency wallet support"
              ]}
              buttonText="Get started"
              highlighted
            />
            <PricingCard
              name="Business Plan"
              price="$36"
              period="/month"
              description="For teams, advisors, and crypto-focused businesses."
              features={[
                "Everything in Pro + AI",
                "Multi-user access and roles",
                "Shared wallets",
                "Exportable reports"
              ]}
              buttonText="Get started"
            />
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 bg-white" id="faq">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Got Questions &<br />We've got answers!</h2>
          </div>
          
          <div className="bg-white rounded-2xl">
            {faqs.map((faq, idx) => (
              <FAQItem
                key={idx}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQ === idx}
                onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #E8F4FC 0%, #F0F9FF 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <Badge icon={<span className="w-2 h-2 bg-blue-500 rounded-full" />}>Grow with Us</Badge>
              <h2 className="mt-6 text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Create your own card design in seconds
              </h2>
              <p className="mt-4 text-gray-600">
                Choose your colors, fonts, and style. Full control in one app. Download and start today.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                {/* App Store Button */}
                <button className="flex items-center gap-2 bg-gray-900 text-white px-4 py-3 rounded-xl hover:bg-gray-800 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  <div className="text-left">
                    <p className="text-[10px] opacity-80">Download on the</p>
                    <p className="text-sm font-semibold -mt-0.5">App Store</p>
                  </div>
                </button>
                
                {/* Google Play Button */}
                <button className="flex items-center gap-2 bg-gray-900 text-white px-4 py-3 rounded-xl hover:bg-gray-800 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zm3.35-4.31c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31zM6.05 2.66l10.76 6.22-2.27 2.27L6.05 2.66z"/>
                  </svg>
                  <div className="text-left">
                    <p className="text-[10px] opacity-80">GET IT ON</p>
                    <p className="text-sm font-semibold -mt-0.5">Google Play</p>
                  </div>
                </button>
              </div>
            </div>
            
            {/* Right Content - Phone Mockup */}
            <div className="flex justify-center">
              <PhoneMockup>
                <div className="p-4 h-full bg-gray-50">
                  {/* Status Bar */}
                  <div className="flex items-center justify-between mb-6 pt-2">
                    <span className="text-xs font-semibold">9:41</span>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zm6-4a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zm6-3a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Card Design Preview */}
                  <div className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl p-4 mb-4 aspect-[1.6/1] flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-xs">Virtual Card</span>
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white text-lg font-bold">€345.86</p>
                      <p className="text-white/70 text-xs">•••• 4582 8849</p>
                    </div>
                  </div>
                  
                  {/* Color Options */}
                  <p className="text-xs font-medium text-gray-700 mb-3">Glow color</p>
                  <div className="flex gap-2 mb-4">
                    <div className="w-8 h-8 rounded-full bg-blue-400 ring-2 ring-offset-2 ring-blue-400" />
                    <div className="w-8 h-8 rounded-full bg-purple-500" />
                    <div className="w-8 h-8 rounded-full bg-pink-500" />
                    <div className="w-8 h-8 rounded-full bg-yellow-400" />
                    <div className="w-8 h-8 rounded-full bg-green-400" />
                  </div>
                </div>
              </PhoneMockup>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16" style={{ backgroundColor: "#0F172A" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Logo & Description */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-white">Volio</span>
              </div>
              <p className="text-sm text-gray-400 mb-4">
                Volio simplifies crypto management and gives users control.
              </p>
              <p className="text-sm text-gray-500 mb-2">Follow Us</p>
              <div className="flex gap-3">
                <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                  <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            {/* Navigation Columns */}
            <div>
              <h4 className="text-white font-semibold mb-4">Benefits</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">How it Works</Link></li>
                <li><Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
            
            {/* Download */}
            <div>
              <h4 className="text-white font-semibold mb-4">Download and Simplify!</h4>
              <p className="text-sm text-gray-400 mb-4">
                Download Volio to easily manage, trade, and secure your crypto — all in one smart app.
              </p>
              <div className="flex flex-col gap-2">
                <button className="flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  <div className="text-left">
                    <p className="text-[8px]">Download on the</p>
                    <p className="text-xs font-semibold -mt-0.5">App Store</p>
                  </div>
                </button>
                <button className="flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zm3.35-4.31c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31zM6.05 2.66l10.76 6.22-2.27 2.27L6.05 2.66z"/>
                  </svg>
                  <div className="text-left">
                    <p className="text-[8px]">GET IT ON</p>
                    <p className="text-xs font-semibold -mt-0.5">Google Play</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">© 2024 Volio. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-sm text-gray-500 hover:text-gray-400 transition-colors">Terms</Link>
              <Link href="#" className="text-sm text-gray-500 hover:text-gray-400 transition-colors">Privacy</Link>
              <Link href="#" className="text-sm text-gray-500 hover:text-gray-400 transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
