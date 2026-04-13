"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { useTranslation } from "@/i18n";
import { Button } from "@/components/ui/button";
import { categories, locations, experienceOptions, jobs } from "@/lib/mock-data";
import { Search, MapPin, Layers, Clock, ChevronDown, X } from "lucide-react";

export function HeroSearch() {
  const router = useRouter();
  const { t, language } = useTranslation();
  const { searchFilters, setSearchFilters } = useAppStore();
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showExperienceDropdown, setShowExperienceDropdown] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowLocationDropdown(false);
        setShowCategoryDropdown(false);
        setShowExperienceDropdown(false);
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleKeywordChange = (val: string) => {
    setSearchFilters({ keyword: val });
    if (val.length > 1) {
      const matches = jobs
        .map((j) => (language === "en" ? j.title : j.titleBn))
        .filter((title) => title.toLowerCase().includes(val.toLowerCase()))
        .slice(0, 6);
      setSuggestions(matches);
      setShowSuggestions(matches.length > 0);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchFilters.keyword) params.set("keyword", searchFilters.keyword);
    if (searchFilters.location) params.set("location", searchFilters.location);
    if (searchFilters.category) params.set("category", searchFilters.category);
    if (searchFilters.experience) params.set("experience", searchFilters.experience);
    router.push(`/jobs?${params.toString()}`);
  };

  const selectedLocation = locations.find((l) => l.id === searchFilters.location);
  const selectedCategory = categories.find((c) => c.id === searchFilters.category);
  const selectedExperience = experienceOptions.find((e) => e.value === searchFilters.experience);

  return (
    <section className="relative bg-gradient-to-br from-[#1a3764] via-[#1e4a7a] to-[#0d2137] py-12 md:py-20 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-[#f47c20]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f47c20]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        {/* Title */}
        <div className="text-center mb-8 md:mb-10">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
            {t.hero.title}{" "}
            <span className="text-[#f47c20] tabular-nums">
              {language === "en" ? "4,637" : "৪,৬৩৭"}
            </span>{" "}
            {t.hero.subtitle}
          </h1>
          <p className="text-white/60 text-sm md:text-base">
            {language === "en"
              ? "Bangladesh's Largest Job Site"
              : "বাংলাদেশের সবচেয়ে বড় চাকরির সাইট"}
          </p>
        </div>

        {/* Search Bar */}
        <div ref={searchRef} className="bg-white rounded-2xl shadow-2xl p-2 md:p-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
            {/* Keyword */}
            <div className="md:col-span-4 relative">
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder={t.hero.searchPlaceholder}
                  value={searchFilters.keyword}
                  onChange={(e) => handleKeywordChange(e.target.value)}
                  onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="w-full bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
                />
                {searchFilters.keyword && (
                  <button onClick={() => { setSearchFilters({ keyword: "" }); setShowSuggestions(false); }} className="cursor-pointer">
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                )}
              </div>
              {/* Autocomplete */}
              {showSuggestions && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border rounded-lg shadow-xl z-20 max-h-60 overflow-y-auto">
                  {suggestions.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setSearchFilters({ keyword: s });
                        setShowSuggestions(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-[#f47c20]/10 hover:text-[#f47c20] transition-colors cursor-pointer"
                    >
                      <Search className="w-3.5 h-3.5 inline mr-2 text-gray-400" />
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Location */}
            <div className="md:col-span-3 relative">
              <button
                onClick={() => { setShowLocationDropdown(!showLocationDropdown); setShowCategoryDropdown(false); setShowExperienceDropdown(false); }}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors w-full cursor-pointer"
              >
                <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span className={`text-sm flex-1 text-left truncate ${selectedLocation ? "text-gray-800" : "text-gray-400"}`}>
                  {selectedLocation
                    ? (language === "en" ? selectedLocation.name : selectedLocation.nameBn)
                    : t.hero.allLocations}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
              {showLocationDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border rounded-lg shadow-xl z-20 max-h-60 overflow-y-auto">
                  <button
                    onClick={() => { setSearchFilters({ location: "" }); setShowLocationDropdown(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm text-gray-500 hover:bg-gray-50 cursor-pointer"
                  >
                    {t.hero.allLocations}
                  </button>
                  {locations.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => { setSearchFilters({ location: loc.id }); setShowLocationDropdown(false); }}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-[#f47c20]/10 hover:text-[#f47c20] transition-colors flex justify-between cursor-pointer"
                    >
                      <span>{language === "en" ? loc.name : loc.nameBn}</span>
                      <span className="text-gray-400 text-xs">({loc.count})</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Category */}
            <div className="md:col-span-3 relative">
              <button
                onClick={() => { setShowCategoryDropdown(!showCategoryDropdown); setShowLocationDropdown(false); setShowExperienceDropdown(false); }}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors w-full cursor-pointer"
              >
                <Layers className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span className={`text-sm flex-1 text-left truncate ${selectedCategory ? "text-gray-800" : "text-gray-400"}`}>
                  {selectedCategory
                    ? (language === "en" ? selectedCategory.name : selectedCategory.nameBn)
                    : t.hero.allCategories}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
              {showCategoryDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border rounded-lg shadow-xl z-20 max-h-60 overflow-y-auto">
                  <button
                    onClick={() => { setSearchFilters({ category: "" }); setShowCategoryDropdown(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm text-gray-500 hover:bg-gray-50 cursor-pointer"
                  >
                    {t.hero.allCategories}
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => { setSearchFilters({ category: cat.id }); setShowCategoryDropdown(false); }}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-[#f47c20]/10 hover:text-[#f47c20] transition-colors flex justify-between cursor-pointer"
                    >
                      <span>{language === "en" ? cat.name : cat.nameBn}</span>
                      <span className="text-gray-400 text-xs">({cat.count})</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Button */}
            <div className="md:col-span-2">
              <Button
                onClick={handleSearch}
                className="w-full h-full min-h-[44px] rounded-xl text-base font-semibold bg-[#f47c20] hover:bg-[#e06b10] shadow-lg shadow-[#f47c20]/30"
                size="lg"
              >
                <Search className="w-5 h-5 mr-2" />
                {t.hero.search}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
