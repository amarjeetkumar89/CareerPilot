
"use client";

import { useMemo, useState } from "react";
import {
  Search, Eye, Plus, ChevronDown, X, ArrowRight,
  Download, FileText, Check
} from "lucide-react";

const people = [
  ["Rohit Sharma", "Software Engineer", "Delhi, India", "React, Java, SQL", "B.Tech Computer Science", "Modern Blue", "blue"],
  ["Priya Singh", "Data Analyst", "Bengaluru, KA", "Python, Excel, SQL", "B.Sc Statistics", "Minimal White", "white"],
  ["Aman Verma", "Full Stack Developer", "Pune, MH", "React, Node.js, MongoDB", "B.Tech IT", "Dark Pro", "dark"],
  ["Sneha Patel", "UI/UX Designer", "Ahmedabad, GJ", "Figma, Adobe XD, UX", "B.Des Design", "Creative Beige", "beige"],
  ["Vikash Kumar", "Mechanical Engineer", "Noida, UP", "AutoCAD, SolidWorks", "B.Tech Mechanical", "Professional Classic", "classic"],
  ["Anjali Gupta", "Software Developer", "Chennai, TN", "JavaScript, React, CSS", "B.E Computer Science", "Elegant Split", "split"],
  ["Rakesh Yadav", "DevOps Engineer", "Hyderabad, TS", "Docker, AWS, Linux", "B.Tech Information Tech", "Tech Edge", "blue"],
  ["Neha Reddy", "Product Manager", "Hyderabad, TS", "Strategy, Agile, Leadership", "MBA Business", "Modern Professional", "white"],
  ["Arjun Nair", "Cloud Engineer", "Kochi, KL", "AWS, Azure, Kubernetes", "B.Tech IT", "Executive Navy", "dark"],
  ["Emily Carter", "Marketing Manager", "London, UK", "SEO, Branding, Analytics", "BA Marketing", "International", "classic"],
  ["Daniel Wilson", "Business Analyst", "New York, USA", "SQL, Tableau, Excel", "MBA Analytics", "Corporate Grey", "split"],
  ["Meera Iyer", "Frontend Developer", "Coimbatore, TN", "Next.js, React, TypeScript", "B.E Computer Science", "Minimal Modern", "white"],
  ["Karan Malhotra", "Financial Analyst", "Mumbai, MH", "Excel, Finance, Power BI", "B.Com Finance", "Finance Pro", "classic"],
  ["Aisha Khan", "Graphic Designer", "Jaipur, RJ", "Illustrator, Photoshop", "BFA Visual Arts", "Creative Studio", "beige"],
  ["Rahul Menon", "Cybersecurity Analyst", "Kochi, KL", "Security, Linux, Python", "B.Tech Cybersecurity", "Dark Tech", "dark"],
  ["Olivia Brown", "HR Specialist", "Toronto, Canada", "Recruitment, HRIS, Training", "BA Human Resources", "Global Career", "split"],
  ["Sanjay Rao", "Project Manager", "Bengaluru, KA", "Agile, Jira, Planning", "MBA Management", "Executive Classic", "classic"],
  ["Kavya Krishnan", "Data Scientist", "Chennai, TN", "Python, ML, TensorFlow", "M.Sc Data Science", "Tech Minimal", "white"],
  ["Michael Smith", "Product Designer", "Sydney, Australia", "Figma, Research, Prototyping", "Bachelor of Design", "Creative Global", "beige"],
  ["Divya Sharma", "Business Executive", "Gurugram, HR", "Communication, Strategy", "MBA Business Administration", "Professional Navy", "blue"],
];

const categories = ["All Templates", "Modern", "Professional", "Creative", "Minimal", "Technology"];

const getCategory = (style: string) => {
  if (style === "beige") return "Creative";
  if (style === "white") return "Minimal";
  if (style === "dark") return "Technology";
  return "Professional";
};


const portraits = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/75.jpg",
  "https://randomuser.me/api/portraits/women/68.jpg",
  "https://randomuser.me/api/portraits/men/46.jpg",
  "https://randomuser.me/api/portraits/women/32.jpg",
  "https://randomuser.me/api/portraits/men/52.jpg",
  "https://randomuser.me/api/portraits/women/45.jpg",
  "https://randomuser.me/api/portraits/men/22.jpg",
  "https://randomuser.me/api/portraits/women/24.jpg",
  "https://randomuser.me/api/portraits/men/41.jpg",
  "https://randomuser.me/api/portraits/women/56.jpg",
  "https://randomuser.me/api/portraits/men/64.jpg",
  "https://randomuser.me/api/portraits/women/65.jpg",
  "https://randomuser.me/api/portraits/men/18.jpg",
  "https://randomuser.me/api/portraits/women/12.jpg",
  "https://randomuser.me/api/portraits/men/29.jpg",
  "https://randomuser.me/api/portraits/women/29.jpg",
  "https://randomuser.me/api/portraits/women/22.jpg",
  "https://randomuser.me/api/portraits/men/36.jpg",
];

function ResumePaper({ person, large = false, index = 0 }: {
  person: typeof people[number];
  large?: boolean;
  index?: number;
}) {
  const [name, role, location, skills, education, title, style] = person;

  return (
    <div className={`rsg-paper rsg-${style} ${large ? "rsg-large" : ""}`}>
      <aside className="rsg-paper-sidebar">
        <img
          className="rsg-photo"
          src={portraits[index % portraits.length]}
          alt={`${name} professional profile`}
        />
        <h3>{name}</h3>
        <p>{role}</p>

        <section>
          <b>CONTACT</b>
          <small>✉ {name.toLowerCase().replace(" ", ".")}@mail.com</small>
          <small>⌖ {location}</small>
          <small>☎ +91 98765 43210</small>
        </section>

        <section>
          <b>SKILLS</b>
          {skills.split(", ").map(skill => <small key={skill}>• {skill}</small>)}
        </section>

        <section>
          <b>LANGUAGES</b>
          <small>English</small>
          <small>Hindi</small>
        </section>
      </aside>

      <div className="rsg-paper-main">
        <div className="rsg-paper-heading">
          <span>CURRICULUM VITAE</span>
          <h2>{name}</h2>
          <p>{role}</p>
        </div>

        <section>
          <h4>PROFILE SUMMARY</h4>
          <p>Dedicated {role} with practical knowledge, strong problem-solving abilities and a commitment to professional growth.</p>
        </section>

        <section>
          <h4>WORK EXPERIENCE</h4>
          <strong>{role}</strong>
          <small>Professional Experience · 2023 – Present</small>
          <p>Contributed to projects, collaborated with teams and delivered quality work.</p>
          <strong>Junior Associate</strong>
          <small>Previous Organization · 2021 – 2023</small>
          <p>Developed practical skills and supported daily business operations.</p>
        </section>

        <section>
          <h4>EDUCATION</h4>
          <strong>{education}</strong>
          <small>University / Institute · 2020 – 2024</small>
        </section>

        <section>
          <h4>KEY ACHIEVEMENTS</h4>
          <p>• Successfully completed professional projects.</p>
          <p>• Recognised for teamwork and problem solving.</p>
        </section>
      </div>
    </div>
  );
}


export default function ResumeStudioPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Templates");
  const [selected, setSelected] = useState<number | null>(null);

  const filtered = useMemo(() => people.map((person, index) => ({
    person,
    index,
    category: getCategory(person[6]),
  })).filter(item => {
    const matchesSearch = item.person.join(" ").toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All Templates" ||
      category === item.category ||
      (category === "Modern" && ["blue", "split"].includes(item.person[6]));
    return matchesSearch && matchesCategory;
  }), [search, category]);

  const active = selected === null ? null : people[selected];

  return (
    <main className="rsg-page">
      <header className="rsg-heading">
        <div className="rsg-heading-icon"><FileText size={34}/></div>
        <div>
          <span>CAREERPILOT / RESUME BUILDER</span>
          <h1>Resume Studio</h1>
          <p>Create, customise and download professional resumes.</p>
        </div>
        <button className="rsg-create" onClick={() => setSelected(-1)}>
          <Plus size={17}/> Create New Resume
        </button>
      </header>

      <div className="rsg-toolbar">
        <div className="rsg-search">
          <Search size={19}/>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search templates..."/>
        </div>
        <div className="rsg-filters">
          {categories.map(item => (
            <button key={item} className={category === item ? "selected" : ""}
              onClick={() => setCategory(item)}>{item}</button>
          ))}
          <button className="rsg-sort"><ChevronDown size={15}/> Sort by</button>
        </div>
      </div>

      <div className="rsg-results">
        <span>{filtered.length} resume designs</span>
        <span>Professional layouts · Ready to customise</span>
      </div>

      <div className="rsg-grid">
        {filtered.map(({ person, index }) => (
          <article className="rsg-card" key={index}>
            <div className="rsg-thumb">
             <ResumePaper person={person} index={index}/>
            </div>
            <div className="rsg-card-info">
              <div>
                <h3>{person[5]}</h3>
                <p>{person[1]} · {person[2]}</p>
              </div>
              <div className="rsg-card-actions">
                <button className="rsg-preview" onClick={() => setSelected(index)}>
                  <Eye size={15}/> Preview
                </button>
                <button className="rsg-use" onClick={() => setSelected(index)}>
                  Use Template <ArrowRight size={14}/>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {active && selected !== null && (
        <div className="rsg-overlay" onClick={() => setSelected(null)}>
          <div className="rsg-dialog" onClick={e => e.stopPropagation()}>
            <header>
              <div>
                <span>FULL RESUME PREVIEW</span>
                <h2>{active[5]}</h2>
              </div>
              <button onClick={() => setSelected(null)}><X/></button>
            </header>
            <div className="rsg-full-preview"><ResumePaper person={active} large index={selected}/></div>
            <footer>
              <button className="rsg-preview" onClick={() => setSelected(null)}>Close</button>
              <button className="rsg-use" onClick={() => alert("Next step: connect this template to the Resume Editor.")}>
                Use this Template <ArrowRight size={16}/>
              </button>
            </footer>
          </div>
        </div>
      )}

      {selected === -1 && (
        <div className="rsg-overlay" onClick={() => setSelected(null)}>
          <div className="rsg-dialog rsg-new-dialog" onClick={e => e.stopPropagation()}>
            <header>
              <div><span>NEW DOCUMENT</span><h2>Create your resume</h2></div>
              <button onClick={() => setSelected(null)}><X/></button>
            </header>
            <div className="rsg-new-content">
              <FileText size={38}/>
              <h3>Start with a professional template</h3>
              <p>Choose one of the 20 designs below and personalise it with your own details.</p>
              <button className="rsg-use" onClick={() => { setSelected(null); window.scrollTo({top: 500, behavior: "smooth"}); }}>
                Browse templates <ArrowRight size={16}/>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
