"use client";

import React from "react";
import Link from "next/link";
import { useTranslation } from "@/i18n";
import { quickLinks } from "@/lib/mock-data";
import { toBanglaNum } from "@/lib/utils";
import {
  Building2,
  Sparkles,
  Clock,
  GraduationCap,
  FileText,
  Home,
  Globe,
  Laptop,
  Users,
} from "lucide-react";

const iconMap: Record<string, any> = {
  fulltime: Building2,
  new: Sparkles,
  deadline: Clock,
  intern: GraduationCap,
  contract: FileText,
  parttime: Home,
  overseas: Globe,
  home: Laptop,
  fresher: Users,
};

export function QuickLinks() {
  const { language } = useTranslation();

  return (
    <section className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          {quickLinks.map((link) => {
            const Icon = iconMap[link.type] || Sparkles;
            return (
              <Link
                key={link.type}
                href={link.href}
                className="group flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 hover:bg-[#f47c20]/10 border border-gray-200 hover:border-[#f47c20]/30 text-xs md:text-sm text-gray-600 hover:text-[#f47c20] transition-all duration-200"
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{language === "en" ? link.label : link.labelBn}</span>
                <span className="text-[#f47c20] font-semibold">
                  ({language === "en" ? link.count : toBanglaNum(link.count)})
                </span>
                {link.isNew && (
                  <span className="bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase">
                    new
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
