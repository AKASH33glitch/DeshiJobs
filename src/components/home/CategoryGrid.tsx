"use client";

import React from "react";
import Link from "next/link";
import { useTranslation } from "@/i18n";
import { categories } from "@/lib/mock-data";
import { toBanglaNum } from "@/lib/utils";
import {
  Calculator,
  Landmark,
  Truck,
  GraduationCap,
  Wrench,
  Shirt,
  Users,
  Briefcase,
  Monitor,
  TrendingUp,
  HeartPulse,
  HandHeart,
  Microscope,
  Plane,
  Palette,
  Factory,
  Signal,
  Shield,
  Scale,
  Megaphone,
} from "lucide-react";

const iconMap: Record<string, any> = {
  "1": Calculator,
  "2": Landmark,
  "3": Truck,
  "4": GraduationCap,
  "5": Wrench,
  "6": Shirt,
  "7": Users,
  "8": Briefcase,
  "9": Monitor,
  "10": TrendingUp,
  "11": HeartPulse,
  "12": HandHeart,
  "13": Microscope,
  "14": Plane,
  "15": Palette,
  "16": Factory,
  "17": Signal,
  "18": Shield,
  "19": Scale,
  "20": Megaphone,
};

export function CategoryGrid() {
  const { t, language } = useTranslation();

  return (
    <section className="py-10 md:py-14 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1a3764]">
            {t.sections.categoryTitle}
          </h2>
          <div className="w-20 h-1 bg-[#f47c20] mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {categories.map((cat) => {
            const Icon = iconMap[cat.id] || Briefcase;
            return (
              <Link
                key={cat.id}
                href={`/jobs?category=${cat.id}`}
                className="group bg-white rounded-xl border border-gray-100 hover:border-[#f47c20]/40 p-4 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-[#f47c20]/10 group-hover:bg-[#f47c20] flex items-center justify-center mx-auto mb-3 transition-all duration-300">
                  <Icon className="w-6 h-6 text-[#f47c20] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xs md:text-sm font-medium text-gray-700 group-hover:text-[#1a3764] transition-colors mb-1 line-clamp-2">
                  {language === "en" ? cat.name : cat.nameBn}
                </h3>
                <p className="text-xs text-[#f47c20] font-semibold">
                  {language === "en" ? `${cat.count} Jobs` : `${toBanglaNum(cat.count)} টি চাকরি`}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
