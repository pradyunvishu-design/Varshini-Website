import {
  Activity,
  ArrowRight,
  Award,
  BookOpenText,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  HeartPulse,
  Mail,
  Menu,
  Microscope,
  ShieldCheck,
  Stethoscope,
  Syringe,
  UserRoundCheck,
  X,
} from "lucide-react";
import { useState } from "react";

const rotations = [
  "General Medicine",
  "General Surgery",
  "Pediatrics",
  "Obstetrics and Gynaecology",
  "Orthopedics",
  "Emergency Medicine",
  "Community Medicine",
  "Psychiatry",
  "Dermatology",
  "ENT",
  "Ophthalmology",
];

const credentials = [
  "MBBS completed",
  "CRRI internship completed",
  "Basic Cardiac Life Support",
  "Advanced Cardiac Life Support",
];

const skills = [
  {
    icon: UserRoundCheck,
    title: "Patient assessment",
    text: "History taking, clinical examination, counselling, and clear case documentation.",
  },
  {
    icon: HeartPulse,
    title: "Ward and emergency support",
    text: "Vital monitoring, basic emergency management, and patient management assistance.",
  },
  {
    icon: Syringe,
    title: "Bedside procedures",
    text: "IV cannulation, injections, wound dressing, suturing, and practical ward procedures.",
  },
  {
    icon: Microscope,
    title: "Investigation review",
    text: "Basic interpretation of laboratory investigations and structured follow-up notes.",
  },
];

const storyChapters = [
  {
    number: "01",
    label: "Foundation",
    title: "Completed MBBS training in Chennai.",
    text: "Her medical foundation was built at Bhaarath Medical College and Hospital, with a focus on clinical discipline, patient observation, and hospital workflow.",
    stat: "MBBS",
    icon: GraduationCap,
  },
  {
    number: "02",
    label: "Internship",
    title: "Finished CRRI across core departments.",
    text: "Rotatory internship gave her exposure to medicine, surgery, pediatrics, emergency care, OBGYN, community medicine, psychiatry, dermatology, ENT, ophthalmology, and orthopedics.",
    stat: "11 rotations",
    icon: Stethoscope,
  },
  {
    number: "03",
    label: "Readiness",
    title: "Built practical ward and emergency skills.",
    text: "Her hands-on training includes patient history, clinical examination, vital monitoring, IV cannulation, injections, wound dressing, suturing, documentation, and counselling.",
    stat: "Clinical skills",
    icon: HeartPulse,
  },
  {
    number: "04",
    label: "Certification",
    title: "Completed BCLS and ACLS training.",
    text: "Life-support training adds structure to her emergency response foundation and supports safe participation in hospital care teams.",
    stat: "BCLS + ACLS",
    icon: ShieldCheck,
  },
  {
    number: "05",
    label: "Research",
    title: "Contributed to community medicine research.",
    text: "During Community Medicine posting, she participated in data collection and analysis for a study on animal-bite management in a rural health centre.",
    stat: "Research exposure",
    icon: BookOpenText,
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <button className="brand" onClick={() => scrollToSection("home")} aria-label="Go to home">
          <span className="brand-mark">VG</span>
          <span>
            <b>Dr. Varshini G</b>
            <small>MBBS</small>
          </span>
        </button>

        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Primary navigation">
          <button onClick={() => scrollToSection("profile")}>Profile</button>
          <button onClick={() => scrollToSection("story")}>Story</button>
          <button onClick={() => scrollToSection("training")}>Training</button>
        </nav>

        <a className="header-cta" href="mailto:varsha11020@gmail.com?subject=Professional%20Opportunity%20for%20Dr.%20Varshini%20G">
          Contact
          <ArrowRight size={15} />
        </a>

        <button className="menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow">MBBS graduate - CRRI completed</p>
            <h1>Dr. Varshini G</h1>
            <p className="hero-lede">
              A junior doctor profile for hospital roles, built around clinical training, patient communication, and dependable ward support.
            </p>

            <div className="hero-actions">
              <button className="primary-button" onClick={() => scrollToSection("training")}>
                View clinical training
                <ArrowRight size={16} />
              </button>
              <a className="secondary-button" href="mailto:varsha11020@gmail.com?subject=Request%20Full%20CV%20-%20Dr.%20Varshini%20G">
                <FileText size={16} />
                Request CV
              </a>
            </div>

            <div className="hero-facts">
              <article>
                <span>Education</span>
                <b>Bhaarath Medical College and Hospital, Chennai</b>
              </article>
              <article>
                <span>Seeking</span>
                <b>Junior Resident / Medical Officer opportunities</b>
              </article>
              <article>
                <span>Languages</span>
                <b>Tamil and English</b>
              </article>
            </div>
          </div>

          <aside className="hero-portrait" aria-label="Portrait of Dr. Varshini G">
            <img src="/assets/dr-varshini-hero-polished.jpg" alt="Dr. Varshini G in medical scrubs" />
            <div className="portrait-note">
              <Stethoscope size={18} />
              <span>Patient-focused clinical care</span>
            </div>
          </aside>
        </section>

        <section className="proof-band" aria-label="Profile highlights">
          <article>
            <GraduationCap size={20} />
            <span>MBBS completed with CRRI</span>
          </article>
          <article>
            <ShieldCheck size={20} />
            <span>BCLS and ACLS completed</span>
          </article>
          <article>
            <Activity size={20} />
            <span>Hands-on exposure across 11 departments</span>
          </article>
        </section>

        <section className="profile-section" id="profile">
          <div className="section-label">Profile</div>
          <div className="profile-copy">
            <h2>Clear, grounded, and ready for hospital-based clinical responsibility.</h2>
            <p>
              Dr. Varshini G is a motivated MBBS graduate with completed Compulsory Rotatory Residential Internship training. Her clinical exposure includes patient evaluation, ward procedures, emergency basics, documentation, and team-based patient management.
            </p>
            <p>
              The page is written as a public professional profile, so private CV details are intentionally kept off the website. Full documents can be shared directly when needed.
            </p>
          </div>
          <aside className="profile-panel" aria-label="Professional summary">
            <ClipboardCheck size={24} />
            <b>Professional Snapshot</b>
            <span>MBBS graduate with completed CRRI and exposure across core clinical departments.</span>
            <span>Focused on patient assessment, documentation, ward support, and steady communication.</span>
          </aside>
        </section>

        <section className="story-section" id="story">
          <div className="story-intro">
            <p className="section-label">Achievement story</p>
            <h2>A scrolling path from medical school to clinical readiness.</h2>
            <p>
              The story is not just a list of credentials. It shows how her training builds: foundation, hospital exposure, practical skill, life-support readiness, and research participation.
            </p>
          </div>

          <div className="story-track" aria-label="Achievement timeline">
            {storyChapters.map(({ number, label, title, text, stat, icon: Icon }) => (
              <article className="story-card" key={number}>
                <span className="story-number">{number}</span>
                <div className="story-icon">
                  <Icon size={24} />
                </div>
                <p className="section-label">{label}</p>
                <h3>{title}</h3>
                <p>{text}</p>
                <b>{stat}</b>
              </article>
            ))}
          </div>
        </section>

        <section className="training-section" id="training">
          <div className="section-heading">
            <p className="section-label">Clinical training</p>
            <h2>Rotatory internship across core departments.</h2>
          </div>

          <div className="rotation-grid">
            {rotations.map((rotation, index) => (
              <article key={rotation}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{rotation}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-credentials-section">
          <div className="section-heading">
            <p className="section-label">Capability</p>
            <h2>Practical skills and verified training.</h2>
          </div>

          <div className="skills-layout">
            <div className="skill-grid">
              {skills.map(({ icon: Icon, title, text }) => (
                <article key={title}>
                  <Icon size={22} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>

            <aside className="credential-card">
              <Award size={24} />
              <h3>Credentials</h3>
              <div>
                {credentials.map((credential) => (
                  <p key={credential}>
                    <CheckCircle2 size={18} />
                    {credential}
                  </p>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div>
            <p className="section-label">Contact</p>
            <h2>Open to Junior Resident and Medical Officer opportunities.</h2>
            <p>
              For professional opportunities or interviews, reach out by email. Full CV and supporting documents can be shared privately on request.
            </p>
          </div>
          <div className="contact-actions">
            <a className="primary-button" href="mailto:varsha11020@gmail.com?subject=Professional%20Opportunity%20for%20Dr.%20Varshini%20G">
              <Mail size={16} />
              Email Dr. Varshini
            </a>
            <a className="secondary-button" href="mailto:varsha11020@gmail.com?subject=Request%20Full%20CV%20-%20Dr.%20Varshini%20G">
              <FileText size={16} />
              Request CV
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>Dr. Varshini G - MBBS</span>
        <span>Chennai-trained clinical profile</span>
        <a href="mailto:varsha11020@gmail.com">varsha11020@gmail.com</a>
      </footer>
    </div>
  );
}

export default App;
