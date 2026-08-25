"use client";
import { useEffect, useState } from "react";
import { bio, certs, projects, site } from "@/lib/data";
import { Link2, Moon, Sun } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { PCBScene } from "@/components/PCBScene";
import { BooksShowcase } from "@/components/ui/books-showcase";
import { CreepyButton } from "@/components/ui/creepy-button";
import { StaggeredGrid } from "@/components/ui/staggered-grid";
import { PageTransition } from "@/components/PageTransition";
import { ParticleBackground } from "@/components/ParticleBackground";

function RobotHero() {
  const quoteLines = ["“I’ve failed over", "and over and over", "again in my life.", "And that is why I succeed.”"];
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const revealTimer = window.setTimeout(() => setStarted(true), 150);
    return () => window.clearTimeout(revealTimer);
  }, []);
  return <section id="intro" className="intro">
    <div className="intro-photo"/><div className="intro-grid"/><div className="intro-mark">DS</div>
    <div className={`quote ${started?"is-visible":""}`}><span className="quote-line"/><div><p>{quoteLines.map((line) => <span className="quote-text-line" key={line}>{line}</span>)}</p><span className="quote-author">— MICHAEL JORDAN</span></div></div>
    <a className="scroll-cue" href="#identity"><span>SCROLL TO EXPLORE</span><span className="scroll-arrow">↓</span></a>
  </section>;
}
function AwardSpotlight() {
  const project = projects.find((entry) => entry.title === "Scarlet Rift");
  if (!project) return null;
  const projectHref = project.github && project.github !== "coming-soon" ? project.github : ("demo" in project ? project.demo : undefined);
  const category = project.category ? project.category.charAt(0).toUpperCase() + project.category.slice(1) : null;
  return (
    <article className="award-spotlight" aria-label="First place award for Scarlet Rift">
      <div className="award-spotlight-prize">
        <span className="award-spotlight-kicker">01 / ACHIEVEMENT</span>
        <div className="award-spotlight-place" aria-label="First place">
          <span>1ST</span>
          <span>PLACE</span>
        </div>
        <p className="award-spotlight-event">UHAACS Hackathon</p>
      </div>
      <div className="award-spotlight-rule" aria-hidden="true" />
      <div className="award-spotlight-project">
        <p className="award-spotlight-kicker award-spotlight-kicker-delayed">02 / PROJECT</p>
        <h3 className="award-spotlight-title">{project.title}</h3>
        <p className="award-spotlight-type">Facility Occupancy Mapping</p>
        <p className="award-spotlight-desc">{project.description}</p>
        <dl className="award-spotlight-meta">
          {category && <div><dt>Category</dt><dd>{category}</dd></div>}
          <div><dt>Year</dt><dd>2026</dd></div>
        </dl>
        {projectHref && <a className="award-spotlight-cta" href={projectHref} target="_blank" rel="noopener noreferrer">View Project →</a>}
      </div>
    </article>
  );
}
function Navigation(){
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{const f=()=>setScrolled(scrollY>innerHeight*.72);f();addEventListener("scroll",f,{passive:true});return()=>removeEventListener("scroll",f)},[]);
  return <header className={`nav ${scrolled?"nav-visible":""}`}><a href="#identity" className="nav-logo">DS</a><nav><a href="#identity">Home</a><a href="#works">Works</a><a href="#bio">Bio</a><a href="#certs">Certs</a></nav><CreepyButton type="button" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="hidden min-w-0 rounded-full bg-[#404E3B] p-0 sm:inline-flex" coverClassName="rounded-full border border-[#7B9669] bg-[#404E3B] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#BAC8B1] shadow-none">Contact Me</CreepyButton></header>
}
export default function Home(){
 const [scrollTheme, setScrollTheme] = useState(0);
 const [darkTheme, setDarkTheme] = useState(true);
 const [aboutTab, setAboutTab] = useState<"introduction" | "interests" | "skills" | "awards">("introduction");
 useEffect(() => {
  const savedTheme = window.localStorage.getItem("portfolio-theme");
  if (savedTheme) setDarkTheme(savedTheme === "dark");
 }, []);
 const toggleTheme = () => {
  setDarkTheme((current) => {
   const next = !current;
   window.localStorage.setItem("portfolio-theme", next ? "dark" : "light");
   return next;
  });
 };
 useEffect(() => {
  const updateTheme = () => setScrollTheme(Math.floor(window.scrollY / window.innerHeight) % 3);
  updateTheme();
  window.addEventListener("scroll", updateTheme, { passive: true });
  return () => window.removeEventListener("scroll", updateTheme);
 }, []);
 const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleParallax = (e: React.MouseEvent) => {
    if (window.innerWidth < 1024) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 16;
    const y = (e.clientY / window.innerHeight - 0.5) * 16;
    setParallax({ x, y });
  };

  return <main className={`scroll-theme-${scrollTheme} ${darkTheme ? "dark-theme" : ""}`} onMouseMove={handleParallax} style={{ "--parallax-x": `${parallax.x}px`, "--parallax-y": `${parallax.y}px` } as React.CSSProperties}>
     <ParticleBackground/>
     <PageTransition/>
     <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={darkTheme ? "Switch to light theme" : "Switch to dark theme"} title={darkTheme ? "Switch to light theme" : "Switch to dark theme"}>
       {darkTheme ? <Sun size={16} aria-hidden="true"/> : <Moon size={16} aria-hidden="true"/>}
       <span>{darkTheme ? "Light" : "Dark"}</span>
     </button>
     <div className="scroll-gradient" aria-hidden="true"/>
     <RobotHero/>
     <Navigation/>

      <section id="identity" className="identity section">
        <div className="identity-layout">
          <div className="identity-visual-container">
            <div className="identity-visual">
              <PCBScene />
            </div>
          </div>

          <div className="identity-content">
            <div className="section-kicker">01 / THE ENGINEER</div>
            <h1 className="hero-name">
              <span className="name-line">DARSH</span>
              <span className="name-line">SRIVASTAVA</span>
            </h1>
            <div className="hero-details">
              <p className="eyebrow">COMPUTER ENGINEERING • HARDWARE • SOFTWARE</p>
              <p className="hero-statement">Building at the boundary between hardware and software.</p>
              
              <div className="identity-actions">
                <a className="gold-button" href="#works">VIEW MY WORK →</a>
                <a className="outline-button" href={site.resume} target="_blank" rel="noopener noreferrer">VIEW RESUME ↓</a>
              </div>
              
              <div className="hero-metadata">
                <div className="metadata-item">
                  <span className="metadata-label">CURRENTLY</span>
                  <span className="metadata-value">COMPUTER ENGINEERING STUDENT</span>
                </div>
                <div className="metadata-item">
                  <span className="metadata-label">FOCUS</span>
                  <span className="metadata-value">RTL / EMBEDDED / ARCHITECTURE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <a className="hero-scroll-cue" href="#bio">
          <span className="scroll-text">SCROLL TO EXPLORE</span>
          <div className="scroll-icon">
            <span className="scroll-icon-arrow">↓</span>
            <span className="scroll-line" />
          </div>
        </a>
      </section>
      <section id="bio" className="bio section">
        <div className="section-kicker">02 / ABOUT ME</div>
        <div className="bio-grid">
          <div className="about-panel">
            <h2>WHO I AM</h2>
            <div 
              className={`about-tabs${aboutTab === "awards" ? " about-tabs--awards" : ""}`} 
              role="tablist" 
              aria-label="About me sections"
            >
              <button 
                type="button" 
                role="tab" 
                aria-selected={aboutTab === "introduction"} 
                className={aboutTab === "introduction" ? "is-active" : ""} 
                onClick={() => setAboutTab("introduction")}
              >
                01 / Introduction
              </button>
              <button 
                type="button" 
                role="tab" 
                aria-selected={aboutTab === "interests"} 
                className={aboutTab === "interests" ? "is-active" : ""} 
                onClick={() => setAboutTab("interests")}
              >
                02 / Interests
              </button>
              <button 
                type="button" 
                role="tab" 
                aria-selected={aboutTab === "skills"} 
                className={aboutTab === "skills" ? "is-active" : ""} 
                onClick={() => setAboutTab("skills")}
              >
                03 / Skills
              </button>
              <button 
                type="button" 
                role="tab" 
                aria-selected={aboutTab === "awards"} 
                className={aboutTab === "awards" ? "is-active" : ""} 
                onClick={() => setAboutTab("awards")}
              >
                04 / Awards
              </button>
            </div>
            
            <div className="about-content" role="tabpanel">
              {aboutTab === "introduction" && (
                <div className="intro-tab-container">
                  <div className="intro-statement">
                    I BUILD TO <span className="highlight-olive">UNDERSTAND.</span>
                  </div>
                  
                  <div className="intro-paragraphs">
                    <p>
                      I&apos;m Darsh, a Computer Engineering student fascinated by what happens beneath the software we use every day. 
                      I&apos;m drawn to understanding technology from the ground up—from digital logic and <span className="tech-highlight">computer architecture</span> to <span className="tech-highlight">chip design</span>, <span className="tech-highlight">RTL</span>, and <span className="tech-highlight">embedded systems</span>—and how these layers come together to bridge <span className="tech-highlight">hardware</span> and <span className="tech-highlight">software</span>.
                    </p>
                    <p>
                      I enjoy taking an idea, breaking it down to its fundamentals, building it, testing where it fails, and iterating until it works. 
                      To me, engineering is less about simply knowing how something works and more about being able to <span className="tech-highlight">build it yourself</span>.
                    </p>
                    <p>
                      Whether I&apos;m designing digital systems, writing software, or experimenting with hardware, I&apos;m always looking for a deeper understanding of what&apos;s happening underneath the interface.
                    </p>
                  </div>

                  <div className="intro-footer">
                    <div className="footer-line" />
                    <div className="footer-content">
                      <span className="footer-kicker">CURRENTLY EXPLORING</span>
                      <span className="footer-tags">RTL DESIGN  /  COMPUTER ARCHITECTURE  /  EMBEDDED SYSTEMS</span>
                    </div>
                  </div>
                </div>
              )}
              
              {aboutTab === "interests" && (
                <div className="interests-container">
                  <div className="interests-intro">
                    <h3 className="interests-kicker">02 / INTERESTS</h3>
                    <h4 className="interests-headline">OUTSIDE THE LAB.</h4>
                    <p className="interests-subtitle">The things that keep me moving, curious, and creative.</p>
                  </div>
                  
                  <div className="interests-list">
                    <div className="interest-row" data-bg="BEATS">
                      <span className="interest-index">01</span>
                      <strong className="interest-name">DJING</strong>
                      <span className="interest-category">MUSIC / CREATIVE</span>
                    </div>
                    
                    <div className="interest-row" data-bg="COURT">
                      <span className="interest-index">02</span>
                      <strong className="interest-name">BASKETBALL</strong>
                      <span className="interest-category">SPORT</span>
                    </div>
                    
                    <div className="interest-row" data-bg="SLOPES">
                      <span className="interest-index">03</span>
                      <strong className="interest-name">SKIING</strong>
                      <span className="interest-category">OUTDOORS</span>
                    </div>
                    
                    <div className="interest-row" data-bg="WANDER">
                      <span className="interest-index">04</span>
                      <strong className="interest-name">TRAVELING</strong>
                      <span className="interest-category">EXPLORATION</span>
                    </div>
                    
                    <div className="interest-row" data-bg="HEROES">
                      <span className="interest-index">05</span>
                      <strong className="interest-name">MARVEL</strong>
                      <span className="interest-category">FILM / STORIES</span>
                    </div>
                  </div>
                </div>
              )}

              {aboutTab === "skills" && (
                <div className="skills-container">
                  <div className="skills-intro">
                    <h3 className="skills-kicker">03 / SKILLS</h3>
                    <h4 className="skills-headline">BUILDING ACROSS<br />HARDWARE & SOFTWARE</h4>
                    <p className="skills-description">
                      I&apos;m most interested in the boundary between hardware and software — designing systems, understanding how they work underneath, and building the software that brings them to life.
                    </p>
                  </div>
                  
                  <div className="skills-grid">
                    <div className="skills-group">
                      <h5>HARDWARE / SYSTEMS</h5>
                      <div className="skill-list">
                        <div className="skill-item"><span>01</span> SystemVerilog</div>
                        <div className="skill-item"><span>02</span> RTL Verification</div>
                        <div className="skill-item"><span>03</span> RISC-V</div>
                        <div className="skill-item"><span>04</span> Embedded Systems</div>
                      </div>
                    </div>
                    
                    <div className="skills-group">
                      <h5>SOFTWARE</h5>
                      <div className="skill-list">
                        <div className="skill-item"><span>01</span> C / C++</div>
                        <div className="skill-item"><span>02</span> Python</div>
                        <div className="skill-item"><span>03</span> React</div>
                        <div className="skill-item"><span>04</span> TypeScript</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {aboutTab === "awards" && <AwardSpotlight />}
            </div>
          </div>
          
          <div className="portrait-panel">
            <div className="portrait-frame">
              <img src="/me.jpg" alt="Darsh Srivastava" />
            </div>
            <div className="portrait-caption">
              <span className="caption-kicker">01 / PROFILE</span>
              <p>COMPUTER ENGINEER / BUILDER</p>
            </div>
          </div>
        </div>
      </section>
 <section id="works" className="works section"><div className="section-kicker">03 / SELECTED WORKS</div><div className="section-title-row"><h2>MY<br/>PROJECTS</h2><p>Projects where hardware, software, and curiosity meet.</p></div><div className="software-showcase"><BooksShowcase books={projects.map((p, index) => { const shades = ["#26382D", "#344B38", "#536D4C", "#6F8A61", "#8BA77A"]; const shade = shades[index % shades.length]; return {id: p.number,title: p.title,author: p.stack.join(" • "),year: "2026",stars: 0,desc: p.description,github: p.github,demo: p.demo,spineBg: shade,spineInk: "#E6E6E6",spineFont: "700 34px Georgia",backBg: shade,backInk: "230,230,230",edge: "#BAC8B1"}; })} heroTitle="" showNav={false} transparentBackground themeColors={{navy: "#404E3B", pink: "#7B9669", cream: "#E6E6E6", lav: "#BAC8B1", peri: "#7B9669", bgLight: "#E6E6E6", foregroundLight: "#404E3B"}} className="min-h-0" /></div></section>
 <section id="certs" className="certs section"><div className="section-kicker">04 / CREDENTIALS</div><div className="section-title-row"><h2>CERTIFICATIONS<br/>& CREDENTIALS</h2></div><div className="cert-list">{certs.map((c,i)=><a href={c.verify} className="cert" key={c.name+i}><span>{String(i+1).padStart(2,"0")}</span><strong>{c.name}</strong><em>{c.issuer}</em><time>{c.date}</time><b>↗</b></a>)}</div></section>
 <section id="contact" className="contact section">
  <div className="section-kicker">05 / LET'S CONNECT</div>
  <StaggeredGrid 
    centerText="LET'S BUILD SOMETHING." 
    images={["/me.jpg", "/robot.png", "/michael-jordan.jpg"]} 
    bentoItems={[
      {
        id: "repository",
        title: "Repository",
        subtitle: "Source code",
        description: "",
        icon: <FaGithub aria-hidden="true" />,
        href: "https://github.com/ds2272?tab=repositories"
      },
      {
        id: "connect",
        title: "Connect",
        subtitle: "Start a conversation",
        description: "",
        icon: <Link2 aria-hidden="true" />,
        href: "https://www.linkedin.com/in/darsh-srivastava"
      },
      {
         id: "reach",
         title: "Reach",
         subtitle: "Follow along",
         description: "",
         icon: <SiGmail aria-hidden="true" />,
         href: "https://mail.google.com/mail/?view=cm&fs=1&to=darshsrivas@gmail.com"
       }
    ]} 
    showFooter={false} 
    className="contact-staggered-grid"
  />
</section>
 <footer><span>© {new Date().getFullYear()} DARSH SRIVASTAVA</span><span>COMPUTER ENGINEERING</span><span>DS</span></footer></main>
}
