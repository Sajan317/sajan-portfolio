import { useState } from 'react';
import SystemStackCard from './components/SystemStackCard';
import {
    Github,
    Linkedin,
    Mail,
    Phone,
    MapPin,
    ExternalLink,
    FileText,
    Award,
    Code2,
    Shield,
    Briefcase,
    GraduationCap,
    Trophy,
    X,
    Download,
    CheckCircle2,
    Terminal,
} from 'lucide-react';
import {
    profile,
    skillGroups,
    projects,
    experience,
    certificates,
    education,
    extraInfo,
} from './data/portfolioData';

const CATEGORIES = [
    'All',
    'Systems & Security',
    'Full-Stack & Web',
    'AI & Research',
    'IoT & Robotics',
];

export default function App() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [activeDoc, setActiveDoc] = useState(null);

    const filteredProjects =
        selectedCategory === 'All'
            ? projects
            : projects.filter((p) => p.category === selectedCategory);

    const openCertificateById = (id) => {
        const found = certificates.find((c) => c.id === id);
        if (found) {
            setActiveDoc({
                title: found.title,
                subtitle: found.issuer,
                fileUrl: found.fileUrl,
                credentialNo: found.credentialNo,
            });
        }
    };

    return (
        <div className="app-shell">
            <header className="navbar">
                <div className="container nav-inner">
                    <a href="#top" className="brand">
                        <Terminal size={18} className="accent-icon" />
                        <span>sajan.dev</span>
                    </a>
                    <nav className="nav-links">
                        <a href="#projects">Projects</a>
                        <a href="#certificates">Certificates</a>
                        <a href="#experience">Experience</a>
                        <a href="#skills">Skills</a>
                        <a href="#education">Education</a>
                    </nav>
                    <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() =>
                            setActiveDoc({
                                title: 'Sajan Kumar Das — Curriculum Vitae',
                                subtitle: 'B.Tech CSIT • SOA University',
                                fileUrl: profile.resumeUrl,
                                credentialNo: 'Updated 2026 Resume',
                            })
                        }
                    >
                        <FileText size={15} />
                        <span>Resume</span>
                    </button>
                </div>
            </header>

            <main id="top">
                <section className="hero-section">
                    <div className="container hero-grid">
                        <div className="hero-content">
                            <div className="status-pill">
                                <span className="pulse-dot" />
                                Open to Software Engineer &amp; Full-Stack Roles (2027 Batch)
                            </div>
                            <h1>{profile.name}</h1>
                            <p className="hero-headline">{profile.headline}</p>
                            <p className="hero-bio">{profile.objective}</p>

                            <div className="hero-meta">
                                <span>
                                    <MapPin size={15} /> {profile.location}
                                </span>
                                <span>
                                    <Phone size={15} /> {profile.phone}
                                </span>
                                <a href={`mailto:${profile.email}`}>
                                    <Mail size={15} /> {profile.email}
                                </a>
                            </div>

                            <div className="hero-actions">
                                <a
                                    href={profile.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-primary"
                                >
                                    <Github size={17} />
                                    <span>GitHub (@Sajan317)</span>
                                </a>
                                <a
                                    href={profile.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-secondary"
                                >
                                    <Linkedin size={17} />
                                    <span>LinkedIn</span>
                                </a>
                                <a
                                    href={profile.resumeUrl}
                                    download="Sajan_Kumar_Das_Resume.pdf"
                                    className="btn btn-outline"
                                >
                                    <Download size={17} />
                                    <span>Download CV</span>
                                </a>
                            </div>
                        </div>

                        <div className="hero-photo-wrapper">
                            <SystemStackCard />
                            <div className="quick-stats">
                                <div className="stat-box">
                                    <strong>8+</strong>
                                    <span>Engineering Projects</span>
                                </div>
                                <div className="stat-box">
                                    <strong>4</strong>
                                    <span>Verified Credentials</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="projects" className="section">
                    <div className="container">
                        <div className="section-header">
                            <div>
                                <span className="section-kicker">
                                    <Code2 size={15} /> Engineering Portfolio
                                </span>
                                <h2>Featured Projects &amp; Research</h2>
                            </div>

                            <div className="filter-bar">
                                {CATEGORIES.map((cat) => (
                                    <button
                                        key={cat}
                                        type="button"
                                        className={`filter-chip ${selectedCategory === cat ? 'active' : ''
                                            }`}
                                        onClick={() => setSelectedCategory(cat)}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="projects-grid">
                            {filteredProjects.map((project) => (
                                <article key={project.id} className="card project-card">
                                    <div className="card-top">
                                        <span className="badge">{project.badge}</span>
                                        <span className="period">{project.period}</span>
                                    </div>

                                    <h3>{project.title}</h3>
                                    <p className="project-subtitle">{project.subtitle}</p>
                                    <p className="project-summary">{project.summary}</p>

                                    <ul className="bullet-list">
                                        {project.highlights.map((item, idx) => (
                                            <li key={idx}>{item}</li>
                                        ))}
                                    </ul>

                                    <div className="tag-row">
                                        {project.tech.map((t) => (
                                            <span key={t} className="tech-tag">
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    {(project.liveUrl || project.githubUrl) && (
                                        <div className="card-links">
                                            {project.liveUrl && (
                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="link-btn live"
                                                >
                                                    <ExternalLink size={15} />
                                                    <span>Live Demo</span>
                                                </a>
                                            )}
                                            {project.githubUrl && (
                                                <a
                                                    href={project.githubUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="link-btn"
                                                >
                                                    <Github size={15} />
                                                    <span>Source Code</span>
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="certificates" className="section section-alt">
                    <div className="container">
                        <div className="section-header">
                            <div>
                                <span className="section-kicker">
                                    <Award size={15} /> Verified Credentials
                                </span>
                                <h2>Certifications, Symposia &amp; Awards</h2>
                            </div>
                            <p className="section-note">
                                Click any credential to inspect the official issued PDF certificate.
                            </p>
                        </div>

                        <div className="cert-grid">
                            {certificates.map((cert) => (
                                <div key={cert.id} className="card cert-card">
                                    <div className="card-top">
                                        <span className="badge badge-gold">{cert.tag}</span>
                                        <span className="period">{cert.date}</span>
                                    </div>

                                    <h3>{cert.title}</h3>
                                    <p className="cert-issuer">{cert.issuer}</p>
                                    <p className="cert-desc">{cert.description}</p>

                                    <div className="cert-meta">
                                        <div>
                                            <strong>ID / Ref:</strong> {cert.credentialNo}
                                        </div>
                                        <div>
                                            <strong>Signatories:</strong> {cert.signatories}
                                        </div>
                                    </div>

                                    <div className="cert-actions">
                                        <button
                                            type="button"
                                            className="btn btn-primary btn-sm"
                                            onClick={() =>
                                                setActiveDoc({
                                                    title: cert.title,
                                                    subtitle: cert.issuer,
                                                    fileUrl: cert.fileUrl,
                                                    credentialNo: cert.credentialNo,
                                                })
                                            }
                                        >
                                            <CheckCircle2 size={15} />
                                            <span>Verify &amp; View PDF</span>
                                        </button>
                                        <a
                                            href={cert.fileUrl}
                                            download
                                            className="btn btn-outline btn-sm"
                                        >
                                            <Download size={15} />
                                            <span>Download</span>
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="experience" className="section">
                    <div className="container">
                        <div className="section-header">
                            <div>
                                <span className="section-kicker">
                                    <Briefcase size={15} /> Industrial Exposure
                                </span>
                                <h2>Internship Experience</h2>
                            </div>
                        </div>

                        {experience.map((exp, idx) => (
                            <div key={idx} className="card exp-card">
                                <div className="exp-header">
                                    <div>
                                        <h3>{exp.role}</h3>
                                        <p className="exp-org">{exp.organization}</p>
                                        <p className="exp-affil">{exp.affiliation}</p>
                                    </div>
                                    <div className="exp-right">
                                        <span className="badge">{exp.period}</span>
                                        <span className="reg-text">{exp.regInfo}</span>
                                    </div>
                                </div>

                                <ul className="bullet-list">
                                    {exp.bullets.map((b, i) => (
                                        <li key={i}>{b}</li>
                                    ))}
                                </ul>

                                <div className="exp-footer">
                                    <button
                                        type="button"
                                        className="btn btn-outline btn-sm"
                                        onClick={() => openCertificateById(exp.certificateId)}
                                    >
                                        <FileText size={15} />
                                        <span>View CTTC Certificate &amp; Training Letter</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="skills" className="section section-alt">
                    <div className="container">
                        <div className="section-header">
                            <div>
                                <span className="section-kicker">
                                    <Shield size={15} /> Technical Stack
                                </span>
                                <h2>Skills &amp; Technologies</h2>
                            </div>
                        </div>

                        <div className="skills-grid">
                            {skillGroups.map((group) => (
                                <div key={group.category} className="card skill-card">
                                    <h3>{group.category}</h3>
                                    <div className="tag-row">
                                        {group.items.map((skill) => (
                                            <span key={skill} className="tech-tag tech-tag-lg">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="education" className="section">
                    <div className="container two-col-grid">
                        <div>
                            <span className="section-kicker">
                                <GraduationCap size={15} /> Academic Background
                            </span>
                            <h2>Education</h2>

                            <div className="stack-list">
                                {education.map((edu, idx) => (
                                    <div key={idx} className="card edu-card">
                                        <div className="card-top">
                                            <span className="period">{edu.period}</span>
                                            <span className="score-pill">{edu.score}</span>
                                        </div>
                                        <h3>{edu.degree}</h3>
                                        <p className="edu-inst">{edu.institution}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <span className="section-kicker">
                                <Trophy size={15} /> Leadership &amp; Athletics
                            </span>
                            <h2>Extracurricular &amp; Languages</h2>

                            <div className="card edu-card">
                                <h3>Competitive Sports</h3>
                                <ul className="bullet-list">
                                    {extraInfo.athletics.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                    ))}
                                </ul>

                                <h3 style={{ marginTop: '1.5rem' }}>Languages</h3>
                                <div className="tag-row">
                                    {extraInfo.languages.map((lang) => (
                                        <span key={lang} className="tech-tag tech-tag-lg">
                                            {lang}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="footer">
                <div className="container footer-inner">
                    <div>
                        <strong>{profile.name}</strong>
                        <p>Built with React &amp; Vite • Deployed on Vercel</p>
                    </div>
                    <div className="footer-links">
                        <a href={profile.github} target="_blank" rel="noreferrer">
                            GitHub
                        </a>
                        <a href={profile.linkedin} target="_blank" rel="noreferrer">
                            LinkedIn
                        </a>
                        <a href={`mailto:${profile.email}`}>Email</a>
                    </div>
                </div>
            </footer>

            {activeDoc && (
                <div className="modal-backdrop" onClick={() => setActiveDoc(null)}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <div>
                                <h3>{activeDoc.title}</h3>
                                <p>
                                    {activeDoc.subtitle} • <span>{activeDoc.credentialNo}</span>
                                </p>
                            </div>
                            <div className="modal-controls">
                                <a
                                    href={activeDoc.fileUrl}
                                    download
                                    className="btn btn-primary btn-sm"
                                >
                                    <Download size={15} />
                                    <span>Download PDF</span>
                                </a>
                                <button
                                    type="button"
                                    className="icon-close"
                                    onClick={() => setActiveDoc(null)}
                                    aria-label="Close modal"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>
                        <div className="modal-body">
                            <iframe
                                src={activeDoc.fileUrl}
                                title={activeDoc.title}
                                className="pdf-frame"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}