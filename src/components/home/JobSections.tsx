"use client";

import React from "react";
import Link from "next/link";
import { useTranslation } from "@/i18n";
import { JobCard } from "@/components/job/JobCard";
import { getHotJobs, getOverseasJobs, getNewJobs } from "@/lib/mock-data";
import { ArrowRight, Flame, Globe, Sparkles } from "lucide-react";

export function HotJobsSection() {
  const { t } = useTranslation();
  const hotJobs = getHotJobs().slice(0, 8);

  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
              <Flame className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#1a3764]">
                {t.sections.hotJobs}
              </h2>
              <p className="text-xs text-gray-500">
                {hotJobs.length} featured positions
              </p>
            </div>
          </div>
          <Link
            href="/jobs?type=hot"
            className="flex items-center gap-1 text-sm text-[#f47c20] hover:text-[#e06b10] font-medium transition-colors"
          >
            {t.sections.viewAll}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {hotJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function OverseasJobsSection() {
  const { t } = useTranslation();
  const overseasJobs = getOverseasJobs().slice(0, 4);

  return (
    <section className="py-8 md:py-12 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Globe className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#1a3764]">
                {t.sections.overseasJobs}
              </h2>
              <p className="text-xs text-gray-500">
                KSA, UAE, Oman & more
              </p>
            </div>
          </div>
          <Link
            href="/jobs?type=overseas"
            className="flex items-center gap-1 text-sm text-[#f47c20] hover:text-[#e06b10] font-medium transition-colors"
          >
            {t.sections.viewAll}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {overseasJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function NewJobsSection() {
  const { t } = useTranslation();
  const newJobs = getNewJobs().slice(0, 8);

  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#1a3764]">
                {t.sections.recentJobs}
              </h2>
              <p className="text-xs text-gray-500">
                {newJobs.length} new openings
              </p>
            </div>
          </div>
          <Link
            href="/jobs?type=new"
            className="flex items-center gap-1 text-sm text-[#f47c20] hover:text-[#e06b10] font-medium transition-colors"
          >
            {t.sections.viewAll}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {newJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
}
