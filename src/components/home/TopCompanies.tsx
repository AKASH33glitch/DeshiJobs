"use client";

import React, { useRef } from "react";
import { useTranslation } from "@/i18n";
import { topCompanies } from "@/lib/mock-data";
import { toBanglaNum } from "@/lib/utils";
import { Building2, ChevronLeft, ChevronRight, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TopCompanies() {
  const { t, language } = useTranslation();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-purple-600" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-[#1a3764]">
              {t.sections.topCompanies}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="outline"
              className="rounded-full h-8 w-8"
              onClick={() => scroll("left")}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              className="rounded-full h-8 w-8"
              onClick={() => scroll("right")}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {topCompanies.map((company) => (
            <div
              key={company.id}
              className="flex-shrink-0 w-52 bg-gray-50 hover:bg-white rounded-xl border border-gray-100 hover:border-[#f47c20]/30 p-5 text-center transition-all duration-300 hover:shadow-lg snap-start cursor-pointer group"
            >
              <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
                <Building2 className="w-8 h-8 text-[#1a3764]" />
              </div>
              <h3 className="font-semibold text-sm text-[#1a3764] mb-1 truncate">
                {language === "en" ? company.name : company.nameBn}
              </h3>
              <p className="text-xs text-gray-500 mb-2">{company.industry}</p>
              <div className="flex items-center justify-center gap-1 text-xs text-[#f47c20] font-medium">
                <Briefcase className="w-3.5 h-3.5" />
                {language === "en"
                  ? `${company.jobCount} Jobs`
                  : `${toBanglaNum(company.jobCount)} টি চাকরি`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
