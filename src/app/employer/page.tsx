"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoginModal, SignupModal } from "@/components/auth/AuthModals";
import { useTranslation } from "@/i18n";
import { categories, locations } from "@/lib/mock-data";
import {
  Briefcase,
  Building2,
  MapPin,
  FileText,
  Calendar,
  DollarSign,
  CheckCircle2,
  Send,
} from "lucide-react";

export default function EmployerPage() {
  const { t, language } = useTranslation();
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center p-8 bg-white rounded-2xl shadow-xl max-w-md mx-4">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-[#1a3764] mb-3">
              {language === "en" ? "Job Posted Successfully!" : "চাকরি সফলভাবে পোস্ট হয়েছে!"}
            </h2>
            <p className="text-gray-500 mb-6">
              {language === "en"
                ? "Your job posting has been submitted for review. It will be live within 24 hours."
                : "আপনার চাকরি পোস্ট পর্যালোচনার জন্য জমা দেওয়া হয়েছে। এটি ২৪ ঘন্টার মধ্যে লাইভ হবে।"}
            </p>
            <Button onClick={() => setSubmitted(false)} size="lg" className="rounded-full px-8">
              {language === "en" ? "Post Another Job" : "আরেকটি চাকরি পোস্ট করুন"}
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-[#f47c20]/10 flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-[#f47c20]" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#1a3764]">
                {t.employer.postJobTitle}
              </h1>
              <p className="text-gray-500 mt-2">
                {language === "en"
                  ? "Reach millions of qualified candidates"
                  : "লক্ষ লক্ষ যোগ্য প্রার্থীদের কাছে পৌঁছান"}
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-5"
            >
              {/* Company Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <Building2 className="w-4 h-4 inline mr-1.5" />
                  {t.employer.companyName}
                </label>
                <Input placeholder={language === "en" ? "Enter company name" : "প্রতিষ্ঠানের নাম লিখুন"} required />
              </div>

              {/* Job Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <Briefcase className="w-4 h-4 inline mr-1.5" />
                  {t.employer.jobTitle}
                </label>
                <Input placeholder={language === "en" ? "Enter job title" : "পদের নাম লিখুন"} required />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t.employer.jobCategory}
                </label>
                <select className="w-full h-10 px-3 py-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#f47c20]" required>
                  <option value="">{language === "en" ? "Select category" : "ক্যাটাগরি নির্বাচন করুন"}</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {language === "en" ? cat.name : cat.nameBn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <MapPin className="w-4 h-4 inline mr-1.5" />
                  {t.employer.jobLocation}
                </label>
                <select className="w-full h-10 px-3 py-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#f47c20]" required>
                  <option value="">{language === "en" ? "Select location" : "স্থান নির্বাচন করুন"}</option>
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {language === "en" ? loc.name : loc.nameBn}
                    </option>
                  ))}
                </select>
              </div>

              {/* Salary */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <DollarSign className="w-4 h-4 inline mr-1.5" />
                  {t.employer.salaryRange}
                </label>
                <Input placeholder={language === "en" ? "e.g., Tk. 30,000 - 50,000" : "যেমনঃ ৳ ৩০,০০০ - ৫০,০০০"} />
              </div>

              {/* Deadline */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <Calendar className="w-4 h-4 inline mr-1.5" />
                  {t.employer.deadlineDate}
                </label>
                <Input type="date" required />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <FileText className="w-4 h-4 inline mr-1.5" />
                  {t.employer.jobDescription}
                </label>
                <textarea
                  rows={5}
                  className="w-full px-3 py-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#f47c20] resize-vertical"
                  placeholder={language === "en" ? "Describe the job role, responsibilities..." : "চাকরির বিবরণ, দায়িত্ব..."}
                  required
                />
              </div>

              {/* Requirements */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {t.employer.requirements}
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#f47c20] resize-vertical"
                  placeholder={language === "en" ? "List requirements, one per line..." : "যোগ্যতা তালিকা, প্রতি লাইনে একটি..."}
                  required
                />
              </div>

              {/* Submit */}
              <Button type="submit" size="lg" className="w-full rounded-full font-semibold text-base">
                <Send className="w-4 h-4 mr-2" />
                {t.employer.publish}
              </Button>
            </form>

            {/* Future Backend Comment */}
            {/* 
              // TODO: Connect to Supabase/Prisma backend
              // import { createClient } from '@supabase/supabase-js'
              // const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)
              // const { data, error } = await supabase.from('jobs').insert({...formData})
            */}
          </div>
        </div>
      </main>
      <Footer />
      <LoginModal />
      <SignupModal />
    </>
  );
}
