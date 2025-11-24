import React, { useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code, Database, Terminal, Award, ChevronRight, Server } from 'lucide-react';
import { motion } from 'framer-motion';
import './App.css';

function App() {
  // --- MOUSE TRACKING FOR GLOW ---
  useEffect(() => {
    const syncPointer = ({ x, y }) => {
      document.documentElement.style.setProperty('--x', x.toFixed(2));
      document.documentElement.style.setProperty('--xp', (x / window.innerWidth).toFixed(2));
      document.documentElement.style.setProperty('--y', y.toFixed(2));
      document.documentElement.style.setProperty('--yp', (y / window.innerHeight).toFixed(2));
    };
    document.body.addEventListener('pointermove', syncPointer);
    return () => document.body.removeEventListener('pointermove', syncPointer);
  }, []);

  const personalInfo = {
    name: "Savero Madajaya",
    role: "Informatics Student & Data Science Enthusiast",
    university: "Universitas Multimedia Nusantara",
    location: "Parung Panjang, Indonesia",
    gpa: "3.72 / 4.00",
    email: "savero2605@gmail.com",
    linkedin: "https://www.linkedin.com/in/savero-madajaya-b29372234/",
    github: "https://github.com/rverkotz"
  };

  const experiences = [
    {
      title: "Laboratory Teaching Assistant",
      company: "Universitas Multimedia Nusantara",
      date: "Feb 2025 - Present",
      link: "https://www.umn.ac.id", 
      desc: [
        "Achieved a 97.2/100 performance rating.",
        "Facilitated hands-on Ubuntu & OS laboratory sessions.",
        "Helped 29 out of 35 students secure 'A' level grades."
      ]
    },
    {
      title: "Web Developer",
      company: "ALIVE 10.0 (UMN Medical Center)",
      date: "Jun 2024",
      link: "#",
      desc: [
        "Engineered a responsive event website focusing on UX/UI.",
        "Optimized homepage navigation for health-focused themes."
      ]
    },
    {
      title: "Medical Team & Committee",
      company: "UMN Medical Center & OMB UMN",
      date: "2023 - 2024",
      link: "#",
      desc: [
        "Safeguarded participants during large-scale campus events.",
        "Orchestrated health protocols for new student orientation."
      ]
    }
  ];

  const certifications = [
    {
      name: "Practical Real Business App using ML",
      issuer: "DQLab & Kominfo (FGA)",
      date: "Sep 2025",
      link: "https://dqlab.id",
      tags: ["Machine Learning", "Python"]
    },
    {
      name: "HCIA-AI V3.5",
      issuer: "Huawei",
      date: "Valid until 2028",
      link: "https://e.huawei.com/en/talent/",
      tags: ["AI Architecture", "Deep Learning"]
    },
    {
      name: "HCIA-openGauss V1.0",
      issuer: "Huawei",
      date: "Valid until 2028",
      link: "https://e.huawei.com/en/talent/",
      tags: ["Database", "SQL"]
    }
  ];

  const skills = [
    { name: "Python (Data Science)", icon: <Terminal size={20} /> },
    { name: "SQL & Databases", icon: <Database size={20} /> },
    { name: "React.js & Web Dev", icon: <Code size={20} /> },
    { name: "Machine Learning", icon: <Award size={20} /> },
    { name: "Linux / Ubuntu", icon: <Server size={20} /> },
  ];

  return (
    <div className="app">
      {/* Navigation (CENTERED) */}
      <nav>
        <div className="nav-content">
          <div className="logo">&lt;Savero.Dev /&gt;</div>
          <div style={{ display: 'flex', gap: '25px', fontSize: '0.9rem' }}>
            <a href="#about" style={{color: 'hsl(var(--text-primary))', textDecoration: 'none'}}>About</a>
            <a href="#experience" style={{color: 'hsl(var(--text-primary))', textDecoration: 'none'}}>Experience</a>
            <a href="#certifications" style={{color: 'hsl(var(--text-primary))', textDecoration: 'none'}}>Certs</a>
            <a href="#contact" style={{color: 'hsl(var(--text-primary))', textDecoration: 'none'}}>Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section (LEFT ALIGNED CONTENT) */}
      <section id="about" className="container hero">
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.7 }}
        >
          <p className="mono-font" style={{ color: 'hsl(var(--accent-cyan))', marginBottom: '15px' }}>Hi, my name is</p>
          <h1>{personalInfo.name}.</h1>
          <h2 style={{ color: 'hsl(var(--text-secondary))', fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginTop: '-10px', fontWeight: 600 }}>
            I build things with Data & Code.
          </h2>
          <p>
            I'm an {personalInfo.role} based in {personalInfo.location}. 
            Currently studying at {personalInfo.university} (GPA {personalInfo.gpa}).
          </p>
          
          <div style={{ marginTop: '2rem', display: 'flex', gap: '15px' }}>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" 
               style={{background: 'hsl(var(--accent-cyan))', color: '#0a0f1c', padding: '14px 28px', borderRadius: '4px', textDecoration: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px'}}>
              <Linkedin size={18} /> LinkedIn
            </a>
            <a href={personalInfo.github} target="_blank" rel="noreferrer" 
               style={{border: '1px solid hsl(var(--accent-cyan))', color: 'hsl(var(--accent-cyan))', padding: '14px 28px', borderRadius: '4px', textDecoration: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px'}}>
              <Github size={18} /> GitHub
            </a>
          </div>
        </motion.div>
      </section>

      {/* Experience Section (CENTERED TITLE) */}
      <section id="experience" className="container">
        <h2 className="section-title"><span className="mono-font" style={{color: 'hsl(var(--accent-cyan))', marginRight: '10px'}}>01.</span> Experience</h2>
        
        <div className="grid-cards">
          {experiences.map((exp, index) => (
            <motion.a 
              href={exp.link}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              className="glow-card"
              data-glow
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="glow-card-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <h3>{exp.title}</h3>
                  <ExternalLink size={16} color="hsl(var(--accent-cyan))" />
                </div>
                <span className="card-subtitle">{exp.company} | {exp.date}</span>
                <ul>
                  {exp.desc.map((item, i) => (
                    <li key={i}><ChevronRight size={16} color="hsl(var(--accent-cyan))" style={{minWidth: '16px'}} /> {item}</li>
                  ))}
                </ul>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Certifications Section (CENTERED TITLE) */}
      <section id="certifications" className="container">
        <h2 className="section-title"><span className="mono-font" style={{color: 'hsl(var(--accent-cyan))', marginRight: '10px'}}>02.</span> Certifications</h2>
        
        <div className="grid-cards">
          {certifications.map((cert, index) => (
            <motion.a 
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              className="glow-card"
              data-glow
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="glow-card-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <Award size={32} color="hsl(var(--accent-cyan))" />
                  <ExternalLink size={18} color="hsl(var(--text-secondary))" />
                </div>
                <h3 style={{ marginTop: '1.5rem', fontSize: '1.1rem' }}>{cert.name}</h3>
                <span className="card-subtitle" style={{marginBottom: '0.5rem'}}>{cert.issuer}</span>
                <p style={{ fontSize: '0.85rem', color: 'hsl(var(--text-secondary))', fontFamily: 'Fira Code' }}>{cert.date}</p>
                <div className="tag-container">
                  {cert.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Skills Section (CENTERED TITLE & GRID) */}
      <section id="skills" className="container">
        <h2 className="section-title"><span className="mono-font" style={{color: 'hsl(var(--accent-cyan))', marginRight: '10px'}}>03.</span> Technical Skills</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          {skills.map((skill, index) => (
            <div key={index} style={{ 
              background: 'hsl(var(--card-bg))', 
              border: '1px solid hsl(var(--text-secondary) / 0.2)',
              padding: '1rem 1.5rem', 
              borderRadius: '8px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px',
              color: 'hsl(var(--text-primary))'
            }}>
              {skill.icon}
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section (FULLY CENTERED) */}
      <section id="contact" className="container">
         <h2 className="section-title"><span className="mono-font" style={{color: 'hsl(var(--accent-cyan))', marginRight: '10px'}}>04.</span> What's Next?</h2>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Get In Touch</h2>
        <p style={{ marginBottom: '2.5rem', color: 'hsl(var(--text-secondary))' }}>
          I am currently open for opportunities in Data Science and Web Development. 
        </p>
        <a href={`mailto:${personalInfo.email}`} 
           style={{
             display: 'inline-flex', alignItems: 'center', gap: '10px',
             background: 'transparent', border: '1px solid hsl(var(--accent-cyan))', 
             color: 'hsl(var(--accent-cyan))', padding: '15px 30px', 
             borderRadius: '4px', textDecoration: 'none', fontWeight: 600, fontSize: '1.1rem'
           }}>
          <Mail size={20} /> Say Hello
        </a>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p className="mono-font" style={{ fontSize: '0.9rem' }}>Designed & Built by {personalInfo.name}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;