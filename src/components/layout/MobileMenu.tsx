"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { useTranslation } from "@/i18n";
import { X, Home, Briefcase, Building2, User, GraduationCap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MobileMenu() {
  const { isMobileMenuOpen, setMobileMenuOpen, toggleLanguage, setLoginModalOpen } = useAppStore();
  const { t, language } = useTranslation();

  if (!isMobileMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] lg:hidden">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Slide Panel */}
      <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between p-4 border-b bg-[#1a3764]">
          <span className="text-lg font-bold text-white tracking-tight">
            Deshi<span className="text-[#f47c20]">Jobs</span>
          </span>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-white p-1 hover:bg-white/10 rounded-md cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-[#f47c20]/10 hover:text-[#f47c20] rounded-lg transition-colors"
          >
            <Home className="w-5 h-5" />
            {t.nav.home}
          </Link>
          <Link
            href="/jobs"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-[#f47c20]/10 hover:text-[#f47c20] rounded-lg transition-colors"
          >
            <Briefcase className="w-5 h-5" />
            {t.nav.jobs}
          </Link>
          <Link
            href="/employers"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-[#f47c20]/10 hover:text-[#f47c20] rounded-lg transition-colors"
          >
            <Building2 className="w-5 h-5" />
            {t.nav.employers}
          </Link>
          <Link
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-[#f47c20]/10 hover:text-[#f47c20] rounded-lg transition-colors"
          >
            <GraduationCap className="w-5 h-5" />
            {t.nav.training}
          </Link>

          <div className="border-t my-3" />

          <button
            onClick={() => {
              toggleLanguage();
            }}
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-[#f47c20]/10 hover:text-[#f47c20] rounded-lg transition-colors w-full cursor-pointer"
          >
            <Globe className="w-5 h-5" />
            {language === "en" ? "বাংলা" : "English"}
          </button>

          <div className="border-t my-3" />

          <div className="space-y-2 px-2">
            <Link href="/employer" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full" size="lg">
                {t.nav.postJob}
              </Button>
            </Link>
            <Button
              variant="outline"
              className="w-full"
              size="lg"
              onClick={() => {
                setMobileMenuOpen(false);
                setLoginModalOpen(true);
              }}
            >
              <User className="w-4 h-4 mr-2" />
              {t.nav.login}
            </Button>
          </div>
        </nav>
      </div>
    </div>
  );
}
