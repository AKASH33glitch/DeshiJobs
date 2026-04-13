"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JobCard } from "@/components/job/JobCard";
import { JobDetailModal } from "@/components/job/JobDetailModal";
import { LoginModal, SignupModal } from "@/components/auth/AuthModals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/i18n";
import { jobs, categories, locations } from "@/lib/mock-data";
import { toBanglaNum } from "@/lib/utils";
import { Search, MapPin, Filter, X, ChevronDown, SlidersHorizontal } from "lucide-react";
import type { Job } from "@/types";

const ITEMS_PER_PAGE = 12;

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#f47c20]"></div></div>}>
      <JobsPageContent />
    </Suspense>
  );
}

function JobsPageContent() {
  const { t, language } = useTranslation();
  const searchParams = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get("location") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [selectedType, setSelectedType] = useState(searchParams.get("type") || "");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (keyword) {
        const kw = keyword.toLowerCase();
        if (
          !job.title.toLowerCase().includes(kw) &&
          !job.company.toLowerCase().includes(kw) &&
          !job.titleBn.includes(keyword) &&
          !job.companyBn.includes(keyword)
        )
          return false;
      }
      if (selectedLocation) {
        const loc = locations.find((l) => l.id === selectedLocation);
        if (loc && !job.location.toLowerCase().includes(loc.name.toLowerCase()) &&
            !job.division.toLowerCase().includes(loc.name.toLowerCase()))
          return false;
      }
      if (selectedCategory) {
        const cat = categories.find((c) => c.id === selectedCategory);
        if (cat && job.category !== cat.name) return false;
      }
      if (selectedType) {
        if (!job.jobType.includes(selectedType as any)) return false;
      }
      return true;
    });
  }, [keyword, selectedLocation, selectedCategory, selectedType]);

  const paginatedJobs = filteredJobs.slice(0, page * ITEMS_PER_PAGE);
  const hasMore = paginatedJobs.length < filteredJobs.length;

  const clearFilters = () => {
    setKeyword("");
    setSelectedLocation("");
    setSelectedCategory("");
    setSelectedType("");
  };

  const jobTypes = [
    { value: "", label: "All Jobs", labelBn: "সকল চাকরি" },
    { value: "hot", label: "Hot Jobs", labelBn: "হট জবস" },
    { value: "new", label: "New Jobs", labelBn: "নতুন চাকরি" },
    { value: "overseas", label: "Overseas", labelBn: "বিদেশ" },
    { value: "fresher", label: "Fresher", labelBn: "ফ্রেশার" },
    { value: "intern", label: "Internship", labelBn: "ইন্টার্নশিপ" },
    { value: "parttime", label: "Part-time", labelBn: "পার্ট টাইম" },
    { value: "contract", label: "Contract", labelBn: "চুক্তিভিত্তিক" },
    { value: "home", label: "Work From Home", labelBn: "ওয়ার্ক ফ্রম হোম" },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        {/* Search Bar */}
        <div className="bg-[#1a3764] py-6">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-3 bg-white rounded-xl p-2">
              <div className="flex-1 flex items-center gap-2 px-3">
                <Search className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={t.hero.searchPlaceholder}
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="w-full bg-transparent text-sm focus:outline-none"
                />
                {keyword && (
                  <button onClick={() => setKeyword("")} className="cursor-pointer">
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                )}
              </div>
              <Button onClick={() => setShowFilters(!showFilters)} variant="outline" size="sm" className="md:hidden">
                <SlidersHorizontal className="w-4 h-4" />
              </Button>
              <Button className="rounded-lg" onClick={() => setPage(1)}>
                <Search className="w-4 h-4 mr-2" />
                {t.hero.search}
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex gap-6">
            {/* Sidebar Filters */}
            <aside className={`w-64 flex-shrink-0 ${showFilters ? "block" : "hidden"} md:block`}>
              <div className="bg-white rounded-xl border p-5 sticky top-28 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-[#1a3764] flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    {language === "en" ? "Filters" : "ফিল্টার"}
                  </h3>
                  {(selectedLocation || selectedCategory || selectedType) && (
                    <button onClick={clearFilters} className="text-xs text-[#f47c20] hover:underline cursor-pointer">
                      {language === "en" ? "Clear all" : "সব মুছুন"}
                    </button>
                  )}
                </div>

                {/* Job Type */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    {language === "en" ? "Job Type" : "চাকরির ধরন"}
                  </h4>
                  <div className="space-y-1.5">
                    {jobTypes.map((type) => (
                      <button
                        key={type.value}
                        onClick={() => setSelectedType(type.value)}
                        className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors cursor-pointer ${
                          selectedType === type.value
                            ? "bg-[#f47c20]/10 text-[#f47c20] font-medium"
                            : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {language === "en" ? type.label : type.labelBn}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    {t.hero.location}
                  </h4>
                  <div className="space-y-1.5 max-h-48 overflow-y-auto">
                    <button
                      onClick={() => setSelectedLocation("")}
                      className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors cursor-pointer ${
                        !selectedLocation ? "bg-[#f47c20]/10 text-[#f47c20] font-medium" : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {t.hero.allLocations}
                    </button>
                    {locations.map((loc) => (
                      <button
                        key={loc.id}
                        onClick={() => setSelectedLocation(loc.id)}
                        className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors flex justify-between cursor-pointer ${
                          selectedLocation === loc.id ? "bg-[#f47c20]/10 text-[#f47c20] font-medium" : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span>{language === "en" ? loc.name : loc.nameBn}</span>
                        <span className="text-xs text-gray-400">({loc.count})</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Category */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    {t.hero.category}
                  </h4>
                  <div className="space-y-1.5 max-h-48 overflow-y-auto">
                    <button
                      onClick={() => setSelectedCategory("")}
                      className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors cursor-pointer ${
                        !selectedCategory ? "bg-[#f47c20]/10 text-[#f47c20] font-medium" : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {t.hero.allCategories}
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors flex justify-between cursor-pointer ${
                          selectedCategory === cat.id ? "bg-[#f47c20]/10 text-[#f47c20] font-medium" : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <span className="truncate">{language === "en" ? cat.name : cat.nameBn}</span>
                        <span className="text-xs text-gray-400 ml-1">({cat.count})</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Job Listing */}
            <div className="flex-1 min-w-0">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-600">
                  {language === "en"
                    ? `Showing ${paginatedJobs.length} of ${filteredJobs.length} jobs`
                    : `${toBanglaNum(filteredJobs.length)} টি চাকরির মধ্যে ${toBanglaNum(paginatedJobs.length)} টি দেখাচ্ছে`}
                </p>
                {/* Active filters */}
                <div className="flex items-center gap-2 flex-wrap">
                  {selectedType && (
                    <Badge variant="outline" className="gap-1 cursor-pointer" onClick={() => setSelectedType("")}>
                      {jobTypes.find((t) => t.value === selectedType)?.[language === "en" ? "label" : "labelBn"]}
                      <X className="w-3 h-3" />
                    </Badge>
                  )}
                </div>
              </div>

              {/* Job Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {paginatedJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>

              {/* No Results */}
              {filteredJobs.length === 0 && (
                <div className="text-center py-16">
                  <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    {language === "en" ? "No jobs found" : "কোনো চাকরি পাওয়া যায়নি"}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4">
                    {language === "en"
                      ? "Try adjusting your search or filters"
                      : "আপনার সার্চ বা ফিল্টার পরিবর্তন করুন"}
                  </p>
                  <Button onClick={clearFilters} variant="outline">
                    {language === "en" ? "Clear Filters" : "ফিল্টার মুছুন"}
                  </Button>
                </div>
              )}

              {/* Load More */}
              {hasMore && (
                <div className="text-center mt-8">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setPage((p) => p + 1)}
                    className="rounded-full px-8"
                  >
                    {language === "en" ? "Load More Jobs" : "আরো চাকরি দেখুন"}
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <JobDetailModal />
      <LoginModal />
      <SignupModal />
    </>
  );
}
