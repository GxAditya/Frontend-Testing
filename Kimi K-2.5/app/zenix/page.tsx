"use client";

import React, { useState } from "react";

// Zenix Logo
const ZenixLogo = () => (
  <div className="flex items-center gap-2">
    <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    </div>
    <span className="text-xl font-bold text-gray-900">Zenix</span>
  </div>
);

// Navigation Link
const NavLink = ({ children, href = "#" }: { children: React.ReactNode; href?: string }) => (
  <a href={href} className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
    {children}
  </a>
);

// Button Components
const PrimaryButton = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <button className={`px-6 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors ${className}`}>
    {children}
  </button>
);

const SecondaryButton = ({ children }: { children: React.ReactNode }) => (
  <button className="px-6 py-2.5 bg-white text-gray-900 text-sm font-medium rounded-full border border-gray-200 hover:bg-gray-50 transition-colors">
    {children}
  </button>
);

const OutlineButton = ({ children }: { children: React.ReactNode }) => (
  <button className="px-5 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
    {children}
  </button>
);

// Phone Mockup Component
const PhoneMockup = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`relative ${className}`}>
    <div className="w-[280px] h-[560px] bg-gray-900 rounded-[40px] p-3 shadow-2xl">
      <div className="w-full h-full bg-white rounded-[32px] overflow-hidden relative">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-2xl z-10" />
        {children}
      </div>
    </div>
  </div>
);

// Benefit Card
const BenefitCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
    <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-600 mb-4">{description}</p>
    <button className="text-sm font-medium text-gray-900 border border-gray-300 rounded-full px-4 py-2 hover:bg-gray-50 transition-colors">
      Learn more
    </button>
  </div>
);

// Feature Section
const FeatureSection = ({ 
  label, 
  title, 
  description, 
  children,
  reverse = false 
}: { 
  label: string; 
  title: string; 
  description: string; 
  children: React.ReactNode;
  reverse?: boolean;
}) => (
  <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}>
    <div className="flex-1">
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-50 rounded-full mb-4">
        <div className="w-2 h-2 bg-yellow-500 rounded-full" />
        <span className="text-xs font-medium text-yellow-700">{label}</span>
      </div>
      <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
    <div className="flex-1 flex justify-center">
      {children}
    </div>
  </div>
);

// Pricing Card
const PricingCard = ({ 
  name, 
  price, 
  description, 
  features, 
  highlighted = false 
}: { 
  name: string; 
  price: string; 
  description: string; 
  features: string[]; 
  highlighted?: boolean;
}) => (
  <div className={`rounded-2xl p-6 ${highlighted ? 'bg-gradient-to-b from-yellow-400 to-yellow-500 text-gray-900' : 'bg-white border border-gray-200'}`}>
    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${highlighted ? 'bg-yellow-300' : 'bg-gray-100'}`}>
      <svg className={`w-5 h-5 ${highlighted ? 'text-yellow-800' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    </div>
    <h3 className={`text-lg font-semibold mb-1 ${highlighted ? 'text-gray-900' : 'text-gray-900'}`}>{name}</h3>
    <p className={`text-sm mb-4 ${highlighted ? 'text-gray-700' : 'text-gray-500'}`}>{description}</p>
    <div className={`text-3xl font-bold mb-6 ${highlighted ? 'text-gray-900' : 'text-gray-900'}`}>{price}</div>
    <ul className="space-y-3 mb-6">
      {features.map((feature, idx) => (
        <li key={idx} className="flex items-center gap-2 text-sm">
          <svg className={`w-4 h-4 ${highlighted ? 'text-yellow-800' : 'text-green-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className={highlighted ? 'text-gray-800' : 'text-gray-600'}>{feature}</span>
        </li>
      ))}
    </ul>
    <button className={`w-full py-2.5 rounded-full text-sm font-medium transition-colors ${highlighted ? 'bg-gray-900 text-white hover:bg-gray-800' : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}`}>
      Get started
    </button>
  </div>
);

// Testimonial Card
const TestimonialCard = ({ quote, author, role }: { quote: string; author: string; role: string }) => (
  <div className="bg-white rounded-2xl p-6 border border-gray-100">
    <p className="text-gray-600 text-sm mb-6 leading-relaxed">{quote}</p>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-gray-200 rounded-full" />
      <div>
        <div className="font-semibold text-gray-900 text-sm">{author}</div>
        <div className="text-xs text-gray-500">{role}</div>
      </div>
    </div>
  </div>
);

// FAQ Item
const FAQItem = ({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) => (
  <div className="border-b border-gray-200 last:border-0">
    <button 
      className="w-full py-5 flex items-center justify-between text-left"
      onClick={onClick}
    >
      <span className="font-medium text-gray-900">{question}</span>
      <svg 
        className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-45' : ''}`} 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
    </button>
    {isOpen && (
      <div className="pb-5 text-sm text-gray-600">
        {answer}
      </div>
    )}
  </div>
);

export default function ZenixPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [pricingPeriod, setPricingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const faqs = [
    {
      question: "How can I buy or sell cryptocurrency in the app?",
      answer: "You can easily buy or sell crypto using the 'Invest' or 'Exchange' buttons on the main screen. Just link your wallet or payment method and follow the instructions."
    },
    {
      question: "Is my crypto safe in this app?",
      answer: "Yes, we use industry-leading security measures including encryption, biometric authentication, and cold storage for the majority of assets."
    },
    {
      question: "What cryptocurrencies are supported?",
      answer: "We support all major cryptocurrencies including Bitcoin, Ethereum, BNB, Solana, and over 100+ altcoins and tokens."
    },
    {
      question: "Are there any fees for transactions?",
      answer: "We offer competitive fees with no hidden costs. Standard trading fees are 0.1% per transaction, with discounts available for high-volume traders."
    },
    {
      question: "Can I send or receive crypto to/from other wallets?",
      answer: "Absolutely! You can easily send and receive crypto to any external wallet address. Just use the Send or Receive buttons and enter the wallet address."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <ZenixLogo />
            <nav className="hidden md:flex items-center gap-8">
              <NavLink href="#home">Home</NavLink>
              <NavLink href="#benefits">Benefits</NavLink>
              <NavLink href="#how-it-works">How It Works</NavLink>
              <NavLink href="#pricing">Pricing</NavLink>
              <NavLink href="#faq">FAQ</NavLink>
            </nav>
            <div className="flex items-center gap-4">
              <button className="text-sm font-medium text-gray-600 hover:text-gray-900">Log in</button>
              <PrimaryButton>Sign in</PrimaryButton>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Modern crypto banking<br />for the connected user
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Effortlessly manage and transfer digital assets with real-time insights and enterprise-grade security.
            </p>
            <div className="flex items-center justify-center gap-4">
              <PrimaryButton>Get started for free</PrimaryButton>
              <SecondaryButton>Try now</SecondaryButton>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="flex justify-center mb-16">
            <PhoneMockup>
              <div className="p-6 pt-12 bg-gradient-to-b from-gray-50 to-white h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-200 rounded-full" />
                    <span className="text-sm font-medium">Alex Kratosow</span>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl p-4 mb-4 text-white">
                  <div className="text-xs opacity-80 mb-1">Total Balance</div>
                  <div className="text-2xl font-bold">$73,764</div>
                  <div className="text-xs opacity-80">+2.5%</div>
                </div>
                <div className="grid grid-cols-4 gap-2 mb-4">
                  {['Send', 'Receive', 'Exchange', 'More'].map((action) => (
                    <div key={action} className="flex flex-col items-center gap-1">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </div>
                      <span className="text-[10px] text-gray-600">{action}</span>
                    </div>
                  ))}
                </div>
                <div className="text-xs font-medium text-gray-900 mb-2">Popular</div>
                <div className="space-y-2">
                  {['DOGE/USD', 'XRP/USD', 'SOL/USD'].map((pair) => (
                    <div key={pair} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-yellow-400 rounded-full" />
                        <span className="text-xs font-medium">{pair}</span>
                      </div>
                      <span className="text-xs text-green-600">+5.2%</span>
                    </div>
                  ))}
                </div>
              </div>
            </PhoneMockup>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-12 flex-wrap opacity-50">
            {['VISA', 'HitPay', 'Stitch', 'OpenAI', 'MANA'].map((brand) => (
              <span key={brand} className="text-lg font-semibold text-gray-400">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Benefits</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore the Key Advantages That Make Managing Your Digital Assets Smarter, Faster, and More Secure
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <BenefitCard
              icon={<svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
              title="Instant Exchange"
              description="Instantly convert your crypto with zero hassle, full transparency, and total control."
            />
            <BenefitCard
              icon={<svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>}
              title="Secure Wallet"
              description="Keep your assets safe 24/7 with encryption, biometrics, and real-time protection."
            />
            <BenefitCard
              icon={<svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              title="Low Fees"
              description="Maximize profits with ultra-low fees—no hidden costs, no surprises, just smart trading."
            />
            <BenefitCard
              icon={<svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              title="24/7 Support"
              description="Expert support available 24/7, ready to assist you anytime, day or night."
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-24">
          {/* Feature 1: Smart Exchange */}
          <FeatureSection
            label="Exchange"
            title="Smart Exchange: Fast & Flexible Swaps"
            description="Swap crypto instantly with real-time rates and minimal fees. Enjoy smooth conversions between assets with a user-friendly and responsive interface."
          >
            <PhoneMockup>
              <div className="p-6 pt-12 bg-gray-50 h-full">
                <div className="text-center mb-4">
                  <div className="text-lg font-semibold">Exchange</div>
                </div>
                <div className="bg-white rounded-2xl p-4 mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-bold">5.00</span>
                    <div className="flex items-center gap-1 bg-gray-100 rounded-full px-2 py-1">
                      <div className="w-4 h-4 bg-orange-500 rounded-full" />
                      <span className="text-xs font-medium">BTC</span>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">Balance: 24.315</div>
                </div>
                <div className="flex justify-center -my-2 relative z-10">
                  <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-bold">793.00</span>
                    <div className="flex items-center gap-1 bg-gray-100 rounded-full px-2 py-1">
                      <div className="w-4 h-4 bg-yellow-500 rounded-full" />
                      <span className="text-xs font-medium">BNB</span>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">Balance: 48.540</div>
                </div>
                <div className="mt-4 p-3 bg-gray-100 rounded-xl">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Exchange Rate</span>
                    <span className="font-medium">1 BTC = 186 BNB</span>
                  </div>
                </div>
              </div>
            </PhoneMockup>
          </FeatureSection>

          {/* Feature 2: Real-Time Alerts */}
          <FeatureSection
            label="Market"
            title="Real-Time Alerts: Instant Market Updates"
            description="Get notified instantly about market fluctuations. Customize alerts for your favorite assets and never miss a key trading opportunity."
            reverse
          >
            <PhoneMockup>
              <div className="p-6 pt-12 bg-gradient-to-b from-gray-900 to-gray-800 h-full text-white">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-700 rounded-full" />
                    <span className="text-sm">Alex Kratosow</span>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl p-4 mb-4">
                  <div className="text-xs opacity-80 mb-1">Total Balance</div>
                  <div className="text-2xl font-bold">$73,764</div>
                  <div className="text-xs text-yellow-100">+2.5%</div>
                </div>
                <div className="flex justify-between mb-4">
                  {['Invest', 'Send', 'Receive', 'Exchange'].map((action) => (
                    <div key={action} className="flex flex-col items-center gap-1">
                      <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </div>
                      <span className="text-[10px]">{action}</span>
                    </div>
                  ))}
                </div>
                <div className="text-xs mb-2 opacity-80">Popular</div>
                <div className="space-y-2">
                  {['DOGE/USD', 'XRP/USD'].map((pair) => (
                    <div key={pair} className="flex items-center justify-between p-2 bg-gray-700/50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-yellow-400 rounded-full" />
                        <span className="text-xs">{pair}</span>
                      </div>
                      <span className="text-xs text-green-400">+5.2%</span>
                    </div>
                  ))}
                </div>
              </div>
            </PhoneMockup>
          </FeatureSection>

          {/* Feature 3: Advanced Trading */}
          <FeatureSection
            label="Trading"
            title="Advanced Trading: Power Meets Simplicity"
            description="Trade with confidence using live charts, performance indicators, and intuitive tools. Stay ahead of the market with real-time insights and quick execution."
          >
            <PhoneMockup>
              <div className="p-6 pt-12 bg-white h-full">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-semibold">Trading</span>
                </div>
                <div className="flex gap-2 mb-4 overflow-x-auto">
                  {['BTC/USD', 'ETH/USD', 'LTC/USD', 'XRP/USD'].map((pair) => (
                    <span key={pair} className="text-xs text-gray-500 whitespace-nowrap">{pair}</span>
                  ))}
                </div>
                <div className="bg-gray-50 rounded-2xl p-4 mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-orange-500 rounded-full" />
                    <div>
                      <div className="font-semibold">Bitcoin</div>
                      <div className="text-xs text-gray-500">$66,340.85</div>
                    </div>
                    <div className="ml-auto text-right">
                      <div className="text-xs text-green-500">+0.85%</div>
                      <div className="text-xs text-gray-400">2.73 BTC</div>
                    </div>
                  </div>
                  <div className="h-24 bg-gradient-to-t from-yellow-100 to-transparent rounded-xl relative overflow-hidden">
                    <svg className="absolute bottom-0 left-0 right-0" viewBox="0 0 200 60" preserveAspectRatio="none">
                      <path d="M0,50 Q50,40 100,30 T200,20" fill="none" stroke="#EAB308" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="mt-2 text-center">
                    <span className="text-xs text-gray-400">$65,500.12</span>
                    <span className="text-xs text-red-400 ml-2">-0.52%</span>
                  </div>
                </div>
              </div>
            </PhoneMockup>
          </FeatureSection>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pricing</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Simple and scalable pricing for individuals, pros and teams, with real-time insights and AI built in.
            </p>
            <div className="flex items-center justify-center gap-4 mt-8">
              <button 
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${pricingPeriod === 'monthly' ? 'bg-gray-900 text-white' : 'bg-white text-gray-600'}`}
                onClick={() => setPricingPeriod('monthly')}
              >
                Monthly
              </button>
              <button 
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${pricingPeriod === 'yearly' ? 'bg-gray-900 text-white' : 'bg-white text-gray-600'}`}
                onClick={() => setPricingPeriod('yearly')}
              >
                Yearly
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <PricingCard
              name="Personal Plan"
              price={pricingPeriod === 'monthly' ? "$9/month" : "$90/year"}
              description="Perfect for individual users, traders, and crypto enthusiasts."
              features={[
                "Secure storage & transfers",
                "Real-time balance in USD and crypto",
                "Live market tracking",
                "Basic AI assistance",
                "Smart transaction insights"
              ]}
            />
            <PricingCard
              name="Pro + AI"
              price={pricingPeriod === 'monthly' ? "$25/month" : "$250/year"}
              description="For active investors seeking smart tools and deeper insights."
              features={[
                "Everything in Personal",
                "Advanced AI assistant",
                "Smart suggestions based on behavior",
                "Multi-currency wallet support",
                "Instant market alerts"
              ]}
              highlighted
            />
            <PricingCard
              name="Business Plan"
              price={pricingPeriod === 'monthly' ? "$10/month" : "$100/year"}
              description="Built for teams, advisors, and crypto-focused businesses."
              features={[
                "Everything in Pro + AI",
                "Multi-user access & roles",
                "Shared wallets & collaboration",
                "Exportable reports",
                "API & priority support"
              ]}
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">What Customer Says</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TestimonialCard
              quote="Modern crypto banking has never been easier. The real-time insights and security features are second to none. I can manage and transfer digital assets seamlessly, which is crucial for my business."
              author="James Anderson"
              role="CEO of FinTech Innovations"
            />
            <TestimonialCard
              quote="I've been using this service for months, and it's been a game changer. The convenience of managing my digital assets in real-time, combined with enterprise-grade security, gives me peace of mind every day."
              author="David Lee"
              role="Financial Operations Manager"
            />
            <TestimonialCard
              quote="The platform is exactly what the industry needed. It's fast, secure, and intuitive. I can transfer assets quickly and track everything in real-time, making my work more efficient."
              author="Sophia Williams"
              role="Senior Product Manager"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gray-900 rounded-3xl overflow-hidden">
            <div className="flex flex-col lg:flex-row items-center">
              <div className="flex-1 p-12 lg:p-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Smart AI for Your<br />Crypto Needs
                </h2>
                <p className="text-gray-400 mb-8">
                  All your crypto in one place: buy, sell, and track prices in real time.
                </p>
                <div className="flex items-center gap-4 flex-wrap">
                  <button className="flex items-center gap-2 bg-white text-gray-900 px-5 py-2.5 rounded-xl font-medium hover:bg-gray-100 transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.707 10.708L16.293 9.294 13 12.586V3h-2v9.586l-3.293-3.292-1.414 1.414L12 16.414l5.707-5.706zM5 16v4h14v-4h2v4c0 1.103-.897 2-2 2H5c-1.103 0-2-.897-2-2v-4h2z"/>
                    </svg>
                    App Store
                  </button>
                  <button className="flex items-center gap-2 bg-white text-gray-900 px-5 py-2.5 rounded-xl font-medium hover:bg-gray-100 transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                    </svg>
                    Google Play
                  </button>
                </div>
              </div>
              <div className="flex-1 p-8 lg:p-0">
                <PhoneMockup className="transform lg:translate-x-8 lg:translate-y-8">
                  <div className="p-6 pt-12 bg-gradient-to-b from-gray-800 to-gray-900 h-full text-white">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gray-700 rounded-full" />
                        <span className="text-sm">Alex Kratosow</span>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl p-4 mb-4">
                      <div className="text-xs opacity-80 mb-1">Total Balance</div>
                      <div className="text-2xl font-bold">$73,764</div>
                      <div className="text-xs text-yellow-100">+2.5%</div>
                    </div>
                    <div className="flex justify-between mb-4">
                      {['Invest', 'Send', 'Receive', 'Exchange'].map((action) => (
                        <div key={action} className="flex flex-col items-center gap-1">
                          <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                          </div>
                          <span className="text-[10px]">{action}</span>
                        </div>
                      ))}
                    </div>
                    <div className="text-xs mb-2 opacity-80">Popular</div>
                    <div className="space-y-2">
                      {['DOGE/USD'].map((pair) => (
                        <div key={pair} className="flex items-center justify-between p-2 bg-gray-700/50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-yellow-400 rounded-full" />
                            <span className="text-xs">{pair}</span>
                          </div>
                          <span className="text-xs text-green-400">+5.2%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </PhoneMockup>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">Frequently Asked Questions</h2>
          <div className="bg-white rounded-2xl border border-gray-200">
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

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-xl font-bold">Zenix</span>
              </div>
              <p className="text-gray-400 text-sm mb-4">
                Zenix simplifies crypto management and gives users control.
              </p>
              <div className="flex items-center gap-4">
                {['facebook', 'instagram', 'twitter', 'linkedin'].map((social) => (
                  <a key={social} href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Benefits</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Download and Simplify!</h4>
              <p className="text-sm text-gray-400 mb-4">
                Download Zenix to easily manage, trade, and secure your crypto — all in one smart app.
              </p>
            </div>
            <div>
              <div className="space-y-3">
                <button className="flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-xl font-medium w-full justify-center">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.707 10.708L16.293 9.294 13 12.586V3h-2v9.586l-3.293-3.292-1.414 1.414L12 16.414l5.707-5.706zM5 16v4h14v-4h2v4c0 1.103-.897 2-2 2H5c-1.103 0-2-.897-2-2v-4h2z"/>
                  </svg>
                  App Store
                </button>
                <button className="flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-xl font-medium w-full justify-center">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                  </svg>
                  Google Play
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            © 2024 Zenix. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}
