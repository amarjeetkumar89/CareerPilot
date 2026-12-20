"use client";

import ResumeStudioPage from "./resume-studio/page";
import { useMemo, useState } from "react";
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
            active==="Interview Prep" ? <ToolPage title="Interview Prep" eyebrow="PRACTICE WITH PURPOSE" description="Build confidence with structured practice, thoughtful feedback and role-specific questions." action="Start practice" onAction={()=>{setAiTask("interview");setShowAi(true);}} icon={<MessageSquareText/>}/> :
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
function JobsPage({query,setQuery,filteredJobs,saved,setSaved,onNotify}:{query:string;setQuery:(v:string)=>void;filteredJobs:Job[];saved:string[];setSaved:(v:string[])=>void;onNotify:(s:string)=>void}) {
  return <><div className="page-intro"><div className="eyebrow">FIND YOUR NEXT OPPORTUNITY</div><h1>Find work that <em>moves you forward.</em></h1><p>Explore curated opportunities that could be a good fit for your skills and goals.</p></div><div className="search-box"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search roles, companies or locations"/><button onClick={()=>onNotify("Search results updated.")}>Search</button></div><div className="job-results-head"><h2>Recommended opportunities</h2><span>{filteredJobs.length} sample listings</span></div><div className="panel"><div className="job-list">{filteredJobs.map(job=><JobRow key={job.role} job={job} saved={saved.includes(job.role)} onSave={()=>setSaved(saved.includes(job.role)?saved.filter(x=>x!==job.role):[...saved,job.role])}/>)}</div>{filteredJobs.length===0&&<div className="empty-state">No sample roles match that search. Try another keyword.</div>}</div><p className="disclaimer"><ShieldCheck size={15}/> These are illustrative sample listings, not live vacancies. Connect a verified job data provider before launch.</p></>;
}
function ToolPage({title,eyebrow,description,action,onAction,icon}:{title:string;eyebrow:string;description:string;action:string;onAction:()=>void;icon:React.ReactNode}) {
  return <div className="tool-page"><div className="tool-page-icon">{icon}</div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p><div className="tool-page-card"><div className="tool-page-card-icon"><Sparkles size={22}/></div><div><strong>Make progress with CareerPilot AI</strong><span>Share your goals and background to get a useful first draft.</span></div><button className="primary-button" onClick={onAction}>{action} <ArrowRight size={16}/></button></div><div className="coming-note"><Clock3 size={16}/> Your workspace is ready. Connect your account and AI provider to unlock saved projects and personalized history.</div></div>;
}
