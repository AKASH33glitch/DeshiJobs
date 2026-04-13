"use client";

import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { useTranslation } from "@/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { jobs } from "@/lib/mock-data";
import Link from "next/link";
import { Briefcase, Building2, MapPin, Target, Settings, X, Plus } from "lucide-react";

export default function ProfilePage() {
  const { data: session, status } = useSession({
    required: true,
    onUnauthenticated() {
      redirect("/");
    },
  });
  const { language } = useTranslation();

  const [title, setTitle] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [editing, setEditing] = useState(false);
  const [newSkill, setNewSkill] = useState("");
  const [loading, setLoading] = useState(true);
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    if (status === "authenticated") {
      Promise.all([
        fetch("/api/profile").then(r => r.json()),
        fetch("/api/apply").then(r => r.json()),
      ]).then(([profileData, appsData]) => {
        setTitle(profileData.title || "");
        setSkills(profileData.skills || []);
        setApplications(Array.isArray(appsData) ? appsData : []);
        setLoading(false);
      }).catch(console.error);
    }
  }, [status]);

  const handleSave = async () => {
    setLoading(true);
    try {
      await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, skills }),
      });
      setEditing(false);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (sk: string) => {
    setSkills(skills.filter((s) => s !== sk));
  };

  const getMatchedJobs = () => {
    if (!skills.length) return [];
    
    const candidateSkillsLower = skills.map(s => s.toLowerCase());
    
    const scoredJobs = jobs.map(job => {
      let matches = 0;
      job.requirements.forEach(req => {
        const reqLower = req.toLowerCase();
        if (candidateSkillsLower.some(skill => reqLower.includes(skill))) {
          matches++;
        }
      });
      const matchScore = Math.min(100, Math.round((matches / Math.max(1, job.requirements.length)) * 100));
      return { ...job, matchScore };
    });

    return scoredJobs.filter(j => j.matchScore > 20).sort((a, b) => b.matchScore - a.matchScore).slice(0, 5);
  };

  if (status === "loading" || loading) {
    return <div className="p-8 text-center text-gray-500">Loading profile...</div>;
  }

  const matchedJobs = getMatchedJobs();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-[#1a3764]">
        {language === "en" ? "My DeshiJobs Profile" : "আমার দেশীজবস প্রোফাইল"}
      </h1>
      
      <div className="bg-white rounded-xl shadow-sm border p-6 mb-8 relative">
        <button 
          onClick={() => setEditing(!editing)}
          className="absolute top-6 right-6 text-gray-500 hover:text-[#f47c20] bg-gray-100 p-2 rounded-full cursor-pointer"
        >
          <Settings className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4 mb-6 pb-6 border-b">
          <div className="w-16 h-16 rounded-full bg-[#f47c20] text-white flex items-center justify-center text-2xl font-bold">
            {session?.user?.name?.[0]?.toUpperCase() || "U"}
          </div>
          <div>
            <h2 className="text-xl font-semibold">{session?.user?.name}</h2>
            {editing ? (
              <Input 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder="Ex: Senior React Developer" 
                className="mt-2 text-sm h-8 w-64"
              />
            ) : (
              <p className="text-gray-500 mt-1">{title || "No professional title set"}</p>
            )}
            <p className="text-xs mt-2 bg-gray-100 text-gray-700 px-2 py-1 rounded-md inline-block">
              Role: {(session?.user as any)?.role}
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-[#f47c20]" />
            {language === "en" ? "My Skills" : "আমার দক্ষতা"}
          </h3>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {skills.map(sk => (
              <span key={sk} className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm flex items-center gap-1 border border-blue-200">
                {sk}
                {editing && (
                  <button onClick={() => removeSkill(sk)} className="text-blue-400 hover:text-blue-800 ml-1 cursor-pointer">
                    <X className="w-3 h-3" />
                  </button>
                )}
              </span>
            ))}
            {skills.length === 0 && !editing && (
              <p className="text-sm text-gray-500 italic">No skills added yet.</p>
            )}
          </div>

          {editing && (
            <div className="flex items-center gap-2 mt-4 max-w-sm">
              <Input 
                value={newSkill} 
                onChange={e => setNewSkill(e.target.value)}
                placeholder="Add a new skill (e.g. React, Java, Marketing)" 
                onKeyDown={(e) => e.key === "Enter" && addSkill()}
              />
              <Button onClick={addSkill} variant="secondary" size="icon">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}

          {editing && (
            <div className="mt-8 pt-4 border-t flex justify-end gap-3">
              <Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
              <Button onClick={handleSave} className="bg-[#f47c20] hover:bg-[#d0691b] cursor-pointer">Save Profile</Button>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
        <h3 className="font-semibold text-xl mb-6 flex items-center gap-2">
          <Briefcase className="w-6 h-6 text-[#f47c20]" />
          {language === "en" ? "My Applied Jobs" : "আবেদনকৃত চাকরি"}
          {applications.length > 0 && (
            <span className="ml-auto text-sm font-normal text-gray-500">{applications.length} application{applications.length > 1 ? "s" : ""}</span>
          )}
        </h3>

        {applications.length === 0 ? (
          <p className="text-gray-500 italic text-sm">You haven't applied to any jobs yet.</p>
        ) : (
          <div className="space-y-3">
            {applications.map((app: any) => (
              <div key={app.id} className="flex items-center justify-between border rounded-xl px-5 py-4">
                <div>
                  <p className="font-semibold text-[#1a3764]">{app.jobTitle}</p>
                  <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-1">
                    <Building2 className="w-4 h-4" /> {app.company}
                  </p>
                  {app.cvPath && (
                    <a
                      href={app.cvPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#f47c20] hover:underline flex items-center gap-1 mt-1.5"
                    >
                      📄 View Submitted CV
                    </a>
                  )}
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <span className="inline-block text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium">{app.status}</span>
                  <p className="text-xs text-gray-400 mt-1">{new Date(app.appliedAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h3 className="font-semibold text-xl mb-6 flex items-center gap-2">
          <Briefcase className="w-6 h-6 text-[#1a3764]" />
          {language === "en" ? "Recommended Jobs for You" : "আপনার জন্য প্রস্তাবিত চাকরি"}
        </h3>
        
        {skills.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>Add some skills to your profile to see matched jobs!</p>
          </div>
        ) : matchedJobs.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No highly matched jobs found. Try checking our general job board.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {matchedJobs.map(job => (
              <Link key={job.id} href={`/jobs/${job.id}`} className="block relative group">
                <div className="border rounded-xl p-5 hover:border-[#f47c20] transition-colors relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-[#f47c20] text-white px-3 py-1.5 rounded-bl-xl font-medium text-sm">
                    {job.matchScore}% Match
                  </div>
                  <h4 className="font-semibold text-lg text-[#1a3764] group-hover:text-[#f47c20] transition-colors pr-16">
                    {language === "en" ? job.title : job.titleBn}
                  </h4>
                  <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600">
                    <span className="flex items-center gap-1.5"><Building2 className="w-4 h-4 text-gray-400"/> {language === "en" ? job.company : job.companyBn}</span>
                    <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-gray-400"/> {language === "en" ? job.location : job.locationBn}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
