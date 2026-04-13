"use client";

import React from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { useTranslation } from "@/i18n";
import { Button } from "@/components/ui/button";

export default function AdminDashboardPage() {
  const { data: session, status } = useSession({
    required: true,
    onUnauthenticated() {
      redirect("/");
    },
  });
  
  const { language } = useTranslation();

  if (status === "loading") {
    return <div className="p-8 text-center">Loading...</div>;
  }

  // Redirect if not admin
  if ((session?.user as any)?.role !== "ADMIN") {
    redirect("/");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 min-h-[70vh]">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-[#1a3764]">
          {language === "en" ? "Admin Dashboard" : "অ্যাডমিন ড্যাশবোর্ড"}
        </h1>
        <Button>
          {language === "en" ? "+ Add New Job" : "+ নতুন চাকরি যোগ করুন"}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-gray-500 mb-2">Total Users</h3>
          <p className="text-3xl font-bold text-[#1a3764]">--</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-gray-500 mb-2">Total Jobs Posted</h3>
          <p className="text-3xl font-bold text-[#f47c20]">52</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-gray-500 mb-2">Total Applications</h3>
          <p className="text-3xl font-bold text-green-600">--</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b bg-gray-50">
          <h3 className="font-semibold text-gray-700">Recent Users</h3>
        </div>
        <div className="p-6 text-gray-500 text-center italic">
          Run the database logic to fetch actual users here.
        </div>
      </div>
    </div>
  );
}
