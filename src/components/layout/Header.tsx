"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { useTranslation } from "@/i18n";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "./MobileMenu";
import {
  Menu,
  Search,
  Globe,
  Briefcase,
  User,
  ChevronDown,
  Building2,
  Bell,
  LogOut,
  ShieldCheck
} from "lucide-react";
import { useSession, signOut } from "next-auth/react";

export function Header() {
  const { t, language } = useTranslation();
  const { toggleLanguage, setLoginModalOpen, setMobileMenuOpen } = useAppStore();
  const { data: session, status } = useSession();

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Stats Bar */}
      <div className="bg-[#0d2137] text-white">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-9 text-xs">
          <div className="hidden md:flex items-center gap-6">
            <Link href="/jobs" className="flex items-center gap-1.5 hover:text-[#f47c20] transition-colors">
              <Briefcase className="w-3.5 h-3.5" />
              <span>{t.stats.liveJobs}</span>
              <span className="font-bold text-[#f47c20]">4,637</span>
            </Link>
            <span className="w-px h-4 bg-gray-600" />
            <Link href="/jobs" className="flex items-center gap-1.5 hover:text-[#f47c20] transition-colors">
              <span>{t.stats.vacancies}</span>
              <span className="font-bold text-[#f47c20]">21,126+</span>
            </Link>
            <span className="w-px h-4 bg-gray-600" />
            <Link href="/employers" className="flex items-center gap-1.5 hover:text-[#f47c20] transition-colors">
              <Building2 className="w-3.5 h-3.5" />
              <span>{t.stats.companies}</span>
              <span className="font-bold text-[#f47c20]">2,708</span>
            </Link>
            <span className="w-px h-4 bg-gray-600" />
            <Link href="/jobs?type=new" className="flex items-center gap-1.5 hover:text-[#f47c20] transition-colors">
              <Bell className="w-3.5 h-3.5" />
              <span>{t.stats.newJobs}</span>
              <span className="font-bold text-[#f47c20]">417</span>
            </Link>
          </div>
          <div className="flex items-center gap-4 ml-auto">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 hover:text-[#f47c20] transition-colors cursor-pointer"
              aria-label="Toggle language"
            >
              <Globe className="w-3.5 h-3.5" />
              <span className={language === "en" ? "font-bold" : ""}>ENG</span>
              <span className="text-gray-500">|</span>
              <span className={language === "bn" ? "font-bold" : ""}>বাংলা</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-[#1a3764] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center">
              <span className="text-2xl font-extrabold text-white tracking-tight">
                Deshi<span className="text-[#f47c20]">Jobs</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              href="/"
              className="text-white/90 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200"
            >
              {t.nav.home}
            </Link>
            <Link
              href="/jobs"
              className="text-white/90 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200"
            >
              {t.nav.jobs}
            </Link>
            <div className="relative group">
              <button className="text-white/90 group-hover:text-white group-hover:bg-white/10 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-1 cursor-pointer">
                {t.nav.careerResources}
                <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-md shadow-lg py-1 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50 border border-gray-100">
                <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#f47c20]">
                  {language === 'en' ? 'Resume Tips' : 'জীবনবৃত্তান্ত টিপস'}
                </Link>
                <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#f47c20]">
                  {language === 'en' ? 'Interview Guide' : 'ইন্টারভিউ গাইড'}
                </Link>
                <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#f47c20]">
                  {language === 'en' ? 'Salary Insights' : 'বেতন বিষয়ক তথ্য'}
                </Link>
              </div>
            </div>
            <Link
              href="/employers"
              className="text-white/90 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200"
            >
              {t.nav.employers}
            </Link>
            <Link
              href="#"
              className="text-white/90 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200"
            >
              {t.nav.training}
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-2">
            <Link href="/employer">
              <Button size="sm" className="bg-[#f47c20] hover:bg-[#e06b10] text-white font-semibold rounded-full px-4">
                {t.nav.postJob}
              </Button>
            </Link>
            
            {status === "loading" ? (
              <div className="w-20 h-8 bg-white/10 animate-pulse rounded-full"></div>
            ) : session ? (
              <div className="flex items-center gap-2 ml-2">
                {(session.user as any)?.role === "ADMIN" && (
                  <Link href="/admin">
                    <Button size="sm" variant="outline" className="text-white border-white/30 hover:bg-white/10 hover:text-white rounded-full px-3">
                      <ShieldCheck className="w-4 h-4 mr-1.5" />
                      Admin
                    </Button>
                  </Link>
                )}
                <Link href="/profile">
                  <Button size="sm" variant="outline" className="text-white border-white/30 hover:bg-white/10 hover:text-white rounded-full px-3">
                    <User className="w-4 h-4 mr-1.5" />
                    {session.user?.name?.split(' ')[0]}
                  </Button>
                </Link>
                <Button size="sm" variant="ghost" onClick={() => signOut()} className="text-white hover:bg-white/10 hover:text-white rounded-full px-3" aria-label="Sign out">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                variant="outline"
                className="text-white border-white/30 hover:bg-white/10 hover:text-white rounded-full px-4"
                onClick={() => setLoginModalOpen(true)}
              >
                <User className="w-4 h-4 mr-1.5" />
                {t.nav.login}
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-md transition-colors cursor-pointer"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      <MobileMenu />
    </header>
  );
}
