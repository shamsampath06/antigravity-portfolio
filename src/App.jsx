import React, { useState, useEffect } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  User,
  Briefcase,
  Send,
  ChevronRight,
  Menu,
  X,
  Terminal,
  Cpu,
  FileText,
  Layers,
  Brain,
  Database,
  Wrench
} from 'lucide-react';
import { ErrorBoundary } from 'react-error-boundary';
import NeuralBackground from './components/NeuralBackground';
import RevealOnScroll from './components/RevealOnScroll';
import TerminalComponent from './components/Terminal'; // Renaming to avoid conflict with lucide icon
import ProjectModal from './components/ProjectModal';

const ErrorFallback = ({ error }) => (
  <div role="alert" className="min-h-screen flex items-center justify-center bg-neutral-950 text-red-400 p-4">
    <div className="bg-neutral-900 p-8 rounded-xl border border-red-900/50 max-w-lg w-full">
      <h2 className="text-xl font-bold mb-4">Something went wrong</h2>
      <pre className="text-xs bg-black/50 p-4 rounded overflow-auto">{error.message}</pre>
      <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-red-900/50 hover:bg-red-900/80 rounded transition-colors text-sm">
        Reload Page
      </button>
    </div>
  </div>
);

const PortfolioContent = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState(null);
  const [photoError, setPhotoError] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  React.useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % profile.role.length;
      const fullText = profile.role[i];

      setText(isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', 'about', 'projects', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: "-20% 0px -35% 0px" }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
      setActiveSection(id);
    }
  };

  const profile = {
    name: "SHAM S",
    initials: "SS",
    role: ["AI & Data Science Student", "Machine Learning Enthusiast", "Automation Specialist", "Data Analyst"],
    bio: "AI & Data Science student with strong expertise in Machine Learning, Automation, and Data Analysis. I have built real-world projects including emission prediction models, object detection systems, and intelligent dashboards. Passionate about turning data into impactful solutions and building scalable AI systems.",
    photo: "/photo.jpeg",
    stats: [
      { value: "3+", label: "Projects Built" },
      { value: "92%", label: "Best Model Accuracy" },
    ],
    skills: [
      {
        category: "AI & Machine Learning",
        icon: "brain",
        items: ["Machine Learning", "Random Forest", "YOLOv3-Tiny", "Regression & Classification", "Feature Engineering", "Model Evaluation"]
      },
      {
        category: "Data & Analytics",
        icon: "database",
        items: ["Python", "Pandas", "Scikit-learn", "Power BI", "Matplotlib", "Seaborn", "EDA", "SQL"]
      },
      {
        category: "Tools & Frameworks",
        icon: "wrench",
        items: ["Streamlit", "OpenCV", "n8n", "Power Automate", "Java", "API Integration", "Python Automation"]
      }
    ],
    projects: [
      {
        title: "Greenhouse Gas Emissions Predictor",
        desc: "ML model using Random Forest to predict supply chain emission factors based on data quality indicators. Achieved 90% prediction accuracy and improved reliability in emission estimation.",
        tags: ["Python", "Random Forest", "Scikit-learn", "Pandas"],
        link: "https://github.com/shamsampath06"
      },
      {
        title: "AI Real-Time Object Detection",
        desc: "Real-time object detection app using YOLOv3-Tiny and OpenCV with an interactive Streamlit interface. Detects and classifies multiple objects from webcam/video with 92% accuracy.",
        tags: ["Python", "YOLOv3-Tiny", "OpenCV", "Streamlit"],
        link: "https://github.com/shamsampath06"
      },
      {
        title: "Bank Customer Churn Dashboard",
        desc: "Interactive Power BI dashboard analyzing customer churn patterns across age, gender, country, credit score, and product usage. Improved decision-making efficiency by 25%.",
        tags: ["Power BI", "EDA", "Data Visualization", "Business Intelligence"],
        link: "https://github.com/shamsampath06"
      }
    ],
    social: {
      github: "https://github.com/shamsampath06",
      linkedin: "https://www.linkedin.com/in/sham-sampath/",
      email: "shamsampth06@gmail.com"
    }
  };

  const handleContact = (e) => {
    e.preventDefault();
    setFormStatus("Sending...");
    setTimeout(() => {
      setFormStatus("Message sent successfully! I'll get back to you soon.");
      e.target.reset();
      setTimeout(() => setFormStatus(null), 4000);
    }, 1500);
  };

  const SkillIcon = ({ type }) => {
    if (type === "brain") return <Brain size={18} />;
    if (type === "database") return <Database size={18} />;
    if (type === "wrench") return <Wrench size={18} />;
    return <Code size={18} />;
  };

  return (
    <div className="min-h-screen text-neutral-300 font-sans selection:bg-white/10 selection:text-white">
      {/* Luxury light sweep — defined in index.css */}
      <div className="luxury-sweep" aria-hidden="true" />

      <div className="luxury-vignette" aria-hidden="true" />

      {/* Neural Network Background - NEW */}
      <NeuralBackground />

      {/* Page content */}
      <div>

        {/* Navigation */}
        <nav className="fixed top-0 w-full z-50 bg-neutral-950/80 backdrop-blur-md border-b border-white/10 shadow-lg shadow-emerald-900/10 transition-all duration-300">
          <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
            <div
              className="group cursor-pointer"
              onClick={() => scrollTo('home')}
            >
              <div className="relative">
                <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 tracking-tight group-hover:from-emerald-300 group-hover:to-cyan-300 transition-all duration-300">SS.DEV</span>
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg blur opacity-20 group-hover:opacity-50 transition duration-500"></div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {['About', 'Projects', 'Skills', 'Contact'].map((item) => {
                const isActive = activeSection === item.toLowerCase();
                return (
                  <button
                    key={item}
                    onClick={() => scrollTo(item.toLowerCase())}
                    className={`relative text-sm font-medium transition-all duration-300 group py-1
                      ${isActive ? 'text-white' : 'text-neutral-500 hover:text-white'}
                    `}
                  >
                    {item}
                    {/* Active/Hover Underline */}
                    <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-400 to-cyan-400 transform transition-transform duration-300 origin-left
                      ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}
                    `} />
                    {/* Subtle Glow for Active */}
                    {isActive && (
                      <span className="absolute -inset-2 bg-emerald-500/10 blur-md rounded-full -z-10"></span>
                    )}
                  </button>
                );
              })}

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-4 py-2 text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-300 flex items-center gap-2 rounded-full border border-neutral-800 hover:border-white/20 hover:bg-white/5"
              >
                <span>Resume</span>
                <FileText size={14} className="group-hover:text-emerald-400 transition-colors duration-300" />
              </a>

              <button
                onClick={() => scrollTo('contact')}
                className="relative px-6 py-2 rounded-full overflow-hidden group bg-white text-neutral-950 text-sm font-semibold shadow-[0_0_10px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 flex items-center gap-2">
                  Hire Me
                </span>
              </button>
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden text-neutral-400 hover:text-white transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-20 w-full bg-neutral-950/95 backdrop-blur-xl border-b border-neutral-800/60 p-6 shadow-2xl animate-in slide-in-from-top-2 duration-200">
              <div className="flex flex-col gap-6">
                {['About', 'Projects', 'Skills', 'Contact'].map((item) => {
                  const isActive = activeSection === item.toLowerCase();
                  return (
                    <button
                      key={item}
                      onClick={() => scrollTo(item.toLowerCase())}
                      className={`text-left text-lg font-medium transition-colors flex items-center justify-between group
                        ${isActive ? 'text-white' : 'text-neutral-400 hover:text-white'}
                      `}
                    >
                      {item}
                      {isActive && <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>}
                    </button>
                  );
                })}
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-left text-lg font-medium text-neutral-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  Resume <FileText size={18} />
                </a>
              </div>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <section id="home" className="pt-40 pb-20 px-6 relative z-10">
          <RevealOnScroll>
            <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-neutral-400 text-xs font-semibold mb-6 tracking-wider uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Open to opportunities
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
                Hi, I'm <span className="text-white">{profile.name}</span>
              </h1>
              <div className="h-8 mb-4">
                <p className="text-xl md:text-2xl text-neutral-400 font-medium">
                  I am a <span className="text-emerald-400">{text}</span>
                  <span className="animate-pulse">|</span>
                </p>
              </div>
              <p className="max-w-2xl text-lg text-neutral-500 mb-10 leading-relaxed">
                {profile.bio}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => scrollTo('projects')}
                  className="px-8 py-4 rounded-xl bg-white text-neutral-950 font-bold hover:bg-neutral-200 transition-all flex items-center gap-2"
                >
                  View Projects <ChevronRight size={18} />
                </button>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-xl bg-white/5 border border-neutral-700 text-white font-bold hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  Download Resume <FileText size={18} />
                </a>
                <div className="flex items-center gap-3 px-4">
                  <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 text-neutral-500 hover:text-white hover:bg-white/10 transition-all border border-neutral-800">
                    <Github size={20} />
                  </a>
                  <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 text-neutral-500 hover:text-white hover:bg-white/10 transition-all border border-neutral-800">
                    <Linkedin size={20} />
                  </a>
                  <a href={`mailto:${profile.social.email}`} className="p-3 rounded-xl bg-white/5 text-neutral-500 hover:text-white hover:bg-white/10 transition-all border border-neutral-800">
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6 bg-white/[0.02] relative z-10">
          <RevealOnScroll threshold={0.2}>
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-neutral-700 to-neutral-600 rounded-2xl blur opacity-15 group-hover:opacity-30 transition duration-1000"></div>
                <div className="relative aspect-square rounded-2xl bg-neutral-900 overflow-hidden border border-neutral-800">
                  {!photoError ? (
                    <img
                      src={profile.photo}
                      alt={profile.name}
                      className="w-full h-full object-cover"
                      onError={() => setPhotoError(true)}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-neutral-700">
                      <User size={120} strokeWidth={1} />
                    </div>
                  )}
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                  <User className="text-neutral-500" /> About Me
                </h2>
                <p className="text-neutral-400 mb-8 leading-relaxed text-lg">
                  {profile.bio}
                </p>
                <div className="grid grid-cols-2 gap-6">
                  {profile.stats.map((stat, i) => (
                    <div key={i} className="p-4 rounded-xl bg-white/[0.03] border border-neutral-800">
                      <div className="text-2xl font-bold text-white">{stat.value}</div>
                      <div className="text-sm text-neutral-500 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll threshold={0.1}>
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
                  <Briefcase className="text-neutral-500" /> Featured Projects
                </h2>
                <p className="text-neutral-500 max-w-lg">
                  Real-world AI & Data Science projects that demonstrate my technical capabilities.
                </p>
              </div>
            </RevealOnScroll>

            <div className="grid md:grid-cols-3 gap-8">
              {profile.projects.map((project, idx) => (
                <RevealOnScroll key={idx} delay={idx * 100} threshold={0.1}>
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="group relative rounded-2xl bg-white/[0.03] border border-neutral-800 p-8 hover:border-neutral-600 transition-all duration-300 flex flex-col h-full hover:bg-white/[0.04] cursor-pointer"
                  >
                    <div className="mb-6 p-3 rounded-xl bg-white/[0.05] w-fit text-neutral-400 group-hover:scale-110 transition-transform">
                      <Layers size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">{project.title}</h3>
                    <p className="text-neutral-500 text-sm mb-6 flex-grow leading-relaxed">
                      {project.desc}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 rounded text-[10px] font-bold tracking-wider uppercase bg-white/[0.04] text-neutral-500 border border-neutral-800">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-neutral-400 hover:text-white transition-colors group-hover:gap-3">
                      View Details <ExternalLink size={14} />
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24 px-6 bg-white/[0.02] relative z-10">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <h2 className="text-3xl font-bold text-white mb-12 text-center flex items-center justify-center gap-3">
                <Terminal className="text-neutral-500" /> My Toolkit
              </h2>
            </RevealOnScroll>
            <div className="grid md:grid-cols-3 gap-8">
              {profile.skills.map((skillGroup, idx) => (
                <RevealOnScroll key={idx} delay={idx * 100}>
                  <div className="bg-[#0f0f0f] p-8 rounded-2xl border border-neutral-800 hover:border-neutral-600 transition-colors">
                    <h3 className="text-neutral-400 font-bold mb-6 flex items-center gap-2 text-sm uppercase tracking-wider">
                      <SkillIcon type={skillGroup.icon} />
                      {skillGroup.category}
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {skillGroup.items.map(skill => (
                        <div key={skill} className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-neutral-800 text-sm text-neutral-400 hover:border-neutral-600 hover:text-white transition-colors">
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Let's work together.</h2>
              <p className="text-neutral-500">I'm open to internships, collaborations, and full-time opportunities.</p>
              <div className="flex justify-center gap-4 mt-6">
                <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] border border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-600 transition-all text-sm">
                  <Github size={16} /> GitHub
                </a>
                <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] border border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-600 transition-all text-sm">
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a href={`mailto:${profile.social.email}`} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] border border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-600 transition-all text-sm">
                  <Mail size={16} /> Email
                </a>
              </div>
            </div>

            <form onSubmit={handleContact} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 ml-1">Name</label>
                  <input required type="text" placeholder="Your Name" className="w-full bg-white/[0.03] border border-neutral-800 rounded-xl px-5 py-4 focus:outline-none focus:border-neutral-500 transition-all text-white placeholder:text-neutral-700" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 ml-1">Email</label>
                  <input required type="email" placeholder="your@email.com" className="w-full bg-white/[0.03] border border-neutral-800 rounded-xl px-5 py-4 focus:outline-none focus:border-neutral-500 transition-all text-white placeholder:text-neutral-700" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 ml-1">Message</label>
                <textarea required rows="5" placeholder="Tell me about your project or opportunity..." className="w-full bg-white/[0.03] border border-neutral-800 rounded-xl px-5 py-4 focus:outline-none focus:border-neutral-500 transition-all text-white resize-none placeholder:text-neutral-700"></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-white text-neutral-950 font-bold transition-all flex items-center justify-center gap-2 hover:bg-neutral-200"
              >
                Send Message <Send size={18} />
              </button>
              {formStatus && (
                <p className="text-center text-neutral-400 font-medium animate-pulse">{formStatus}</p>
              )}
            </form>
          </div>
        </section>

        {/* Terminal Section */}
        <section className="py-20 px-6 bg-black/50 overflow-hidden">
          <div className="max-w-4xl mx-auto">
            <RevealOnScroll>
              <h2 className="text-center text-sm font-mono text-emerald-500 mb-6 tracking-widest uppercase">
                <span className="text-neutral-600 mr-2">$</span>
                Interactive Terminal
              </h2>
              <TerminalComponent />
            </RevealOnScroll>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-neutral-800/50 px-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-neutral-600 text-sm">
              © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind.
            </div>
            <div className="flex items-center gap-6">
              <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="text-neutral-600 hover:text-white transition-colors text-sm">GitHub</a>
              <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-neutral-600 hover:text-white transition-colors text-sm">LinkedIn</a>
              <a href={`mailto:${profile.social.email}`} className="text-neutral-600 hover:text-white transition-colors text-sm">Email</a>
            </div>
          </div>
        </footer>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

const App = () => (
  <ErrorBoundary FallbackComponent={ErrorFallback}>
    <PortfolioContent />
  </ErrorBoundary>
);

export default App;