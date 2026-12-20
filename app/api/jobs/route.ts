
import { NextResponse } from "next/server";

const JOB_API_URL = "https://www.arbeitnow.com/api/job-board-api";

export async function GET() {
  try {
    const response = await fetch(JOB_API_URL, {
      next: { revalidate: 1800 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: "Job service is temporarily unavailable." },
        { status: 502 }
      );
    }

    const result = await response.json();

    const jobs = (result.data || []).map((job: any) => ({
      id: job.slug,
      title: job.title,
      company: job.company_name,
      location: job.location,
      description: job.description,
      url: job.url,
      createdAt: job.created_at,
      tags: job.tags || [],
      jobType: job.job_types || [],
      remote: job.remote || false,
    }));

    return NextResponse.json({
      success: true,
      total: jobs.length,
      jobs,
      source: "Arbeitnow",
    });
  } catch (error) {
    console.error("Jobs API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch jobs right now." },
      { status: 500 }
    );
  }
}
