"use client";

import React, { useState } from "react";
import Link from "next/link";

interface Page {
  name: string;
  href: string;
  color: string;
}

const pages: Page[] = [
  { name: "Home", href: "/", color: "text-gray-700" },
  { name: "Business Consulting", href: "/business-consulting", color: "text-purple-600" },
  { name: "Crypto Banking", href: "/crypto-banking", color: "text-blue-600" },
  { name: "Digital Agency", href: "/digital-agency", color: "text-violet-600" },
  { name: "Finora", href: "/finora", color: "text-green-600" },
  { name: "Marketeam", href: "/marketeam", color: "text-pink-600" },
  { name: "Nexhomy", href: "/nexhomy", color: "text-amber-600" },
  { name: "Travel Website", href: "/travel-website", color: "text-orange-600" },
  { name: "Zenix", href: "/zenix", color: "text-yellow-600" },
];

export default function NavigationMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 mb-2 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden min-w-[200px]">
          <div className="py-2">
            {pages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className={`block px-4 py-3 text-sm font-medium ${page.color} hover:bg-gray-50 transition-colors`}
                onClick={() => setIsOpen(false)}
              >
                {page.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Floating Round Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 ${
          isOpen 
            ? "bg-gray-900 text-white rotate-45" 
            : "bg-white text-gray-700 hover:bg-gray-50"
        }`}
        aria-label="Toggle navigation menu"
      >
        <svg 
          className="w-6 h-6" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M12 6v6m0 0v6m0-6h6m-6 0H6" 
          />
        </svg>
      </button>
    </div>
  );
}
