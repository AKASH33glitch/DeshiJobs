"use client";

import React from "react";
import Link from "next/link";
import { useTranslation } from "@/i18n";
import {
  ExternalLink,
  MessageCircle,
  Link2,
  Video,
  Camera,
  Mail,
  Phone,
  MapPin,
  Smartphone,
} from "lucide-react";

export function Footer() {
  const { t, language } = useTranslation();

  return (
    <footer className="bg-[#0d2137] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Column */}
          <div>
            <div className="mb-4">
              <span className="text-2xl font-extrabold">
                bd<span className="text-[#f47c20]">jobs</span>
                <span className="font-light">.com</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              {language === "en"
                ? "Bangladesh's Largest Job Site. Find your dream job from thousands of vacancies."
                : "বাংলাদেশের সবচেয়ে বড় চাকরির সাইট। হাজার হাজার শূন্যপদ থেকে আপনার স্বপ্নের চাকরি খুঁজুন।"}
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#f47c20]" />
                <span>{language === "en" ? "Dhaka, Bangladesh" : "ঢাকা, বাংলাদেশ"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#f47c20]" />
                <span>+880-2-9612345</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#f47c20]" />
                <span>info@deshijobs.com</span>
              </div>
            </div>
          </div>

          {/* Job Seekers Column */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">
              {t.footer.jobSeekers}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: t.footer.jobsByCategory, href: "/jobs" },
                { label: t.footer.jobsByLocation, href: "/jobs" },
                { label: t.footer.jobsByOrganization, href: "/employers" },
                { label: t.footer.careerAdvice, href: "#" },
                { label: t.footer.resumeService, href: "#" },
                { label: t.footer.faq, href: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#f47c20] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Employers Column */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">
              {t.footer.employers}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: language === "en" ? "Post a Job" : "চাকরি পোস্ট করুন", href: "/employer" },
                { label: language === "en" ? "Resume Search" : "জীবনবৃত্তান্ত খোঁজ", href: "#" },
                { label: language === "en" ? "Recruitment Solutions" : "নিয়োগ সমাধান", href: "#" },
                { label: language === "en" ? "Pricing" : "মূল্য", href: "#" },
                { label: t.footer.faq, href: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#f47c20] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-white">
              {t.footer.connect}
            </h3>
            <div className="flex items-center gap-3 mb-6">
              {[
                { icon: ExternalLink, href: "#", label: "Facebook" },
                { icon: MessageCircle, href: "#", label: "Twitter" },
                { icon: Link2, href: "#", label: "LinkedIn" },
                { icon: Video, href: "#", label: "YouTube" },
                { icon: Camera, href: "#", label: "Instagram" },
              ].map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f47c20] transition-all duration-300 group"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                </Link>
              ))}
            </div>

            <h4 className="font-medium text-sm mb-3">{t.footer.downloadApp}</h4>
            <div className="space-y-2">
              <Link
                href="#"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 rounded-lg px-3 py-2 transition-colors"
              >
                <Smartphone className="w-5 h-5" />
                <div>
                  <div className="text-[10px] text-gray-400">Download on the</div>
                  <div className="text-sm font-medium">App Store</div>
                </div>
              </Link>
              <Link
                href="#"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 rounded-lg px-3 py-2 transition-colors"
              >
                <Smartphone className="w-5 h-5" />
                <div>
                  <div className="text-[10px] text-gray-400">GET IT ON</div>
                  <div className="text-sm font-medium">Google Play</div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-gray-400">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-[#f47c20] transition-colors">
              {t.footer.termsConditions}
            </Link>
            <Link href="#" className="hover:text-[#f47c20] transition-colors">
              {t.footer.privacyPolicy}
            </Link>
            <Link href="#" className="hover:text-[#f47c20] transition-colors">
              {t.footer.siteMap}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
