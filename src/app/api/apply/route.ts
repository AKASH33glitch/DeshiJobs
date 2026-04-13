import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// POST: Apply for a job
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || !(session.user as any).id) {
      return NextResponse.json({ error: "Please log in to apply for jobs." }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const body = await req.json();
    const { jobId, jobTitle, company, cvPath } = body;

    if (!jobId || !jobTitle || !company) {
      return NextResponse.json({ error: "Missing job information." }, { status: 400 });
    }

    // Check if already applied
    const existing = await prisma.application.findFirst({
      where: { userId, jobId },
    });

    if (existing) {
      return NextResponse.json({ error: "Already applied." }, { status: 409 });
    }

    const application = await prisma.application.create({
      data: { userId, jobId, jobTitle, company, cvPath: cvPath || null },
    });

    return NextResponse.json({ success: true, application });
  } catch (error: any) {
    console.error("[API/APPLY POST ERROR]", error);
    return NextResponse.json({ error: error.message || "Server error." }, { status: 500 });
  }
}

// GET: Fetch all applications for the logged-in user
export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || !(session.user as any).id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const applications = await prisma.application.findMany({
      where: { userId },
      orderBy: { appliedAt: "desc" },
    });

    return NextResponse.json(applications);
  } catch (error: any) {
    console.error("[API/APPLY GET ERROR]", error);
    return NextResponse.json({ error: error.message || "Server error." }, { status: 500 });
  }
}
