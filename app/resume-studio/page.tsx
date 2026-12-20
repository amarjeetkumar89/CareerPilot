"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search, Eye, Plus, ChevronDown, X, ArrowRight, Download, FileText,
  ArrowLeft, Trash2
} from "lucide-react";

const people = [
  ["Rohit Sharma","Software Engineer","Delhi, India","React, Java, SQL","B.Tech Computer Science","Modern Blue","blue"],
  ["Priya Singh","Data Analyst","Bengaluru, KA","Python, Excel, SQL","B.Sc Statistics","Minimal White","white"],
  ["Aman Verma","Full Stack Developer","Pune, MH","React, Node.js, MongoDB","B.Tech IT","Dark Pro","dark"],
  ["Sneha Patel","UI/UX Designer","Ahmedabad, GJ","Figma, Adobe XD, UX","B.Des Design","Creative Beige","beige"],
  ["Vikash Kumar","Mechanical Engineer","Noida, UP","AutoCAD, SolidWorks","B.Tech Mechanical","Professional Classic","classic"],
  ["Anjali Gupta","Software Developer","Chennai, TN","JavaScript, React, CSS","B.E Computer Science","Elegant Split","split"],
  ["Rakesh Yadav","DevOps Engineer","Hyderabad, TS","Docker, AWS, Linux","B.Tech Information Tech","Tech Edge","blue"],
  ["Neha Reddy","Product Manager","Hyderabad, TS","Strategy, Agile, Leadership","MBA Business","Modern Professional","white"],
  ["Arjun Nair","Cloud Engineer","Kochi, KL","AWS, Azure, Kubernetes","B.Tech IT","Executive Navy","dark"],
  ["Emily Carter","Marketing Manager","London, UK","SEO, Branding, Analytics","BA Marketing","International","classic"],
  ["Daniel Wilson","Business Analyst","New York, USA","SQL, Tableau, Excel","MBA Analytics","Corporate Grey","split"],
  ["Meera Iyer","Frontend Developer","Coimbatore, TN","Next.js, React, TypeScript","B.E Computer Science","Minimal Modern","white"],
  ["Karan Malhotra","Financial Analyst","Mumbai, MH","Excel, Finance, Power BI","B.Com Finance","Finance Pro","classic"],
  ["Aisha Khan","Graphic Designer","Jaipur, RJ","Illustrator, Photoshop","BFA Visual Arts","Creative Studio","beige"],
  ["Rahul Menon","Cybersecurity Analyst","Kochi, KL","Security, Linux, Python","B.Tech Cybersecurity","Dark Tech","dark"],
  ["Olivia Brown","HR Specialist","Toronto, Canada","Recruitment, HRIS, Training","BA Human Resources","Global Career","split"],
  ["Sanjay Rao","Project Manager","Bengaluru, KA","Agile, Jira, Planning","MBA Management","Executive Classic","classic"],
  ["Kavya Krishnan","Data Scientist","Chennai, TN","Python, ML, TensorFlow","M.Sc Data Science","Tech Minimal","white"],
  ["Michael Smith","Product Designer","Sydney, Australia","Figma, Research, Prototyping","Bachelor of Design","Creative Global","beige"],
  ["Divya Sharma","Business Executive","Gurugram, HR","Communication, Strategy","MBA Business Administration","Professional Navy","blue"]
] as const;

const categories = ["All Templates","Modern","Professional","Creative","Minimal","Technology"];
const portraits = [
  "https://randomuser.me/api/portraits/men/32.jpg","https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/75.jpg","https://randomuser.me/api/portraits/women/68.jpg",
  "https://randomuser.me/api/portraits/men/46.jpg","https://randomuser.me/api/portraits/women/32.jpg",
  "https://randomuser.me/api/portraits/men/52.jpg","https://randomuser.me/api/portraits/women/45.jpg",
  "https://randomuser.me/api/portraits/men/22.jpg","https://randomuser.me/api/portraits/women/24.jpg",
  "https://randomuser.me/api/portraits/men/41.jpg","https://randomuser.me/api/portraits/women/56.jpg",
  "https://randomuser.me/api/portraits/men/64.jpg","https://randomuser.me/api/portraits/women/65.jpg",
  "https://randomuser.me/api/portraits/men/18.jpg","https://randomuser.me/api/portraits/women/12.jpg",
  "https://randomuser.me/api/portraits/men/29.jpg","https://randomuser.me/api/portraits/women/29.jpg",
  "https://randomuser.me/api/portraits/women/22.jpg","https://randomuser.me/api/portraits/men/36.jpg"
];

function ResumePaper({ person, large = false, index = 0 }: { person: typeof people[number]; large?: boolean; index?: number }) {
  const [name, role, location, skills, education, title, style] = person;
  return <div className={`rsg-paper rsg-${style} ${large ? "rsg-large" : ""}`}>
    <aside className="rsg-paper-sidebar">
      <img className="rsg-photo" src={portraits[index % portraits.length]} alt={`${name} professional profile`}/>
      <h3>{name}</h3><p>{role}</p>
      <section><b>CONTACT</b><small>✉ {name.toLowerCase().replace(" ",".")}@mail.com</small><small>⌖ {location}</small><small>☎ +91 98765 43210</small></section>
      <section><b>SKILLS</b>{skills.split(", ").map(skill=><small key={skill}>• {skill}</small>)}</section>
      <section><b>LANGUAGES</b><small>English</small><small>Hindi</small></section>
    </aside>
    <div className="rsg-paper-main">
      <div className="rsg-paper-heading"><span>CURRICULUM VITAE</span><h2>{name}</h2><p>{role}</p></div>
      <section><h4>PROFILE SUMMARY</h4><p>Dedicated {role} with practical knowledge, strong problem-solving abilities and a commitment to professional growth.</p></section>
      <section><h4>WORK EXPERIENCE</h4><strong>{role}</strong><small>Professional Experience · 2023 – Present</small><p>Contributed to projects, collaborated with teams and delivered quality work.</p><strong>Junior Associate</strong><small>Previous Organization · 2021 – 2023</small><p>Developed practical skills and supported daily business operations.</p></section>
      <section><h4>EDUCATION</h4><strong>{education}</strong><small>University / Institute · 2020 – 2024</small></section>
      <section><h4>KEY ACHIEVEMENTS</h4><p>• Successfully completed professional projects.</p><p>• Recognised for teamwork and problem solving.</p></section>
    </div>
  </div>;
}

type Entry = { title: string; place: string; dates: string; details: string };
type Resume = {
  name:string; role:string; email:string; phone:string; location:string; website:string;
  summary:string; photo:string; skills:string[]; languages:string; certifications:string;
  experience:Entry[]; education:Entry[]; projects:Entry[]; template:string;
};
const blankResume:Resume = {
  name:"Your Name",role:"Professional Title",email:"you@example.com",phone:"+91 00000 00000",
  location:"City, India",website:"linkedin.com/in/yourname",
  summary:"Write a short professional summary highlighting your experience, strengths and career goals.",
  photo:"",skills:["Communication","Problem Solving","Teamwork"],languages:"English, Hindi",certifications:"",
  experience:[{title:"Job Title",place:"Company Name",dates:"2024 – Present",details:"Describe your responsibilities and measurable achievements."}],
  education:[{title:"Degree / Course",place:"College / University",dates:"2020 – 2024",details:"Relevant coursework, grade or achievement."}],
  projects:[{title:"Project Name",place:"Technology / Tools",dates:"2024",details:"Explain the project, your contribution and its outcome."}],
  template:"Modern Blue"
};

export default function ResumeStudioPage() {
  const [search,setSearch]=useState("");
  const [category,setCategory]=useState("All Templates");
  const [selected,setSelected]=useState<number|null>(null);
  const [mode,setMode]=useState<"gallery"|"editor">("gallery");
  const [resume,setResume]=useState<Resume>(blankResume);
  const [activeTab,setActiveTab]=useState("Personal");
  const [saved,setSaved]=useState(false);

  useEffect(()=>{try{const data=localStorage.getItem("careerpilot-resume-studio-v2");if(data)setResume({...blankResume,...JSON.parse(data)});}catch{}},[]);
  useEffect(()=>{if(mode==="editor"){localStorage.setItem("careerpilot-resume-studio-v2",JSON.stringify(resume));setSaved(true);}},[resume,mode]);

  const filtered=useMemo(()=>people.map((person,index)=>({person,index,style:person[6]})).filter(({person,style})=>{
    const match=person.join(" ").toLowerCase().includes(search.toLowerCase());
    const cat=category==="All Templates"||category==="Professional" ? category==="All Templates"||!["beige","white","dark"].includes(style) :
      category==="Creative" ? style==="beige" : category==="Minimal" ? style==="white" :
      category==="Technology" ? style==="dark" : category==="Modern" ? ["blue","split"].includes(style) : true;
    return match&&cat;
  }),[search,category]);

  const update=(key:keyof Resume,value:any)=>setResume(old=>({...old,[key]:value}));
  const updateEntry=(key:"experience"|"education"|"projects",index:number,field:keyof Entry,value:string)=>setResume(old=>({...old,[key]:old[key].map((item,i)=>i===index?{...item,[field]:value}:item)}));
  const addEntry=(key:"experience"|"education"|"projects")=>setResume(old=>({...old,[key]:[...old[key],{title:"",place:"",dates:"",details:""}]}));
  const removeEntry=(key:"experience"|"education"|"projects",index:number)=>setResume(old=>({...old,[key]:old[key].filter((_,i)=>i!==index)}));

  const startEditor=(template="Modern Blue",person?:typeof people[number],index=0)=>{
    if(person){
      const [name,role,location,skills,education,title]=person;
      setResume(old=>({...old,name,role,location,email:name.toLowerCase().replace(" ",".")+"@mail.com",phone:"+91 98765 43210",skills:skills.split(", "),template,
        summary:`Dedicated ${role} with practical knowledge, strong problem-solving abilities and a commitment to professional growth.`,
        education:[{title:education,place:"University / Institute",dates:"2020 – 2024",details:"Relevant coursework and academic achievements."}],
        photo:portraits[index%portraits.length]}));
    } else setResume(old=>({...blankResume,template}));
    setSelected(null);setMode("editor");setActiveTab("Personal");
  };
  const active=selected===null?null:people[selected];

  return <main className="rsg-page rsx">
    <style jsx global>{`
      .rsx{color:#172033}.rsx .rsx-editor{padding:24px;background:#f4f6fa;border-radius:14px}
      .rsx .rsx-top{display:flex;justify-content:space-between;gap:14px;align-items:center;margin:12px 0 22px;flex-wrap:wrap}
      .rsx .rsx-btn{border:1px solid #d7dce5;background:#fff;border-radius:8px;padding:10px 13px;cursor:pointer;color:#172033}
      .rsx .rsx-primary{background:#2457d6;color:#fff;border-color:#2457d6}
      .rsx .rsx-layout{display:grid;grid-template-columns:minmax(290px,410px) minmax(360px,1fr);gap:20px;align-items:start}
      .rsx .rsx-panel{background:#fff;border:1px solid #e0e5ed;border-radius:12px;padding:18px}
      .rsx .rsx-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}
      .rsx .rsx-tabs button{border:1px solid #dce2ea;background:#fff;border-radius:7px;padding:8px;cursor:pointer}
      .rsx .rsx-field{display:block;font-size:13px;font-weight:600;margin:12px 0 5px}
      .rsx input,.rsx textarea{width:100%;padding:10px;border:1px solid #d8deea;border-radius:7px;background:#fff;color:#172033}
      .rsx textarea{min-height:78px;resize:vertical}
      .rsx .rsx-entry{border:1px solid #e2e6ed;border-radius:9px;padding:12px;margin:12px 0}
      .rsx .rsx-paper{background:#fff;min-height:1120px;padding:40px;max-width:820px;margin:auto;box-shadow:0 4px 20px #17203312}
      .rsx .rsx-paper h2{font-size:28px;margin:0;color:#1d3158}.rsx .rsx-paper h3{font-size:14px;text-transform:uppercase;letter-spacing:1px;color:#2457d6;border-bottom:1px solid #dce2ea;padding-bottom:6px;margin:22px 0 9px}
      .rsx .rsx-paper p{font-size:13px;color:#374151;line-height:1.5}.rsx .rsx-contact{font-size:11px;color:#596579}
      .rsx .rsx-skill{display:inline-block;background:#eef2fa;padding:5px 8px;margin:3px;border-radius:4px;font-size:11px}
      @media(max-width:900px){.rsx .rsx-layout{grid-template-columns:1fr}.rsx .rsx-paper{padding:24px;min-height:900px}}
      @media print{body{background:white!important}.rsx .no-print{display:none!important}.rsx .rsx-editor{padding:0;background:white}.rsx .rsx-layout{display:block}.rsx .rsx-paper{box-shadow:none;margin:0 auto;padding:12mm;min-height:0;width:210mm;max-width:none}}
      @page{size:A4;margin:0}
    `}</style>

    {mode==="gallery" ? <>
      <header className="rsg-heading">
        <div className="rsg-heading-icon"><FileText size={34}/></div>
        <div><span>CAREERPILOT / RESUME BUILDER</span><h1>Resume Studio</h1><p>Create, customise and download professional resumes.</p></div>
        <button className="rsg-create" onClick={()=>startEditor()}><Plus size={17}/> Create New Resume</button>
      </header>
      <div className="rsg-toolbar">
        <div className="rsg-search"><Search size={19}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search templates..."/></div>
        <div className="rsg-filters">{categories.map(item=><button key={item} className={category===item?"selected":""} onClick={()=>setCategory(item)}>{item}</button>)}</div>
      </div>
      <div className="rsg-results"><span>{filtered.length} resume designs</span><span>Professional layouts · Ready to customise</span></div>
      <div className="rsg-grid">{filtered.map(({person,index})=><article className="rsg-card" key={index}>
        <div className="rsg-thumb"><ResumePaper person={person} index={index}/></div>
        <div className="rsg-card-info"><div><h3>{person[5]}</h3><p>{person[1]} · {person[2]}</p></div>
          <div className="rsg-card-actions"><button className="rsg-preview" onClick={()=>setSelected(index)}><Eye size={15}/> Preview</button>
          <button className="rsg-use" onClick={()=>startEditor(person[5],person,index)}>Use Template <ArrowRight size={14}/></button></div>
        </div>
      </article>)}</div>
      {active&&selected!==null&&<div className="rsg-overlay" onClick={()=>setSelected(null)}><div className="rsg-dialog" onClick={e=>e.stopPropagation()}>
        <header><div><span>FULL RESUME PREVIEW</span><h2>{active[5]}</h2></div><button onClick={()=>setSelected(null)}><X/></button></header>
        <div className="rsg-full-preview"><ResumePaper person={active} large index={selected}/></div>
        <footer><button className="rsg-preview" onClick={()=>setSelected(null)}>Close</button><button className="rsg-use" onClick={()=>startEditor(active[5],active,selected)}>Use this Template <ArrowRight size={16}/></button></footer>
      </div></div>}
    </> : <div className="rsx-editor">
      <div className="rsx-top no-print"><div><button className="rsx-btn" onClick={()=>setMode("gallery")}><ArrowLeft size={15}/> Back to templates</button><h1 style={{margin:"12px 0 4px"}}>Resume Editor</h1><p>{saved?"Changes saved in this browser.":"Edit your details and see the live preview."}</p></div>
        <div style={{display:"flex",gap:8}}><button className="rsx-btn" onClick={()=>window.print()}><Download size={15}/> Download PDF</button><button className="rsx-btn rsx-primary" onClick={()=>{localStorage.setItem("careerpilot-resume-studio-v2",JSON.stringify(resume));setSaved(true)}}>Save</button></div>
      </div>
      <div className="rsx-layout">
        <section className="rsx-panel no-print">
          <div className="rsx-tabs">{["Personal","Experience","Education","Projects","Design"].map(tab=><button key={tab} onClick={()=>setActiveTab(tab)}>{tab}</button>)}</div>
          {activeTab==="Personal"&&<>
            {([["name","Full name"],["role","Professional title"],["email","Email"],["phone","Phone"],["location","Location"],["website","LinkedIn / Portfolio"]] as const).map(([key,label])=><div key={key}><label className="rsx-field">{label}</label><input value={resume[key]} onChange={e=>update(key,e.target.value)}/></div>)}
            <label className="rsx-field">Professional summary</label><textarea value={resume.summary} onChange={e=>update("summary",e.target.value)}/>
            <label className="rsx-field">Profile photo</label><input type="file" accept="image/*" onChange={e=>{const f=e.target.files?.[0];if(f){const r=new FileReader();r.onload=()=>update("photo",String(r.result));r.readAsDataURL(f)}}}/>
            {resume.photo&&<button className="rsx-btn" onClick={()=>update("photo","")}>Remove photo</button>}
            <label className="rsx-field">Skills (comma separated)</label><textarea value={resume.skills.join(", ")} onChange={e=>update("skills",e.target.value.split(",").map(s=>s.trim()).filter(Boolean))}/>
            <label className="rsx-field">Languages</label><input value={resume.languages} onChange={e=>update("languages",e.target.value)}/>
            <label className="rsx-field">Certifications</label><textarea value={resume.certifications} onChange={e=>update("certifications",e.target.value)}/>
          </>}
          {(["experience","education","projects"] as const).map(key=>activeTab===({experience:"Experience",education:"Education",projects:"Projects"}[key])&&<div key={key}>
            {resume[key].map((item,i)=><div className="rsx-entry" key={i}><div style={{display:"flex",justifyContent:"space-between"}}><b>{key} {i+1}</b><button className="rsx-btn" onClick={()=>removeEntry(key,i)}><Trash2 size={14}/></button></div>
              {(["title","place","dates","details"] as const).map(field=><div key={field}><label className="rsx-field">{field==="title"?(key==="education"?"Degree":key==="projects"?"Project name":"Job title"):field==="place"?"Company / Institution / Tools":field==="dates"?"Dates":"Details"}</label>{field==="details"?<textarea value={item[field]} onChange={e=>updateEntry(key,i,field,e.target.value)}/>:<input value={item[field]} onChange={e=>updateEntry(key,i,field,e.target.value)}/>}</div>)}
            </div>)}<button className="rsx-btn rsx-primary" onClick={()=>addEntry(key)}><Plus size={14}/> Add {key}</button>
          </div>)}
          {activeTab==="Design"&&<div>{["Modern Blue","Minimal White","Dark Pro","Creative Beige","Professional Classic","Elegant Split","Modern","Classic","Minimal","Creative"].map(t=><button key={t} className={`rsx-btn ${resume.template===t?"rsx-primary":""}`} style={{margin:4}} onClick={()=>update("template",t)}>{t}</button>)}</div>}
        </section>
        <section className="rsx-paper">
          <div style={{display:"flex",justifyContent:"space-between",gap:16,alignItems:"center",borderBottom:"3px solid #2457d6",paddingBottom:16}}>
            <div><h2>{resume.name||"Your Name"}</h2><p style={{fontSize:16,color:"#2457d6",margin:"5px 0"}}>{resume.role}</p><div className="rsx-contact">{[resume.email,resume.phone,resume.location,resume.website].filter(Boolean).join(" • ")}</div></div>
            {resume.photo&&<img src={resume.photo} alt="Profile" style={{width:86,height:100,objectFit:"cover",borderRadius:resume.template.includes("Creative")?"50%":"4px"}}/>}
          </div>
          <h3>Profile</h3><p>{resume.summary}</p><h3>Skills</h3><div>{resume.skills.map((s,i)=><span className="rsx-skill" key={i}>{s}</span>)}</div>
          <h3>Experience</h3>{resume.experience.map((e,i)=><div key={i}><b>{e.title}</b><p>{e.place} {e.dates&&` • ${e.dates}`}</p><p>{e.details}</p></div>)}
          <h3>Education</h3>{resume.education.map((e,i)=><div key={i}><b>{e.title}</b><p>{e.place} {e.dates&&` • ${e.dates}`}</p><p>{e.details}</p></div>)}
          <h3>Projects</h3>{resume.projects.map((e,i)=><div key={i}><b>{e.title}</b><p>{e.place} {e.dates&&` • ${e.dates}`}</p><p>{e.details}</p></div>)}
          {resume.languages&&<><h3>Languages</h3><p>{resume.languages}</p></>}{resume.certifications&&<><h3>Certifications</h3><p>{resume.certifications}</p></>}
        </section>
      </div>
    </div>}
  </main>;
}
