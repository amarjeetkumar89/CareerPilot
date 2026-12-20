"use client";

import ResumeStudioPage from "./resume-studio/page";
import InterviewPrepPage from "@/components/interview-prep";
import { useEffect, useMemo, useState } from "react";
import LogoutButton from "@/components/logout-button";
import {
  ArrowRight, ArrowUpRight, Bell, Bookmark, BriefcaseBusiness, Check, ChevronDown,
  CircleHelp, FileText, Gauge, GraduationCap, LayoutDashboard, LogOut, Menu,
  MessageSquareText, Search, Settings, ShieldCheck, Sparkles, Target, TrendingUp,
  Upload, UserRound, X, Zap, Plus, Clock3, MapPin, Building2, CalendarDays
} from "lucide-react";

type Job = {
  role: string;
  company: string;
  location: string;
  type: string;
  match: number;
  salary: string;
  color: string;
  experience?: string;
  mode?: string;
  posted?: string;
  skills?: string[];
  description?: string;
  url?: string;
};

const jobs: Job[] = [
  {
    role: "Frontend Developer",
    company: "Northstar Labs",
    location: "Remote · India",
    type: "Full-time",
    match: 96,
    salary: "₹6–9 LPA",
    color: "blue",
    experience: "Fresher",
    mode: "Remote",
    posted: "2 days ago",
    skills: ["React", "JavaScript", "CSS"],
    description: "Build responsive interfaces and work with the product engineering team."
  },
  {
    role: "React Developer Intern",
    company: "PixelCraft Technologies",
    location: "Noida, Uttar Pradesh",
    type: "Internship",
    match: 94,
    salary: "₹12–18k/mo",
    color: "violet",
    experience: "Fresher",
    mode: "On-site",
    posted: "1 day ago",
    skills: ["React", "HTML", "JavaScript"],
    description: "Work on real-world web projects with experienced developers."
  },
  {
    role: "Junior Software Engineer",
    company: "Vertex Digital",
    location: "Bengaluru, India",
    type: "Full-time",
    match: 91,
    salary: "₹4–6 LPA",
    color: "amber",
    experience: "Fresher",
    mode: "Hybrid",
    posted: "3 days ago",
    skills: ["Java", "SQL", "DSA"],
    description: "Join the engineering team to develop and maintain software applications."
  },
  {
    role: "UI/UX Design Intern",
    company: "Orbit Works",
    location: "Remote · India",
    type: "Internship",
    match: 89,
    salary: "₹15–25k/mo",
    color: "violet",
    experience: "Fresher",
    mode: "Remote",
    posted: "Today",
    skills: ["Figma", "Wireframing", "UI Design"],
    description: "Assist in designing user-friendly digital products and prototypes."
  },
  {
    role: "Python Developer",
    company: "CodeBridge Systems",
    location: "Gurugram, India",
    type: "Full-time",
    match: 88,
    salary: "₹4–7 LPA",
    color: "blue",
    experience: "0–1 year",
    mode: "On-site",
    posted: "4 days ago",
    skills: ["Python", "Django", "SQL"],
    description: "Develop backend features and support application development."
  },
  {
    role: "Data Analyst Intern",
    company: "Insight Analytics",
    location: "Pune, India",
    type: "Internship",
    match: 87,
    salary: "₹10–20k/mo",
    color: "amber",
    experience: "Fresher",
    mode: "Hybrid",
    posted: "2 days ago",
    skills: ["Excel", "SQL", "Power BI"],
    description: "Assist with data cleaning, reporting and business insights."
  },
  {
    role: "Backend Developer",
    company: "CloudNova",
    location: "Remote · India",
    type: "Full-time",
    match: 86,
    salary: "₹5–8 LPA",
    color: "blue",
    experience: "0–1 year",
    mode: "Remote",
    posted: "5 days ago",
    skills: ["Node.js", "MongoDB", "REST API"],
    description: "Build APIs and contribute to scalable backend services."
  },
  {
    role: "Digital Marketing Intern",
    company: "BrandOrbit",
    location: "Delhi, India",
    type: "Internship",
    match: 84,
    salary: "₹8–15k/mo",
    color: "violet",
    experience: "Fresher",
    mode: "On-site",
    posted: "Today",
    skills: ["SEO", "Social Media", "Content"],
    description: "Support digital campaigns, content planning and marketing research."
  },
  {
    role: "QA Tester",
    company: "QualityFirst Tech",
    location: "Hyderabad, India",
    type: "Full-time",
    match: 82,
    salary: "₹3–5 LPA",
    color: "amber",
    experience: "Fresher",
    mode: "Hybrid",
    posted: "6 days ago",
    skills: ["Manual Testing", "Jira", "Testing"],
    description: "Test applications, identify issues and document bugs."
  },
  {
    role: "Full Stack Developer Intern",
    company: "BuildStack",
    location: "Remote · India",
    type: "Internship",
    match: 90,
    salary: "₹15–25k/mo",
    color: "blue",
    experience: "Fresher",
    mode: "Remote",
    posted: "1 day ago",
    skills: ["React", "Node.js", "MongoDB"],
    description: "Contribute to frontend and backend development in a project team."
  }
];

const nav = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Resume Studio", icon: FileText },
  { label: "Find Jobs", icon: BriefcaseBusiness },
 { label: "Interview Prep", icon: MessageSquareText },
  { label: "Career Roadmap", icon: GraduationCap }
];

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [mobileNav, setMobileNav] = useState(false);
  const [showAi, setShowAi] = useState(false);
  const [aiTask, setAiTask] = useState<"resume"|"cover-letter"|"career-plan"|"interview"|"ats">("career-plan");
  const [details, setDetails] = useState("");
  const [aiResult, setAiResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);

  const filteredJobs = useMemo(() => jobs.filter(j => `${j.role} ${j.company} ${j.location}`.toLowerCase().includes(query.toLowerCase())), [query]);

  async function runAI() {
    setLoading(true); setAiResult("");
    try {
      const response = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ task: aiTask, details }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to generate content.");
      setAiResult(data.result);
    } catch (e) {
      setAiResult(e instanceof Error ? e.message : "Unable to generate content.");
    } finally { setLoading(false); }
  }

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-mark"><Sparkles size={19}/></div><span>career<span className="brand-light">pilot</span><sup>AI</sup></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list">
          {nav.map(item => <button key={item.label} className={`nav-item ${active===item.label?"active":""}`} onClick={() => {setActive(item.label);setMobileNav(false);}}>
            <item.icon size={18}/><span>{item.label}</span>{item.label==="Find Jobs" && <span className="nav-count">12</span>}
          </button>)}
        </nav>
        <div className="sidebar-divider"/>
        <div className="workspace-label">YOUR ACCOUNT</div>
        <button className="nav-item" onClick={()=>notify("Profile settings are coming soon.")}><UserRound size={18}/>Profile</button>
        <button className="nav-item" onClick={()=>notify("Settings are coming soon.")}><Settings size={18}/>Settings</button>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><Zap size={16}/></div>
            <strong>Make your next move</strong>
            <p>Unlock more AI tools and get ahead with Pro.</p>
            <button onClick={()=>notify("Plans will be available when billing is connected.")}>Explore Pro <ArrowUpRight size={14}/></button>
          </div>
          <button className="user-mini" onClick={()=>setProfileOpen(!profileOpen)}>
            <div className="avatar">AK</div><div className="user-meta"><strong>Alex Kumar</strong><span>Free workspace</span></div><ChevronDown size={15}/>
          </button>
          {profileOpen && <div className="profile-pop"><button onClick={()=>notify("Profile settings are coming soon.")}><UserRound size={15}/>My profile</button><LogoutButton/></div>}
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={()=>setMobileNav(!mobileNav)}><Menu size={20}/></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div>
          <div className="top-actions">
            <div className="status-pill"><span/> All systems normal</div>
            <button className="icon-button" aria-label="Notifications" onClick={()=>notify("You're all caught up.")}><Bell size={18}/><i/></button>
            <div className="top-avatar">AK</div>
          </div>
        </header>

        <div className="content">
          {active==="Overview" ? <Overview onOpenAI={(task)=>{setAiTask(task);setShowAi(true);}} onNavigate={setActive} onNotify={notify} saved={saved} setSaved={setSaved}/> :
            active==="Find Jobs" ? <JobsPage query={query} setQuery={setQuery} filteredJobs={filteredJobs} saved={saved} setSaved={setSaved} onNotify={notify}/> :
            active==="Resume Studio" ? <ResumeStudioPage /> :
           active==="Interview Prep" ? <InterviewPrepPage /> :
            active==="Career Roadmap" ? <ToolPage title="Your career roadmap" eyebrow="SMALL STEPS, REAL MOMENTUM" description="Turn your next career goal into a practical plan you can follow." action="Generate my roadmap" onAction={()=>{setAiTask("career-plan");setShowAi(true);}} icon={<Target/>}/> :
            <Overview onOpenAI={(task)=>{setAiTask(task);setShowAi(true);}} onNavigate={setActive} onNotify={notify} saved={saved} setSaved={setSaved}/>}
        </div>
      </section>

      {showAi && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowAi(false);}}>
        <div className="ai-modal">
          <div className="modal-head"><div><div className="eyebrow"><Sparkles size={13}/> CAREERPILOT AI</div><h2>Your next step, made clearer.</h2><p>Share a little context. We’ll help you turn it into something actionable.</p></div><button className="icon-button" onClick={()=>setShowAi(false)}><X size={19}/></button></div>
          <label className="field-label">WHAT WOULD YOU LIKE HELP WITH?</label>
          <select value={aiTask} onChange={e=>setAiTask(e.target.value as typeof aiTask)} className="select-field">
            <option value="career-plan">Career roadmap</option><option value="resume">Resume draft</option><option value="ats">Resume vs job description review</option><option value="cover-letter">Cover letter</option><option value="interview">Interview preparation</option>
          </select>
          <label className="field-label">ADD YOUR DETAILS</label>
          <textarea value={details} onChange={e=>setDetails(e.target.value)} placeholder="For example: I'm a final-year computer science student with React, JavaScript and two college projects. I'm looking for a frontend developer role..." rows={6}/>
          <button className="primary-button full-button" disabled={loading||details.trim().length<10} onClick={runAI}>{loading?"Working on it…": "Generate with AI"} <Sparkles size={16}/></button>
          {aiResult && <div className="ai-result"><div className="result-title"><Check size={16}/> Your result</div><pre>{aiResult}</pre></div>}
          <p className="privacy-note"><ShieldCheck size={13}/> Your information is sent securely to the configured AI provider for this request.</p>
        </div>
      </div>}
      {toast && <div className="toast"><Check size={16}/>{toast}</div>}
    </main>
  );
}

function Overview({onOpenAI,onNavigate,onNotify,saved,setSaved}:{onOpenAI:(task:"resume"|"cover-letter"|"career-plan"|"interview"|"ats")=>void;onNavigate:(s:string)=>void;onNotify:(s:string)=>void;saved:string[];setSaved:(v:string[])=>void}) {
  return <>
    <div className="welcome-row"><div><div className="eyebrow">MONDAY, DECEMBER 14, 2026</div><h1>Good morning, Alex <span className="wave">✳</span></h1><p className="subheading">A little progress today goes a long way. Here's your career at a glance.</p></div><button className="secondary-button" onClick={()=>onOpenAI("career-plan")}><Sparkles size={16}/> Ask CareerPilot</button></div>
    <div className="hero-card"><div className="hero-copy"><div className="hero-tag"><span/> YOUR CAREER, IN MOTION</div><h2>Make your next move<br/><em>your best one yet.</em></h2><p>Get clarity on where you stand, what to work on, and where to go next.</p><button className="hero-button" onClick={()=>onOpenAI("career-plan")}>Build my career plan <ArrowRight size={16}/></button></div><div className="hero-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit-core"><Sparkles size={30}/></div><div className="float-card float-top"><div className="float-icon green"><TrendingUp size={16}/></div><div><strong>Career momentum</strong><span>Looking good</span></div></div><div className="float-card float-bottom"><div className="float-icon purple"><Target size={16}/></div><div><strong>Next milestone</strong><span>Polish your portfolio</span></div></div><div className="spark-dot dot-one"/><div className="spark-dot dot-two"/></div></div>
    <div className="stats-grid">
      <Stat icon={<FileText/>} label="Resume strength" value="78" suffix="/100" change="+8 this week" color="purple"/>
      <Stat icon={<Target/>} label="Job matches" value="24" suffix="" change="6 new this week" color="blue"/>
      <Stat icon={<BriefcaseBusiness/>} label="Applications" value="08" suffix="" change="3 in progress" color="amber"/>
      <Stat icon={<Gauge/>} label="Interview readiness" value="64" suffix="%" change="+12 this month" color="green"/>
    </div>
    <div className="section-heading"><div><div className="eyebrow">A GOOD PLACE TO START</div><h2>Your career toolkit</h2></div><button className="text-button" onClick={()=>onNotify("You're viewing all available tools.")}>View all <ArrowRight size={15}/></button></div>
    <div className="tool-grid">
      <ToolCard icon={<FileText/>} tint="lavender" title="Resume Studio" desc="Create a resume that tells your story clearly." tag="MOST POPULAR" onClick={()=>onNavigate("Resume Studio")}/>
      <ToolCard icon={<Gauge/>} tint="sky" title="ATS Resume Check" desc="See how well your resume aligns with a role." tag="GET INSIGHTS" onClick={()=>onOpenAI("ats")}/>
      <ToolCard icon={<MessageSquareText/>} tint="peach" title="Interview practice" desc="Prepare thoughtful answers with guided practice." tag="BUILD CONFIDENCE" onClick={()=>onNavigate("Interview Prep")}/>
      <ToolCard icon={<Target/>} tint="mint" title="Career roadmap" desc="Make a realistic plan for your next milestone." tag="STAY FOCUSED" onClick={()=>onNavigate("Career Roadmap")}/>
    </div>
    <div className="two-column">
      <div className="panel"><div className="panel-head"><div><div className="eyebrow">CURATED FOR YOUR PROFILE</div><h3>Roles worth a look</h3></div><button className="text-button" onClick={()=>onNavigate("Find Jobs")}>Explore jobs <ArrowUpRight size={15}/></button></div>
        <div className="job-list">{jobs.slice(0,2).map(job=><JobRow key={job.role} job={job} saved={saved.includes(job.role)} onSave={()=>setSaved(saved.includes(job.role)?saved.filter(x=>x!==job.role):[...saved,job.role])}/>)}</div>
      </div>
      <div className="panel progress-panel"><div className="eyebrow">YOUR NEXT MILESTONE</div><h3>Make your profile stand out</h3><p>A complete profile helps you get more relevant recommendations.</p><div className="progress-label"><span>Profile completion</span><strong>72%</strong></div><div className="progress-track"><span style={{width:"72%"}}/></div><div className="milestone"><span className="milestone-check"><Check size={13}/></span><span>Basic details added</span></div><div className="milestone"><span className="milestone-check"><Check size={13}/></span><span>Skills and education</span></div><div className="milestone pending"><span className="milestone-empty"/><span>Add your portfolio link</span></div><button className="outline-button" onClick={()=>onNotify("Profile editing will be enabled after authentication is configured.")}>Complete my profile <ArrowRight size={15}/></button></div>
    </div>
    <div className="disclaimer"><ShieldCheck size={15}/><span>CareerPilot provides guidance and tools to support your job search. Job matches and resume assessments are estimates, not guarantees of employment or interview selection.</span></div>
  </>;
}

function Stat({icon,label,value,suffix,change,color}:{icon:React.ReactNode;label:string;value:string;suffix:string;change:string;color:string}) {
  return <div className="stat-card"><div className={`stat-icon ${color}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}<small>{suffix}</small></div><div className="stat-change"><TrendingUp size={13}/>{change}</div></div>;
}
function ToolCard({icon,tint,title,desc,tag,onClick}:{icon:React.ReactNode;tint:string;title:string;desc:string;tag:string;onClick:()=>void}) {
  return <button className="tool-card" onClick={onClick}><div className={`tool-icon ${tint}`}>{icon}</div><div className="tool-tag">{tag}</div><h3>{title}</h3><p>{desc}</p><span className="tool-link">Open tool <ArrowUpRight size={15}/></span></button>;
}
function JobRow({job,saved,onSave}:{job:Job;saved:boolean;onSave:()=>void}) {
  return <div className="job-row"><div className={`company-logo ${job.color}`}>{job.company.slice(0,1)}</div><div className="job-info"><strong>{job.role}</strong><span>{job.company} · {job.location}</span><small>{job.type} <b>·</b> {job.salary}</small></div><div className="match-score"><strong>{job.match}%</strong><span>match</span></div><button className={`save-button ${saved?"saved":""}`} onClick={onSave} aria-label="Save job"><Bookmark size={17} fill={saved?"currentColor":"none"}/></button></div>;
}


function JobsPage({
  query,
  setQuery,
  saved,
  setSaved,
  onNotify,
}: {
  query: string;
  setQuery: (v: string) => void;
  filteredJobs: Job[];
  saved: string[];
  setSaved: (v: string[]) => void;
  onNotify: (s: string) => void;
}) {
  const [liveJobs, setLiveJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"all" | "saved" | "tracking">("all");
  const [typeFilter, setTypeFilter] = useState("All");
  const [modeFilter, setModeFilter] = useState("All");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [applicationStatus, setApplicationStatus] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;

    async function loadJobs() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/jobs");
        if (!response.ok) throw new Error("Unable to load jobs.");

        const result = await response.json();
        if (!result.success || !Array.isArray(result.jobs)) {
          throw new Error("Invalid jobs response.");
        }

        const formattedJobs: Job[] = result.jobs.map((item: any) => ({
          role: item.title || "Job opportunity",
          company: item.company || "Company not listed",
          location: item.location || "Location not specified",
          type: Array.isArray(item.jobType)
            ? item.jobType.join(", ")
            : "Job opportunity",
          match: 0,
          salary: "Not specified",
          color: "blue",
          experience: "Not specified",
          mode: item.remote ? "Remote" : "Not specified",
          skills: Array.isArray(item.tags) ? item.tags : [],
          description: item.description || "",
          url: item.url || "",
        }));

        if (!cancelled) setLiveJobs(formattedJobs);
      } catch {
        if (!cancelled) {
          setError("Jobs could not be loaded. Please try again.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadJobs();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("careerpilot_application_status");
      if (stored) setApplicationStatus(JSON.parse(stored));
    } catch {
      setApplicationStatus({});
    }
  }, []);

  const getKey = (job: Job) => `${job.company}::${job.role}`;

  const updateStatus = (job: Job, status: string) => {
    const updated = { ...applicationStatus, [getKey(job)]: status };
    setApplicationStatus(updated);
    localStorage.setItem("careerpilot_application_status", JSON.stringify(updated));
    onNotify(`${job.role}: status updated to ${status}.`);
  };

  const toggleSave = (role: string) => {
    const updated = saved.includes(role)
      ? saved.filter((item) => item !== role)
      : [...saved, role];

    setSaved(updated);
    onNotify(
      saved.includes(role)
        ? "Job removed from saved."
        : "Job saved successfully."
    );
  };

  const searchedJobs = liveJobs.filter((job) => {
    const search = query.toLowerCase().trim();

    return (
      job.role.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search) ||
      job.location.toLowerCase().includes(search) ||
      (job.skills || []).some((skill) =>
        skill.toLowerCase().includes(search)
      )
    );
  });

  const filteredJobsList = searchedJobs.filter((job) => {
    const type = job.type.toLowerCase();
    const role = job.role.toLowerCase();

    const matchesType =
      typeFilter === "All" ||
      (typeFilter === "Internship" &&
        (type.includes("intern") || role.includes("intern"))) ||
      (typeFilter === "Full-time" && type.includes("full")) ||
      (typeFilter === "Contract" && type.includes("contract"));

    const matchesMode =
      modeFilter === "All" ||
      (modeFilter === "Remote" && job.mode === "Remote");

    return matchesType && matchesMode;
  });

  const visibleJobs =
    tab === "saved"
      ? filteredJobsList.filter((job) => saved.includes(job.role))
      : tab === "tracking"
        ? liveJobs.filter((job) => applicationStatus[getKey(job)])
        : filteredJobsList;

  const cleanDescription = (description: string) =>
    description.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

  return (
    <>
      <div className="page-intro">
        <div className="eyebrow">CAREERPILOT JOB DISCOVERY</div>
        <h1>
          Find work that <em>moves you forward.</em>
        </h1>
        <p>
          Discover opportunities, save interesting roles and track your applications.
        </p>
      </div>

      <div className="search-box">
        <Search size={19} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search jobs, companies, skills or locations"
        />
        <button onClick={() => onNotify("Search results updated.")}>
          Search
        </button>
      </div>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 10,
        margin: "20px 0",
        alignItems: "center"
      }}>
        <button
          className="primary-button"
          onClick={() => { setTab("all"); setSelectedJob(null); }}
        >
          All Jobs ({liveJobs.length})
        </button>
        <button
          className="save-button"
          onClick={() => { setTab("saved"); setSelectedJob(null); }}
        >
          <Bookmark size={16} /> Saved ({saved.length})
        </button>
        <button
          className="save-button"
          onClick={() => { setTab("tracking"); setSelectedJob(null); }}
        >
          <CalendarDays size={16} /> Application Tracking
        </button>
      </div>

      {tab === "all" && (
        <div style={{
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 20
        }}>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            style={{ padding: 12, borderRadius: 10, border: "1px solid #ddd" }}
          >
            <option value="All">All job types</option>
            <option value="Internship">Internship</option>
            <option value="Full-time">Full-time</option>
            <option value="Contract">Contract</option>
          </select>

          <select
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value)}
            style={{ padding: 12, borderRadius: 10, border: "1px solid #ddd" }}
          >
            <option value="All">All work modes</option>
            <option value="Remote">Remote</option>
          </select>
        </div>
      )}

      {selectedJob ? (
        <div className="panel" style={{ padding: 24 }}>
          <button
            className="save-button"
            onClick={() => setSelectedJob(null)}
          >
            <ArrowRight size={16} /> Back to jobs
          </button>

          <div style={{ marginTop: 20 }}>
            <div className="eyebrow">JOB DETAILS</div>
            <h2>{selectedJob.role}</h2>
            <p>{selectedJob.company} · {selectedJob.location}</p>
            <p>{selectedJob.type} · {selectedJob.mode}</p>

            <h3 style={{ marginTop: 24 }}>Skills</h3>
            <p>
              {selectedJob.skills?.length
                ? selectedJob.skills.join(", ")
                : "Skills not specified by provider."}
            </p>

            <h3 style={{ marginTop: 24 }}>Job description</h3>
            <p style={{ lineHeight: 1.8 }}>
              {cleanDescription(selectedJob.description || "") ||
                "No description provided. Please check the original job listing."}
            </p>

            <div style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              marginTop: 24
            }}>
              <button
                className="save-button"
                onClick={() => toggleSave(selectedJob.role)}
              >
                <Bookmark size={16} />
                {saved.includes(selectedJob.role) ? "Remove Saved" : "Save Job"}
              </button>

              <button
                className="save-button"
                onClick={() => updateStatus(selectedJob, "Applied")}
              >
                Mark as Applied
              </button>

              {selectedJob.url && (
                <a
                  className="primary-button"
                  href={selectedJob.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply on Original Website <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="job-results-head">
            <h2>
              {tab === "saved"
                ? "Your Saved Jobs"
                : tab === "tracking"
                  ? "Application Tracking"
                  : "Available Opportunities"}
            </h2>
            <span>{loading ? "Loading jobs..." : `${visibleJobs.length} jobs found`}</span>
          </div>

          {loading && (
            <div className="panel empty-state">
              Loading opportunities from job provider...
            </div>
          )}

          {!loading && error && (
            <div className="panel empty-state">
              <p>{error}</p>
              <button
                className="primary-button"
                onClick={() => window.location.reload()}
              >
                Try again
              </button>
            </div>
          )}

          {!loading && !error && visibleJobs.length === 0 && (
            <div className="panel empty-state">
              {tab === "saved"
                ? "You have not saved any jobs yet."
                : tab === "tracking"
                  ? "You have not started tracking any applications yet."
                  : "No jobs found. Try another search or filter."}
            </div>
          )}

          {!loading && !error && visibleJobs.length > 0 && (
            <div className="panel">
              <div className="job-list">
                {visibleJobs.map((job, index) => {
                  const status = applicationStatus[getKey(job)];

                  return (
                    <div
                      className="job-row"
                      key={`${job.company}-${job.role}-${index}`}
                    >
                      <div className={`company-logo ${job.color}`}>
                        {job.company.slice(0, 1).toUpperCase()}
                      </div>

                      <div className="job-info">
                        <strong>{job.role}</strong>
                        <span>{job.company} · {job.location}</span>
                        <small>{job.type} · {job.mode}</small>

                        {job.skills && job.skills.length > 0 && (
                          <small>Skills: {job.skills.slice(0, 5).join(", ")}</small>
                        )}

                        {status && (
                          <small style={{ fontWeight: 700 }}>
                            Application status: {status}
                          </small>
                        )}
                      </div>

                      <button
                        className={`save-button ${saved.includes(job.role) ? "saved" : ""}`}
                        onClick={() => toggleSave(job.role)}
                        aria-label="Save job"
                      >
                        <Bookmark
                          size={17}
                          fill={saved.includes(job.role) ? "currentColor" : "none"}
                        />
                      </button>

                      <button
                        className="save-button"
                        onClick={() => setSelectedJob(job)}
                      >
                        View Details
                      </button>

                      {tab === "tracking" && (
                        <select
                          value={status || "Applied"}
                          onChange={(e) => updateStatus(job, e.target.value)}
                          style={{ padding: 9, borderRadius: 8 }}
                        >
                          <option value="Applied">Applied</option>
                          <option value="Interview">Interview</option>
                          <option value="Offer">Offer</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      )}

                      {job.url && (
                        <a
                          className="primary-button"
                          href={job.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Apply Now <ArrowUpRight size={15} />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      <p className="disclaimer">
        <ShieldCheck size={15} />
        Job listings are provided by Arbeitnow. Check the original listing
        for eligibility, location and application details. Job type and work mode
        filters depend on information supplied by the provider.
      </p>
    </>
  );
}


function ToolPage({title,eyebrow,description,action,onAction,icon}:{title:string;eyebrow:string;description:string;action:string;onAction:()=>void;icon:React.ReactNode}) {
  return <div className="tool-page"><div className="tool-page-icon">{icon}</div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p><div className="tool-page-card"><div className="tool-page-card-icon"><Sparkles size={22}/></div><div><strong>Make progress with CareerPilot AI</strong><span>Share your goals and background to get a useful first draft.</span></div><button className="primary-button" onClick={onAction}>{action} <ArrowRight size={16}/></button></div><div className="coming-note"><Clock3 size={16}/> Your workspace is ready. Connect your account and AI provider to unlock saved projects and personalized history.</div></div>;
}
