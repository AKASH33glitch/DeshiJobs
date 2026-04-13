"use client";

import React, { useState, useRef } from "react";
import { useSession } from "next-auth/react";
import { useAppStore } from "@/lib/store";
import { useTranslation } from "@/i18n";
import { getJobById } from "@/lib/mock-data";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MapPin, Briefcase, DollarSign, Building2, GraduationCap,
  Users, Calendar, Share2, Heart, CheckCircle2, Globe,
  Flame, Star, Sparkles, Send, Loader2, Upload, FileText, X,
} from "lucide-react";
import { toBanglaNum } from "@/lib/utils";

export function JobDetailModal() {
  const { t, language } = useTranslation();
  const { selectedJobId, setSelectedJobId, setLoginModalOpen } = useAppStore();
  const { data: session } = useSession();
  const job = selectedJobId ? getJobById(selectedJobId) : null;

  const [applyState, setApplyState] = useState<"idle" | "loading" | "success" | "error" | "already">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvUploadState, setCvUploadState] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [cvPath, setCvPath] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!job) return null;

  const title = language === "en" ? job.title : job.titleBn;
  const company = language === "en" ? job.company : job.companyBn;
  const location = language === "en" ? job.location : job.locationBn;
  const salary = language === "en" ? job.salary : job.salaryBn;
  const experience = language === "en" ? job.experience : job.experienceBn;
  const description = language === "en" ? job.description : job.descriptionBn;
  const requirements = language === "en" ? job.requirements : job.requirementsBn;
  const responsibilities = language === "en" ? job.responsibilities : job.responsibilitiesBn;
  const education = language === "en" ? job.education : job.educationBn;
  const benefits = language === "en" ? job.benefits : job.benefitsBn;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCvFile(file);
    setCvUploadState("uploading");

    const formData = new FormData();
    formData.append("cv", file);

    try {
      const res = await fetch("/api/upload-cv", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setCvUploadState("error");
        setErrorMsg(data.error || "CV upload failed.");
      } else {
        setCvPath(data.cvPath);
        setCvUploadState("done");
      }
    } catch {
      setCvUploadState("error");
      setErrorMsg("CV upload failed. Please try again.");
    }
  };

  const removeCV = () => {
    setCvFile(null);
    setCvPath(null);
    setCvUploadState("idle");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleApply = async () => {
    if (!session?.user) {
      setSelectedJobId(null);
      setLoginModalOpen(true);
      return;
    }

    setApplyState("loading");
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: job.id, jobTitle: job.title, company: job.company, cvPath }),
      });
      const data = await res.json();

      if (res.status === 409) {
        setApplyState("already");
      } else if (!res.ok) {
        setErrorMsg(data.error || "Something went wrong.");
        setApplyState("error");
      } else {
        setApplyState("success");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setApplyState("error");
    }
  };

  const handleClose = () => {
    setApplyState("idle");
    setErrorMsg("");
    setCvFile(null);
    setCvPath(null);
    setCvUploadState("idle");
    setSelectedJobId(null);
  };

  return (
    <Dialog open={!!selectedJobId} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            {job.isHot && <Badge variant="hot"><Flame className="w-3 h-3 mr-1" />{t.jobCard.hot}</Badge>}
            {job.isPremium && <Badge variant="premium"><Star className="w-3 h-3 mr-1" />{t.jobCard.premium}</Badge>}
            {job.isNew && <Badge variant="new"><Sparkles className="w-3 h-3 mr-1" />{t.jobCard.new}</Badge>}
            {job.isOverseas && <Badge variant="overseas"><Globe className="w-3 h-3 mr-1" />{language === "en" ? job.country : job.countryBn}</Badge>}
          </div>
          <DialogTitle className="text-xl md:text-2xl text-[#1a3764]">{title}</DialogTitle>
          <DialogDescription className="text-base text-gray-600 flex items-center gap-1.5 mt-1">
            <Building2 className="w-4 h-4" /> {company}
          </DialogDescription>
        </DialogHeader>

        {/* Key Info Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 py-4 border-y">
          <InfoCard icon={MapPin} label={t.jobDetail.location} value={location} />
          <InfoCard icon={DollarSign} label={t.jobDetail.salary} value={salary} />
          <InfoCard icon={Briefcase} label={t.jobDetail.experience} value={experience} />
          <InfoCard icon={GraduationCap} label={t.jobDetail.education} value={education} />
          <InfoCard icon={Users} label={t.jobCard.vacancy} value={language === "en" ? `${job.vacancies}` : toBanglaNum(job.vacancies)} />
          <InfoCard icon={Calendar} label={t.jobCard.deadline} value={new Date(job.deadline).toLocaleDateString(language === "en" ? "en-US" : "bn-BD")} />
        </div>

        {/* Description */}
        <div>
          <h3 className="font-semibold text-[#1a3764] mb-2">{t.jobDetail.jobDescription}</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
        </div>

        {/* Responsibilities */}
        <div>
          <h3 className="font-semibold text-[#1a3764] mb-2">{t.jobDetail.responsibilities}</h3>
          <ul className="space-y-1.5">
            {responsibilities.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        </div>

        {/* Requirements */}
        <div>
          <h3 className="font-semibold text-[#1a3764] mb-2">{t.jobDetail.requirements}</h3>
          <ul className="space-y-1.5">
            {requirements.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                {r}
              </li>
            ))}
          </ul>
        </div>

        {/* Benefits */}
        <div>
          <h3 className="font-semibold text-[#1a3764] mb-2">{t.jobDetail.benefits}</h3>
          <div className="flex flex-wrap gap-2">
            {benefits.map((b, i) => (
              <Badge key={i} variant="outline" className="text-xs">{b}</Badge>
            ))}
          </div>
        </div>

        {/* CV Upload Section */}
        {applyState !== "success" && applyState !== "already" && (
          <div className="border rounded-xl p-4 bg-gray-50">
            <h3 className="font-semibold text-sm text-[#1a3764] mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#f47c20]" />
              Attach Your CV / Resume <span className="text-gray-400 font-normal">(Optional)</span>
            </h3>

            {!cvFile ? (
              <label
                htmlFor="cv-upload"
                className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#f47c20] hover:bg-orange-50 transition-colors"
              >
                <Upload className="w-7 h-7 text-gray-400 mb-2" />
                <span className="text-sm text-gray-500">Click to upload PDF or Word document</span>
                <span className="text-xs text-gray-400 mt-1">Max size: 5MB</span>
                <input
                  id="cv-upload"
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>
            ) : (
              <div className="flex items-center justify-between bg-white border rounded-lg px-4 py-3">
                <div className="flex items-center gap-3">
                  {cvUploadState === "uploading" ? (
                    <Loader2 className="w-5 h-5 text-[#f47c20] animate-spin flex-shrink-0" />
                  ) : cvUploadState === "done" ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  ) : (
                    <FileText className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-gray-700 truncate max-w-[200px]">{cvFile.name}</p>
                    <p className="text-xs text-gray-400">{(cvFile.size / 1024).toFixed(0)} KB · {cvUploadState === "uploading" ? "Uploading..." : cvUploadState === "done" ? "Ready" : "Upload failed"}</p>
                  </div>
                </div>
                <button onClick={removeCV} className="text-gray-400 hover:text-red-500 cursor-pointer ml-2">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Status feedback */}
        {applyState === "success" && (
          <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-medium">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            Application submitted successfully! {cvPath ? "Your CV was included." : ""} Track it in your profile.
          </div>
        )}
        {applyState === "already" && (
          <div className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-700 text-sm font-medium">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            You have already applied for this position.
          </div>
        )}
        {applyState === "error" && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {errorMsg}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-4 border-t">
          {applyState === "success" || applyState === "already" ? (
            <Button size="lg" className="flex-1 rounded-full font-semibold text-base bg-green-600 hover:bg-green-700" disabled>
              <CheckCircle2 className="w-4 h-4 mr-2" />
              {applyState === "already" ? "Already Applied" : "Application Sent!"}
            </Button>
          ) : (
            <Button
              size="lg"
              className="flex-1 rounded-full font-semibold text-base cursor-pointer"
              onClick={handleApply}
              disabled={applyState === "loading" || cvUploadState === "uploading"}
            >
              {applyState === "loading"
                ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...</>
                : <><Send className="w-4 h-4 mr-2" />{t.jobDetail.applyNow}</>
              }
            </Button>
          )}
          <Button size="lg" variant="outline" className="rounded-full cursor-pointer">
            <Heart className="w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full cursor-pointer">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function InfoCard({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2 p-2 rounded-lg bg-gray-50">
      <Icon className="w-4 h-4 text-[#f47c20] mt-0.5 flex-shrink-0" />
      <div>
        <p className="text-[10px] text-gray-400 uppercase tracking-wide">{label}</p>
        <p className="text-xs font-medium text-gray-700">{value}</p>
      </div>
    </div>
  );
}
