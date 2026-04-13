"use client";

import React from "react";
import { useAppStore } from "@/lib/store";
import { useTranslation } from "@/i18n";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toBanglaNum } from "@/lib/utils";
import type { Job } from "@/types";
import {
  MapPin,
  Briefcase,
  Clock,
  DollarSign,
  Building2,
  Users,
  ArrowRight,
  Flame,
  Star,
  Sparkles,
  Globe,
} from "lucide-react";

interface JobCardProps {
  job: Job;
  compact?: boolean;
}

export function JobCard({ job, compact = false }: JobCardProps) {
  const { language } = useTranslation();
  const { t } = useTranslation();
  const setSelectedJobId = useAppStore((s) => s.setSelectedJobId);

  const title = language === "en" ? job.title : job.titleBn;
  const company = language === "en" ? job.company : job.companyBn;
  const location = language === "en" ? job.location : job.locationBn;
  const salary = language === "en" ? job.salary : job.salaryBn;
  const experience = language === "en" ? job.experience : job.experienceBn;

  const daysLeft = Math.max(0, Math.ceil((new Date(job.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)));

  return (
    <div
      className={`group bg-white rounded-xl border border-gray-100 hover:border-[#f47c20]/30 hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden ${
        job.isPremium ? "ring-1 ring-yellow-300/50 bg-gradient-to-r from-yellow-50/30 to-white" : ""
      } ${job.isHot ? "border-l-4 border-l-red-500" : ""}`}
      onClick={() => setSelectedJobId(job.id)}
    >
      <div className={`p-4 ${compact ? "p-3" : "p-4 md:p-5"}`}>
        {/* Badges */}
        <div className="flex items-center gap-1.5 mb-2 flex-wrap">
          {job.isHot && (
            <Badge variant="hot" className="gap-1">
              <Flame className="w-3 h-3" /> {t.jobCard.hot}
            </Badge>
          )}
          {job.isPremium && (
            <Badge variant="premium" className="gap-1">
              <Star className="w-3 h-3" /> {t.jobCard.premium}
            </Badge>
          )}
          {job.isNew && (
            <Badge variant="new" className="gap-1">
              <Sparkles className="w-3 h-3" /> {t.jobCard.new}
            </Badge>
          )}
          {job.isOverseas && (
            <Badge variant="overseas" className="gap-1">
              <Globe className="w-3 h-3" /> {language === "en" ? job.country : job.countryBn}
            </Badge>
          )}
          {job.isUrgent && <Badge variant="urgent">{t.jobCard.urgent}</Badge>}
        </div>

        {/* Title */}
        <h3 className="font-semibold text-[#1a3764] group-hover:text-[#f47c20] transition-colors text-sm md:text-base leading-snug mb-1.5 line-clamp-2">
          {title}
        </h3>

        {/* Company */}
        <div className="flex items-center gap-1.5 text-sm text-gray-600 mb-2">
          <Building2 className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
          <span className="truncate">{company}</span>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-gray-500 mb-3">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-gray-400" />
            <span className="truncate">{location}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-gray-400" />
            <span className="truncate">{salary}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5 text-gray-400" />
            <span className="truncate">{experience}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-gray-400" />
            <span>
              {t.jobCard.vacancy}: {language === "en" ? job.vacancies : toBanglaNum(job.vacancies)}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <Clock className="w-3.5 h-3.5" />
            <span>
              {t.jobCard.deadline}:{" "}
              <span className={daysLeft <= 3 ? "text-red-500 font-medium" : "text-gray-600"}>
                {language === "en" ? `${daysLeft} days left` : `${toBanglaNum(daysLeft)} দিন বাকি`}
              </span>
            </span>
          </div>
          <Button
            size="sm"
            className="rounded-full text-xs h-7 px-3 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedJobId(job.id);
            }}
          >
            {t.jobCard.apply}
            <ArrowRight className="w-3 h-3 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
