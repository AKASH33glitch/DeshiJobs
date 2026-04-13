"use client";

import React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSearch } from "@/components/search/HeroSearch";
import { QuickLinks } from "@/components/home/QuickLinks";
import { HotJobsSection, OverseasJobsSection, NewJobsSection } from "@/components/home/JobSections";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { TopCompanies } from "@/components/home/TopCompanies";
import { JobDetailModal } from "@/components/job/JobDetailModal";
import { LoginModal, SignupModal } from "@/components/auth/AuthModals";

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        {/* Hero Search */}
        <HeroSearch />

        {/* Quick Filter Links */}
        <QuickLinks />

        {/* Hot Jobs */}
        <HotJobsSection />

        {/* Job Categories Grid */}
        <CategoryGrid />

        {/* Overseas Jobs */}
        <OverseasJobsSection />

        {/* New/Recent Jobs */}
        <NewJobsSection />

        {/* Top Companies Carousel */}
        <TopCompanies />

        {/* CTA Section */}
        <section className="py-12 md:py-16 bg-gradient-to-r from-[#1a3764] to-[#0d2137]">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to take the next step in your career?
            </h2>
            <p className="text-white/70 mb-8 text-sm md:text-base">
              Join millions of job seekers who have found their dream jobs through DeshiJobs
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <a
                href="/jobs"
                className="inline-flex items-center gap-2 bg-[#f47c20] hover:bg-[#e06b10] text-white px-8 py-3 rounded-full font-semibold text-base transition-all duration-200 shadow-lg shadow-[#f47c20]/30"
              >
                Browse All Jobs
              </a>
              <a
                href="/employer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-full font-semibold text-base transition-all duration-200 border border-white/20"
              >
                Post a Job
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Global Modals */}
      <JobDetailModal />
      <LoginModal />
      <SignupModal />
    </>
  );
}
