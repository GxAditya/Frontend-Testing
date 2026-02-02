"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

// ============================================
// VISUAL DECOMPOSITION ANALYSIS
// ============================================
//
// SECTION 1: HEADER (Navigation)
// - Layout: Flexbox with space-between, items-center
// - Left: Logo "Finora." in green text with dot
// - Center: Navigation links (Home, About, Features, Pricing, Contact, Blog)
// - Right: "Sign In" link
// - Background: White
// - Navigation container has rounded-full green border
//
// SECTION 2: HERO SECTION
// - Layout: Centered flex column, text-center
// - Badge: "7 days a week customer service" with checkmark
// - Headline: "Transform Potential Into Financial Performance" (mixed weight, italic "Financial Performance")
// - Subtext: Description about unified platform
// - CTA Button: Green "Book a Demo" button
// - Hero Image: iPhone mockup showing financial dashboard with floating cards
// - Background: White with subtle gradient
//
// SECTION 3: TRUSTED COMPANIES
// - Layout: Horizontal flex row with centered logos
// - Company logos: StratoLink, Graphizo, LucenAI, IntelliSpark, Bright
// - Background: White
//
// SECTION 4: SMART FEATURES SECTION
// - Layout: 2x2 Grid of feature cards
// - Each card: Icon/visual, title (green), description
// - Cards: Secure Digital Payments, Financial Analytics, Multi-Currency Support, Low & Transparent Fees
// - Background: White
//
// SECTION 5: INTEGRATIONS SECTION
// - Layout: Centered heading with icon grid below
// - Heading: "Integrates with your favourite tools" (italic "tools")
// - Icon grid: Multiple app/tool icons in rounded squares
// - Background: White
//
// SECTION 6: TESTIMONIALS SECTION
// - Layout: Centered heading + horizontal scroll/carousel of testimonial cards
// - Heading: "Trusted by users across the world" (italic "world")
// - Cards: Quote icon, text, avatar, name, role
// - Navigation arrows below cards
// - Background: White
//
// SECTION 7: PRICING SECTION
// - Layout: Centered heading + 3-column grid of pricing cards
// - Heading: "Transparent pricing" (italic "pricing")
// - Cards: Basic ($5), Professional ($25 - Most popular), Enterprise ($45)
// - Each card: Plan name, description, price, CTA button, feature list
// - Background: White
//
// SECTION 8: FAQ SECTION
// - Layout: Centered heading + accordion-style list
// - Heading: "Frequently Asked questions" (italic "questions")
// - Accordion items with expand/collapse (+/- icons)
// - Background: White
//
// SECTION 9: CTA SECTION
// - Layout: Centered content in rounded card container
// - Heading: "Ready to Take Control of Your Finances?" (italic "Finances")
// - Subtext + CTA button
// - Background: Light green card
//
// SECTION 10: FOOTER
// - Layout: Multi-column grid
// - Left: Logo, tagline
// - Center: Navigation columns (Company links)
// - Right: Social links
// - Bottom: Copyright, legal links
// - Background: White
//
// ============================================
// COMPONENT ISOLATION
// ============================================
//
// Reusable Components:
// 1. Logo - "Finora." text in green
// 2. NavLink - Text link with hover state
// 3. Button - Primary (green), Secondary (outline)
// 4. Badge - Small rounded pill
// 5. FeatureCard - Icon + title + description
// 6. PricingCard - Plan details with feature list
// 7. TestimonialCard - Quote + avatar + info
// 8. FAQItem - Accordion with expand/collapse
// 9. SectionHeading - Title with italic accent word
//
// ============================================
// CONTENT EXTRACTION
// ============================================
//
// Navigation:
// - Logo: "Finora."
// - Links: Home, About, Features, Pricing, Contact, Blog
// - CTA: "Sign In"
//
// Hero:
// - Badge: "7 days a week customer service"
// - Headline: "Transform Potential Into Financial Performance"
// - Subtext: "Artifacts unified platform transforms scattered insights into optimized automation technical knowledge optional."
// - CTA: "Book a Demo"
//
// Trusted Companies:
// - "More than 500+ companies trust with us"
// - Logos: StratoLink, Graphizo, LucenAI, IntelliSpark, Bright
//
// Features:
// - Section Title: "Smart features for simplified finance"
// - Card 1: "Secure Digital Payments" - Process payments Safe and reliable payment processing.
// - Card 2: "Financial Analytics" - Optimize financial performance with real-time insights.
// - Card 3: "Multi-Currency Support" - Process payments Safe and reliable payment processing.
// - Card 4: "Low & Transparent Fees" - Clear pricing with no hidden charges what you pay.
//
// Integrations:
// - Title: "Integrates with your favourite tools"
// - Subtext: "Easily integrate with your existing tools and platforms to create a unified, efficient, and secure financial workflow across your business."
//
// Testimonials:
// - Title: "Trusted by users across the world"
// - Subtext: "Join thousands of satisfied users worldwide who rely on our secure fintech app for effortless money transfers, savings, and financial freedom daily."
// - Quote: "Before using this platform, managing payments and tracking financial data was time-consuming and error-prone. After switching, everything became faster, cleaner, and far more."
// - Name: "John Allex"
// - Role: "Founder, Bright Wave Solutions"
//
// Pricing:
// - Title: "Transparent pricing"
// - Subtext: "Choose the plan that fits your financial goals—no hidden fees, just smart money management."
// - Basic: $5/month - Secure digital payments, Transaction history & tracking, Basic financial dashboard, Email notifications & alerts, Standard security protection, Email support
// - Professional: $25/month (Most popular) - Real-time analytics & reporting, Automated financial reports, Multi-currency transactions, Advanced fraud detection, API & tool integrations, Priority support
// - Enterprise: $45/month - Everything in Pro, Custom transaction workflows, Advanced compliance & controls, Dedicated account manager, High-volume transaction support, Custom integrations & APIs
//
// FAQ:
// - Title: "Frequently Asked questions"
// - Q1: "What is this fintech platform?" - This platform is a modern financial solution that helps individuals and businesses send, receive, manage, and analyze payments securely—all from one easy-to-use dashboard.
// - Q2: "Is the platform easy to use?"
// - Q3: "How secure are my transactions and data?"
// - Q4: "Are there any hidden fees?"
// - Q5: "Can I track transactions in real time?"
// - Q6: "Does it support multiple currencies and payments?"
// - Q7: "Can I integrate this platform with other tools?"
// - Q8: "Is customer support available?"
// - Q9: "Can I cancel or upgrade my plan anytime?"
//
// CTA:
// - Title: "Ready to Take Control of Your Finances?"
// - Subtext: "Ready to take control of your money? Start your journey with Finora it's free, fast, and built for your goals."
// - Button: "Book a Demo"
//
// Footer:
// - Tagline: "Take control of your finances with an easy-to-use platform that simplifies workflows keeps everything organized."
// - Company Links: Home, About, Feature, Pricing, Contact, Blog
// - Style Guide, License, 404
// - Social: Facebook, LinkedIn, Instagram, Twitter
// - Copyright: "2026 Finora All rights Reserved"
// - Legal: Terms & Conditions, Privacy Policy, Refund policy
//
// ============================================
// COLOR SCHEME
// ============================================
// Primary Green: #22C55E (buttons, accents, logo)
// Dark Green: #16A34A (hover states)
// Background: #FFFFFF (white)
// Card Background: #F0FDF4 (light green tint)
// Section BG: #F9FAFB (light gray)
// Text Primary: #111827 (dark gray/black)
// Text Secondary: #6B7280 (medium gray)
// Text Muted: #9CA3AF (light gray)
// Border: #E5E7EB (light gray)
// Accent Italic: #22C55E (green italic words)
//
// ============================================
// TYPOGRAPHY
// ============================================
// Headline: Sans-serif, 48-56px, font-weight 700
// Italic Accent: Serif italic (Playfair Display), green color
// Body: Sans-serif (Inter), 16px, font-weight 400, line-height 1.6
// Navigation: Sans-serif, 14px, font-weight 500
// Buttons: Sans-serif, 14px, font-weight 500
//
// ============================================
// SELF-CORRECTION PLAN
// ============================================
// 1. Using flexbox for header with justify-between for proper alignment
// 2. Using CSS grid for feature cards (2x2) and pricing cards (3-column)
// 3. Using absolute positioning for floating elements in hero mockup
// 4. Using CSS gradients for subtle background effects
// 5. Using backdrop-blur for glassmorphism effects on cards
// 6. Using negative margins and z-index to layer elements correctly
// 7. Using border-radius extensively for rounded corners on cards and buttons
// 8. Using green color (#22C55E) consistently for primary actions and accents
//

// Logo Component
const Logo = () => (
  <div className="flex items-center">
    <span className="text-2xl font-bold text-green-500">Finora.</span>
  </div>
);

// Navigation Link Component
const NavLink = ({ children, href = "#" }: { children: React.ReactNode; href?: string }) => (
  <a
    href={href}
    className="text-sm font-medium text-gray-700 hover:text-green-500 transition-colors"
  >
    {children}
  </a>
);

// Primary Button Component
const PrimaryButton = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <button
    className={`px-6 py-3 bg-green-500 text-white text-sm font-medium rounded-full hover:bg-green-600 transition-colors shadow-lg shadow-green-500/25 ${className}`}
  >
    {children}
  </button>
);

// Secondary Button Component
const SecondaryButton = ({ children }: { children: React.ReactNode }) => (
  <button className="px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors">
    {children}
  </button>
);

// Outline Button Component
const OutlineButton = ({ children }: { children: React.ReactNode }) => (
  <button className="px-6 py-3 border border-gray-300 text-gray-700 text-sm font-medium rounded-full hover:bg-gray-50 transition-colors">
    {children}
  </button>
);

// Section Heading with Italic Accent
const SectionHeading = ({ 
  preText, 
  italicText, 
  postText = "", 
  subtext 
}: { 
  preText: string; 
  italicText: string; 
  postText?: string;
  subtext: string;
}) => (
  <div className="text-center mb-12">
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
      {preText}{" "}
      <span className="font-[var(--font-playfair)] italic text-green-500">{italicText}</span>
      {postText && ` ${postText}`}
    </h2>
    <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">{subtext}</p>
  </div>
);

// Feature Card Component
const FeatureCard = ({ 
  title, 
  description, 
  children 
}: { 
  title: string; 
  description: string; 
  children: React.ReactNode;
}) => (
  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="mb-4">
      {children}
    </div>
    <h3 className="text-lg font-semibold text-green-500 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </div>
);

// Pricing Card Component
const PricingCard = ({ 
  plan, 
  description, 
  price, 
  features, 
  isPopular = false,
  buttonText,
  buttonVariant = "primary"
}: { 
  plan: string;
  description: string;
  price: string;
  features: string[];
  isPopular?: boolean;
  buttonText: string;
  buttonVariant?: "primary" | "outline";
}) => (
  <div className={`relative bg-white rounded-2xl p-6 border ${isPopular ? 'border-green-500' : 'border-gray-200'} shadow-sm`}>
    {isPopular && (
      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
        <span className="bg-green-500 text-white text-xs font-medium px-3 py-1 rounded-full">Most popular</span>
      </div>
    )}
    <h3 className="text-xl font-bold text-gray-900 mb-1">{plan}</h3>
    <p className="text-gray-500 text-sm mb-4">{description}</p>
    <div className="flex items-baseline mb-6">
      <span className="text-4xl font-bold text-green-500">{price}</span>
      <span className="text-gray-500 text-sm ml-1">/ month</span>
    </div>
    {buttonVariant === "primary" ? (
      <PrimaryButton className="w-full mb-6">{buttonText}</PrimaryButton>
    ) : (
      <button className="w-full px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors mb-6">
        {buttonText}
      </button>
    )}
    <ul className="space-y-3">
      {features.map((feature, index) => (
        <li key={index} className="flex items-start gap-3 text-sm text-gray-600">
          <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {feature}
        </li>
      ))}
    </ul>
  </div>
);

// Testimonial Card Component
const TestimonialCard = ({ 
  quote, 
  name, 
  role 
}: { 
  quote: string;
  name: string;
  role: string;
}) => (
  <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm min-w-[300px] max-w-[350px]">
    <div className="text-green-500 text-4xl font-serif mb-4">"</div>
    <p className="text-gray-600 text-sm mb-6 leading-relaxed">{quote}</p>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-semibold text-sm">
        {name.charAt(0)}
      </div>
      <div>
        <div className="font-semibold text-gray-900 text-sm">{name}</div>
        <div className="text-gray-500 text-xs">{role}</div>
      </div>
    </div>
  </div>
);

// FAQ Item Component
const FAQItem = ({ 
  question, 
  answer, 
  isOpen, 
  onClick 
}: { 
  question: string;
  answer?: string;
  isOpen: boolean;
  onClick: () => void;
}) => (
  <div className="border-b border-gray-200 last:border-b-0">
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between py-4 text-left hover:bg-gray-50 px-4 -mx-4 rounded-lg transition-colors"
    >
      <span className="font-medium text-gray-900 text-sm md:text-base">{question}</span>
      <span className="text-gray-400 text-xl ml-4">
        {isOpen ? "−" : "+"}
      </span>
    </button>
    {isOpen && answer && (
      <div className="pb-4 text-gray-600 text-sm leading-relaxed">
        {answer}
      </div>
    )}
  </div>
);

// Integration Icon Component
const IntegrationIcon = ({ color, icon }: { color: string; icon: string }) => (
  <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer`}>
    <span className="text-white text-lg font-bold">{icon}</span>
  </div>
);

// Phone Mockup Component
const PhoneMockup = () => (
  <div className="relative mx-auto max-w-sm">
    {/* Phone Frame */}
    <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-20 h-6 bg-gray-900 rounded-full z-10" />
      <div className="bg-white rounded-[2.5rem] overflow-hidden">
        {/* Screen Content */}
        <div className="bg-gradient-to-b from-green-50 to-white p-6 pt-12">
          {/* Balance */}
          <div className="text-center mb-6">
            <div className="text-gray-500 text-xs mb-1">Total Balance</div>
            <div className="text-3xl font-bold text-gray-900">$24,695.40</div>
            <div className="text-green-500 text-xs mt-1">+$1,234.56 (5.2%)</div>
          </div>
          
          {/* Chart Placeholder */}
          <div className="h-24 bg-gradient-to-t from-green-100/50 to-transparent rounded-lg mb-4 flex items-end justify-center pb-2">
            <svg className="w-full h-16" viewBox="0 0 200 60" fill="none">
              <path d="M0 50 Q 50 40, 100 30 T 200 20" stroke="#22C55E" strokeWidth="2" fill="none" />
              <path d="M0 50 Q 50 40, 100 30 T 200 20 V 60 H 0 Z" fill="url(#gradient)" opacity="0.2" />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#22C55E" />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          
          {/* Quick Actions */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-white rounded-xl p-3 shadow-sm text-center">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-1">
                <span className="text-green-500 text-xs">↑</span>
              </div>
              <div className="text-[10px] text-gray-600">Send</div>
            </div>
            <div className="bg-white rounded-xl p-3 shadow-sm text-center">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-1">
                <span className="text-green-500 text-xs">↓</span>
              </div>
              <div className="text-[10px] text-gray-600">Receive</div>
            </div>
            <div className="bg-white rounded-xl p-3 shadow-sm text-center">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-1">
                <span className="text-green-500 text-xs">⇄</span>
              </div>
              <div className="text-[10px] text-gray-600">Swap</div>
            </div>
          </div>
          
          {/* Recent Transactions */}
          <div className="space-y-2">
            <div className="flex items-center justify-between bg-white rounded-xl p-3 shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-500 text-xs">G</span>
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-900">Google</div>
                  <div className="text-[10px] text-gray-500">Payment</div>
                </div>
              </div>
              <div className="text-xs font-medium text-green-500">+$250.00</div>
            </div>
            <div className="flex items-center justify-between bg-white rounded-xl p-3 shadow-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-500 text-xs">A</span>
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-900">Apple</div>
                  <div className="text-[10px] text-gray-500">Subscription</div>
                </div>
              </div>
              <div className="text-xs font-medium text-red-500">-$9.99</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    {/* Floating Cards */}
    <div className="absolute -left-16 top-20 bg-white rounded-xl p-3 shadow-lg border border-gray-100">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        </div>
        <div>
          <div className="text-xs font-medium text-gray-900">Payment Method</div>
          <div className="text-[10px] text-gray-500">to keep your info under wraps</div>
        </div>
      </div>
    </div>
    
    <div className="absolute -right-12 top-32 bg-white rounded-xl p-3 shadow-lg border border-gray-100">
      <div className="text-xs font-medium text-gray-900 mb-1">5k+ Happy User</div>
      <div className="flex -space-x-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white" />
        ))}
        <div className="w-6 h-6 rounded-full bg-green-500 border-2 border-white flex items-center justify-center text-[8px] text-white font-medium">
          +2k
        </div>
      </div>
      <div className="text-[10px] text-gray-500 mt-1">Managing their finances better through Finora</div>
    </div>
    
    <div className="absolute -left-20 bottom-32 bg-white rounded-xl p-3 shadow-lg border border-gray-100">
      <div className="text-xs text-gray-500 mb-1">Sales Overview</div>
      <div className="text-xl font-bold text-gray-900">$27,999</div>
      <div className="flex items-center gap-1 mt-1">
        <span className="text-[10px] text-green-500">+12.5%</span>
        <svg className="w-8 h-4" viewBox="0 0 30 12" fill="none">
          <path d="M0 10 L8 6 L16 8 L24 2 L30 0" stroke="#22C55E" strokeWidth="1.5" fill="none" />
        </svg>
      </div>
    </div>
  </div>
);

// Feature Card Visual Components
const SecurePaymentsVisual = () => (
  <div className="bg-gray-50 rounded-xl p-4">
    <div className="text-xs text-gray-500 mb-3">Automatic sync across</div>
    <div className="text-[10px] text-gray-400 mb-2">Individual ACH ID: 8492027</div>
    <div className="space-y-2">
      <div className="flex items-center gap-2 bg-white rounded-lg p-2 shadow-sm">
        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
          <span className="text-white text-[10px]">💳</span>
        </div>
        <span className="text-xs text-gray-700">Your Credit card</span>
      </div>
      <div className="flex items-center gap-2 bg-white rounded-lg p-2 shadow-sm">
        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
          <span className="text-white text-[10px]">🏦</span>
        </div>
        <span className="text-xs text-gray-700">Your Bank account</span>
      </div>
      <div className="flex items-center gap-2 bg-white rounded-lg p-2 shadow-sm">
        <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
          <span className="text-white text-[10px]">📱</span>
        </div>
        <span className="text-xs text-gray-700">Your finance app</span>
      </div>
    </div>
  </div>
);

const FinancialAnalyticsVisual = () => (
  <div className="bg-gray-50 rounded-xl p-4">
    <div className="text-xs text-gray-500 mb-3">Performance</div>
    <div className="grid grid-cols-2 gap-2 mb-3">
      <div>
        <div className="text-[10px] text-gray-400">Income</div>
        <div className="text-sm font-semibold text-gray-900">$3,650</div>
      </div>
      <div>
        <div className="text-[10px] text-gray-400">Expense</div>
        <div className="text-sm font-semibold text-gray-900">$2,200</div>
      </div>
    </div>
    <div className="text-[10px] text-gray-400 mb-1">Total Revenue</div>
    <div className="text-xl font-bold text-gray-900 mb-2">$20,204,055</div>
    <svg className="w-full h-12" viewBox="0 0 200 40" fill="none">
      <path d="M0 35 Q 40 30, 80 25 T 160 15 T 200 10" stroke="#22C55E" strokeWidth="2" fill="none" />
      <path d="M0 35 Q 40 30, 80 25 T 160 15 T 200 10 V 40 H 0 Z" fill="url(#gradient2)" opacity="0.2" />
      <defs>
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

const MultiCurrencyVisual = () => (
  <div className="bg-gray-50 rounded-xl p-4">
    <div className="space-y-3">
      <div className="flex items-center justify-between bg-white rounded-lg p-3 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-lg">🇺🇸</span>
          <div>
            <div className="text-xs font-medium text-gray-900">United States</div>
            <div className="text-[10px] text-gray-500">USD</div>
          </div>
        </div>
        <span className="text-sm font-semibold text-gray-900">$1,500</span>
      </div>
      <div className="flex items-center justify-between bg-white rounded-lg p-3 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-lg">🇫🇷</span>
          <div>
            <div className="text-xs font-medium text-gray-900">France</div>
            <div className="text-[10px] text-gray-500">EUR</div>
          </div>
        </div>
        <span className="text-sm font-semibold text-gray-900">€1,100</span>
      </div>
    </div>
  </div>
);

const LowFeesVisual = () => (
  <div className="bg-gray-50 rounded-xl p-4">
    <div className="flex items-center justify-center gap-4 mb-4">
      <div className="flex items-center gap-1">
        <span className="text-lg">🇺🇸</span>
        <span className="text-xs text-gray-600">USD</span>
      </div>
      <span className="text-gray-400">→</span>
      <div className="flex items-center gap-1">
        <span className="text-lg">🇪🇺</span>
        <span className="text-xs text-gray-600">EUR</span>
      </div>
    </div>
    <div className="text-center mb-2">
      <div className="text-2xl font-bold text-gray-900">$100.00</div>
      <div className="text-[10px] text-gray-500">Available: $20,058.94</div>
    </div>
    <div className="text-center text-[10px] text-gray-400">1 USD = 0.96 EUR</div>
  </div>
);

export default function FinoraPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const faqItems = [
    {
      question: "What is this fintech platform?",
      answer: "This platform is a modern financial solution that helps individuals and businesses send, receive, manage, and analyze payments securely—all from one easy-to-use dashboard."
    },
    { question: "Is the platform easy to use?" },
    { question: "How secure are my transactions and data?" },
    { question: "Are there any hidden fees?" },
    { question: "Can I track transactions in real time?" },
    { question: "Does it support multiple currencies and payments?" },
    { question: "Can I integrate this platform with other tools?" },
    { question: "Is customer support available?" },
    { question: "Can I cancel or upgrade my plan anytime?" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Logo />

            {/* Navigation */}
            <nav className="hidden md:flex items-center">
              <div className="flex items-center gap-1 bg-white border border-green-500/30 rounded-full px-2 py-1">
                <Link href="#" className="px-4 py-2 text-sm font-medium text-white bg-green-500 rounded-full">Home</Link>
                <NavLink>About</NavLink>
                <NavLink>Features</NavLink>
                <NavLink>Pricing</NavLink>
                <NavLink>Contact</NavLink>
                <NavLink>Blog</NavLink>
              </div>
            </nav>

            {/* Sign In */}
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm font-medium text-gray-700 hover:text-green-500 transition-colors">Sign In</a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-12 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-2">
              <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm text-green-700 font-medium">7 days a week customer service</span>
            </div>
          </div>

          {/* Headline */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Transform Potential
              <br />
              Into <span className="font-[var(--font-playfair)] italic text-green-500 font-normal">Financial Performance</span>
            </h1>
            <p className="text-gray-600 max-w-xl mx-auto text-sm md:text-base">
              Artifacts unified platform transforms scattered insights into optimized automation technical knowledge optional.
            </p>
          </div>

          {/* CTA */}
          <div className="flex justify-center mb-16">
            <PrimaryButton>Book a Demo</PrimaryButton>
          </div>

          {/* Phone Mockup */}
          <div className="relative">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* Trusted Companies Section */}
      <section className="py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-sm mb-8">More than 500+ companies trust with us</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {["StratoLink", "Graphizo", "LucenAI", "IntelliSpark", "Bright"].map((company) => (
              <div key={company} className="flex items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors">
                <div className="w-6 h-6 bg-gray-200 rounded" />
                <span className="font-semibold text-lg">{company}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            preText="Smart features for simplified"
            italicText="finance"
            subtext="Unlock smarter tools designed to simplify your finances—track expenses, manage payments and achieve goals effortlessly with one secure platform."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <FeatureCard
              title="Secure Digital Payments"
              description="Process payments Safe and reliable payment processing."
            >
              <SecurePaymentsVisual />
            </FeatureCard>

            <FeatureCard
              title="Financial Analytics"
              description="Optimize financial performance with real-time insights."
            >
              <FinancialAnalyticsVisual />
            </FeatureCard>

            <FeatureCard
              title="Multi-Currency Support"
              description="Process payments Safe and reliable payment processing."
            >
              <MultiCurrencyVisual />
            </FeatureCard>

            <FeatureCard
              title="Low & Transparent Fees"
              description="Clear pricing with no hidden charges what you pay."
            >
              <LowFeesVisual />
            </FeatureCard>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            preText="Integrates with your favourite"
            italicText="tools"
            subtext="Easily integrate with your existing tools and platforms to create a unified, efficient, and secure financial workflow across your business."
          />

          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {[
              { color: "bg-blue-500", icon: "T" },
              { color: "bg-red-500", icon: "G" },
              { color: "bg-blue-600", icon: "in" },
              { color: "bg-green-500", icon: "S" },
              { color: "bg-purple-500", icon: "Sl" },
              { color: "bg-blue-400", icon: "Tw" },
              { color: "bg-orange-500", icon: "Gh" },
              { color: "bg-indigo-500", icon: "Di" },
              { color: "bg-pink-500", icon: "Fi" },
              { color: "bg-yellow-500", icon: "No" },
              { color: "bg-green-600", icon: "Sp" },
              { color: "bg-red-600", icon: "Yt" },
              { color: "bg-blue-700", icon: "Fb" },
              { color: "bg-sky-500", icon: "Tw" },
              { color: "bg-purple-600", icon: "In" },
              { color: "bg-orange-600", icon: "Re" },
            ].map((item, index) => (
              <IntegrationIcon key={index} color={item.color} icon={item.icon} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            preText="Trusted by users across the"
            italicText="world"
            subtext="Join thousands of satisfied users worldwide who rely on our secure fintech app for effortless money transfers, savings, and financial freedom daily."
          />

          <div className="flex gap-6 overflow-x-auto pb-4 justify-start md:justify-center">
            <TestimonialCard
              quote="Before using this platform, managing payments and tracking financial data was time-consuming and error-prone. After switching, everything became faster, cleaner, and far more."
              name="John Allex"
              role="Founder, Bright Wave Solutions"
            />
            <TestimonialCard
              quote="The multi-currency support has been a game-changer for our international business. We can now handle transactions across borders seamlessly and with complete transparency."
              name="Sarah Chen"
              role="CFO, TechVentures Inc."
            />
            <TestimonialCard
              quote="Customer support is exceptional. Whenever we had questions, the team was quick to respond and incredibly helpful. It's rare to find such dedicated service these days."
              name="Michael Roberts"
              role="CEO, StartUp Hub"
            />
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-4 mt-8">
            <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            preText="Transparent"
            italicText="pricing"
            subtext="Choose the plan that fits your financial goals—no hidden fees, just smart money management."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <PricingCard
              plan="Basic"
              description="For individuals and small businesses getting started with digital finance"
              price="$5"
              features={[
                "Secure digital payments",
                "Transaction history & tracking",
                "Basic financial dashboard",
                "Email notifications & alerts",
                "Standard security protection",
                "Email support"
              ]}
              buttonText="Get Started"
              buttonVariant="outline"
            />

            <PricingCard
              plan="Professional"
              description="For growing businesses that need smarter financial tools and insights"
              price="$25"
              features={[
                "Real-time analytics & reporting",
                "Automated financial reports",
                "Multi-currency transactions",
                "Advanced fraud detection",
                "API & tool integrations",
                "Priority support"
              ]}
              isPopular
              buttonText="Upgrade to Pro"
              buttonVariant="primary"
            />

            <PricingCard
              plan="Enterprise"
              description="For large teams with advanced marketing needs"
              price="$45"
              features={[
                "Everything in Pro",
                "Custom transaction workflows",
                "Advanced compliance & controls",
                "Dedicated account manager",
                "High-volume transaction support",
                "Custom integrations & APIs"
              ]}
              buttonText="Get Started"
              buttonVariant="outline"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            preText="Frequently Asked"
            italicText="questions"
            subtext="Your questions answered with clarity, security, and transparency"
          />

          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            {faqItems.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openFAQ === index}
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-green-50 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Take Control of
              <br />
              Your <span className="font-[var(--font-playfair)] italic text-green-500 font-normal">Finances?</span>
            </h2>
            <p className="text-gray-600 mb-8 max-w-lg mx-auto">
              Ready to take control of your money? Start your journey with Finora it's free, fast, and built for your goals.
            </p>
            <PrimaryButton>Book a Demo</PrimaryButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Logo & Tagline */}
            <div className="md:col-span-1">
              <Logo />
              <p className="text-gray-500 text-sm mt-4">
                Take control of your finances with an easy-to-use platform that simplifies workflows keeps everything organized.
              </p>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2">
                {["Home", "About", "Feature", "Pricing", "Contact", "Blog"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-500 hover:text-green-500 transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2">
                {["Style Guide", "License", "404"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-500 hover:text-green-500 transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2">
                {[
                  { name: "Facebook", icon: "f" },
                  { name: "LinkedIn", icon: "in" },
                  { name: "Instagram", icon: "📷" },
                  { name: "Twitter", icon: "X" },
                ].map((social) => (
                  <li key={social.name}>
                    <a href="#" className="text-sm text-gray-500 hover:text-green-500 transition-colors flex items-center gap-2">
                      <span>{social.icon}</span>
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-100">
            <p className="text-sm text-gray-500 mb-4 md:mb-0">2026 Finora All rights Reserved</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-gray-500 hover:text-green-500 transition-colors">Terms & Conditions</a>
              <a href="#" className="text-sm text-gray-500 hover:text-green-500 transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-gray-500 hover:text-green-500 transition-colors">Refund policy</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
