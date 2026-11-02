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
  Wrench,
  MapPin,
  Calendar,
  Star,
  GitFork,
  Award,
  TrendingUp,
  Shield,
  Zap,
  Heart,
  Eye,
  Filter
} from 'lucide-react';
import { ErrorBoundary } from 'react-error-boundary';
import NeuralBackground from './components/NeuralBackground';
import RevealOnScroll from './components/RevealOnScroll';
import TerminalComponent from './components/Terminal';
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
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const profile = {
    name: "SHAM S",
    initials: "SS",
    role: ["AI/ML Engineer", "Computer Vision Specialist", "Data Scientist", "Full-Stack AI Developer", "Automation Engineer"],
    bio: "AI/ML Engineer passionate about building intelligent systems for Healthcare, Computer Vision & Sustainability. I specialise in crafting end-to-end AI pipelines — from raw data to deployed product — using Python, TensorFlow, and modern web frameworks.",
    longBio: "Currently pursuing AI & Data Science, I bridge the gap between research and real-world impact. With hands-on experience in deep learning, computer vision, NLP, and data analytics, I've shipped projects ranging from real-time object detection systems and AI healthcare companions to greenhouse gas predictors and water quality forecasters.",
    photo: "/photo.jpeg",
    location: "India",
    availability: "Open to Opportunities",
    stats: [
      { value: "12+", label: "GitHub Projects" },
      { value: "92%", label: "Best Model Accuracy" },
      { value: "5+", label: "AI Domains Covered" },
      { value: "2025", label: "Active Since" },
    ],
    education: [
      {
        degree: "B.Tech — Artificial Intelligence & Data Science",
        institution: "Current",
        year: "2023 – Present",
        desc: "Focused on Machine Learning, Deep Learning, Computer Vision, and Data Engineering."
      }
    ],
    experience: [
      {
        role: "AI/ML Project Developer",
        company: "Self-Directed / Academic",
        period: "2025 – Present",
        desc: "Built 12+ end-to-end AI/ML projects spanning healthcare, sustainability, finance, and computer vision domains."
      }
    ],
    certifications: [
      "Machine Learning — Scikit-learn & Python",
      "Computer Vision — OpenCV & YOLO",
      "Data Analytics — Power BI & SQL",
      "Automation — n8n & Power Automate"
    ],
    skills: [
      {
        category: "AI & Machine Learning",
        icon: "brain",
        items: ["Machine Learning", "Deep Learning", "TensorFlow", "Random Forest", "YOLOv3/v5", "CNN", "Regression & Classification", "Feature Engineering", "Model Evaluation", "Transfer Learning"]
      },
      {
        category: "Computer Vision & NLP",
        icon: "eye",
        items: ["OpenCV", "Image Segmentation", "Object Detection", "YOLO", "PIL/Pillow", "Real-time Detection", "NLP", "LLM Integration", "RAG Systems"]
      },
      {
        category: "Data & Analytics",
        icon: "database",
        items: ["Python", "Pandas", "NumPy", "Scikit-learn", "Power BI", "Matplotlib", "Seaborn", "EDA", "SQL", "Jupyter Notebook"]
      },
      {
        category: "Web & Full-Stack",
        icon: "code",
        items: ["Next.js", "TypeScript", "React", "Streamlit", "FastAPI", "REST APIs", "HTML/CSS", "Tailwind CSS"]
      },
      {
        category: "Tools & Automation",
        icon: "wrench",
        items: ["n8n", "Power Automate", "Java", "API Integration", "Python Automation", "Git", "GitHub", "VS Code", "Google Colab"]
      },
      {
        category: "Cloud & Deployment",
        icon: "zap",
        items: ["Vercel", "Streamlit Cloud", "Hugging Face Spaces", "GitHub Actions", "Docker (basics)"]
      }
    ],
    projects: [
      {
        title: "NeuroQuery",
        desc: "An AI-powered query system leveraging neural networks for intelligent information retrieval. Implements RAG (Retrieval-Augmented Generation) to provide context-aware answers from large document corpora.",
        longDesc: "NeuroQuery is a sophisticated AI query system that combines the power of Large Language Models with a custom retrieval pipeline. It indexes large document sets and answers user questions with high contextual accuracy, making it ideal for research assistance and knowledge management.",
        tags: ["Python", "NLP", "RAG", "LLM", "AI"],
        link: "https://github.com/shamsampath06/NeuroQuery-",
        category: "NLP/AI",
        features: ["RAG Pipeline", "Neural Search", "Context-Aware QA", "Document Indexing", "API Integration"],
        status: "Active"
      },
      {
        title: "Indian Currency Recognition",
        desc: "Deep learning model for real-time recognition and classification of Indian currency notes. Uses CNN architecture with OpenCV for accurate detection across varying lighting conditions.",
        longDesc: "A computer vision solution that uses Convolutional Neural Networks to accurately identify and classify Indian currency denominations (₹10 to ₹2000). The system handles real-world challenges like crumpled notes, varying lighting, and different angles.",
        tags: ["Python", "CNN", "OpenCV", "Deep Learning", "Computer Vision"],
        link: "https://github.com/shamsampath06/Indian_currency_recognition-",
        category: "Computer Vision",
        features: ["Real-time Recognition", "Multi-denomination Support", "Lighting Invariant", "High Accuracy", "Streamlit UI"],
        status: "Complete"
      },
      {
        title: "AI Mental Health Companion",
        desc: "Empathetic AI chatbot providing mental health support, mood tracking, and personalised wellness recommendations. Built with compassionate NLP for sensitive conversations.",
        longDesc: "A responsible AI application designed to support mental wellness. The companion engages in empathetic conversations, tracks mood over time, suggests coping strategies, and provides resources — all while maintaining user privacy and safety guardrails.",
        tags: ["Python", "NLP", "LLM", "Streamlit", "Healthcare AI"],
        link: "https://github.com/shamsampath06/Ai_mental_health_companion",
        category: "Healthcare AI",
        features: ["Empathetic NLP", "Mood Tracking", "Crisis Detection", "Personalised Tips", "Privacy-First Design"],
        status: "Active"
      },
      {
        title: "CARE-FLOW-AI",
        desc: "Full-stack AI healthcare management platform built with Next.js & TypeScript. Automates patient workflows, appointment scheduling, and clinical data analysis using AI-driven insights.",
        longDesc: "An end-to-end healthcare automation platform that leverages AI to streamline clinical workflows. Features include patient intake automation, appointment scheduling, insurance eligibility checks, and AI-powered analytics dashboards for clinicians.",
        tags: ["TypeScript", "Next.js", "Healthcare AI", "Full-Stack", "Automation"],
        link: "https://github.com/shamsampath06/CARE-FLOW-AI",
        category: "Healthcare AI",
        features: ["Patient Workflow Automation", "AI Analytics Dashboard", "Appointment Scheduling", "Insurance Checks", "Real-time Data"],
        status: "Active"
      },
      {
        title: "Greenhouse Gas Emission Predictor",
        desc: "ML model using Random Forest to predict supply chain emission factors based on data quality indicators. Achieved 90%+ prediction accuracy improving reliability in environmental impact estimation.",
        longDesc: "A sustainability-focused machine learning application that helps organisations predict their Scope 1, 2, and 3 greenhouse gas emissions from supply chain data. Trained on EPA emission datasets with advanced feature engineering for high accuracy.",
        tags: ["Python", "Random Forest", "Scikit-learn", "Pandas", "Sustainability"],
        link: "https://github.com/shamsampath06/Greenhouse-Gas-Emission-Prediction-",
        category: "Data Science",
        features: ["90%+ Accuracy", "Supply Chain Analysis", "Emission Factor Prediction", "Feature Engineering", "Jupyter Dashboard"],
        status: "Complete"
      },
      {
        title: "Water Quality Prediction",
        desc: "Machine learning system predicting water potability from physicochemical parameters. Helps authorities identify unsafe water sources and prioritise treatment efforts.",
        longDesc: "A critical environmental AI application that analyses water quality parameters (pH, hardness, chloramines, turbidity, etc.) to predict whether water is safe for human consumption. Trained on WHO standard datasets with multiple ML algorithms compared.",
        tags: ["Python", "Machine Learning", "Jupyter Notebook", "Scikit-learn", "Environmental AI"],
        link: "https://github.com/shamsampath06/WaterQualityPredition-final",
        category: "Data Science",
        features: ["Multi-parameter Analysis", "WHO Standards", "Multiple ML Algorithms", "Interactive Visualization", "Report Generation"],
        status: "Complete"
      },
      {
        title: "Employee Salary Prediction",
        desc: "Predictive analytics model estimating employee compensation based on experience, skills, location, and role. Helps HR teams benchmark salaries and reduce pay inequity.",
        longDesc: "A regression-based ML system that processes employee profiles (education, years of experience, industry, location, job title) to predict fair market salaries. Includes explainability features to understand key salary drivers.",
        tags: ["Python", "Regression", "Scikit-learn", "EDA", "Pandas"],
        link: "https://github.com/shamsampath06/Employee-Salary-Prediction",
        category: "Data Science",
        features: ["Multi-feature Regression", "Salary Benchmarking", "Bias Detection", "SHAP Explainability", "Interactive EDA"],
        status: "Complete"
      },
      {
        title: "Deforestation & Fire Classification",
        desc: "Satellite image classification model detecting deforestation and wildfire events using deep learning. Enables early detection for rapid environmental response.",
        longDesc: "A geospatial AI system that classifies satellite imagery to detect active deforestation zones and wildfire-affected areas. Uses transfer learning on pre-trained CNNs fine-tuned with environmental satellite datasets.",
        tags: ["Python", "CNN", "Jupyter Notebook", "Transfer Learning", "Computer Vision"],
        link: "https://github.com/shamsampath06/-Deforestation-Fire-Classification",
        category: "Computer Vision",
        features: ["Satellite Image Analysis", "Transfer Learning", "Multi-class Classification", "Early Detection", "GeoSpatial AI"],
        status: "Complete"
      },
      {
        title: "Image Segmentation Techniques",
        desc: "Comprehensive implementation and comparison of image segmentation algorithms including K-means, Watershed, GrabCut, and deep semantic segmentation.",
        longDesc: "An educational and practical comparison of major image segmentation techniques. Each method is implemented from scratch and benchmarked on standard datasets, with an interactive Streamlit app to visualise results side-by-side.",
        tags: ["Python", "OpenCV", "Scikit-learn", "Computer Vision", "Streamlit"],
        link: "https://github.com/shamsampath06/Image-segmentation-technique",
        category: "Computer Vision",
        features: ["K-means Clustering", "Watershed Algorithm", "GrabCut Method", "Semantic Segmentation", "Benchmark Comparison"],
        status: "Complete"
      },
      {
        title: "AI Real-Time Object Detection",
        desc: "Real-time object detection app using YOLOv3-Tiny and OpenCV with an interactive Streamlit interface. Detects and classifies 80+ object classes from webcam/video with 92% accuracy.",
        longDesc: "A production-ready real-time object detection system powered by YOLOv3-Tiny. The Streamlit interface allows users to upload videos, use their webcam, or process images — with adjustable confidence thresholds and class filters.",
        tags: ["Python", "YOLOv3-Tiny", "OpenCV", "Streamlit", "Computer Vision"],
        link: "https://github.com/shamsampath06",
        category: "Computer Vision",
        features: ["92% Accuracy", "80+ Object Classes", "Webcam Support", "Real-time Processing", "Streamlit UI"],
        status: "Complete"
      },
      {
        title: "Bank Customer Churn Dashboard",
        desc: "Interactive Power BI dashboard analysing customer churn patterns across demographics, credit scores, and product usage. Improved decision-making efficiency by 25%.",
        longDesc: "A business intelligence solution that helps banks proactively identify at-risk customers. The Power BI dashboard provides drill-down analysis across age, geography, credit score, tenure, and product usage — all linked to churn probability scores.",
        tags: ["Power BI", "EDA", "Data Visualization", "Business Intelligence", "SQL"],
        link: "https://github.com/shamsampath06/CHURN_ANALYSIS",
        category: "Data Analytics",
        features: ["25% Efficiency Gain", "Drill-down Analytics", "Churn Segmentation", "Predictive Scoring", "Executive Dashboard"],
        status: "Complete"
      },
      {
        title: "Portfolio Website",
        desc: "This very portfolio — a modern, animated React website with neural background, terminal emulator, scroll animations, and responsive design. Built with Vite + Tailwind CSS.",
        longDesc: "A showcase of both design and engineering skills. Features include an animated neural network background, typewriter text effect, scroll reveal animations, interactive terminal, project modals, and full mobile responsiveness.",
        tags: ["React", "JavaScript", "Tailwind CSS", "Vite", "Framer-style Animations"],
        link: "https://github.com/shamsampath06/Portfolio",
        category: "Web Dev",
        features: ["Neural Animated Background", "Terminal Emulator", "Scroll Animations", "Project Modals", "Mobile Responsive"],
        status: "Active"
      }
    ],
    social: {
      github: "https://github.com/shamsampath06",
      linkedin: "https://www.linkedin.com/in/sham-sampath/",
      email: "shamsampth06@gmail.com"
    }
  };

  const projectCategories = ['All', ...new Set(profile.projects.map(p => p.category))];
  const filteredProjects = activeFilter === 'All'
    ? profile.projects
    : profile.projects.filter(p => p.category === activeFilter);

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

  useEffect(() => {
    const sections = ['home', 'about', 'projects', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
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
    if (type === "eye") return <Eye size={18} />;
    if (type === "code") return <Code size={18} />;
    if (type === "zap") return <Zap size={18} />;
    return <Code size={18} />;
  };

  const categoryColors = {
    'NLP/AI': 'from-violet-500/20 to-purple-500/20 border-violet-500/30 text-violet-400',
    'Computer Vision': 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-400',
    'Healthcare AI': 'from-rose-500/20 to-pink-500/20 border-rose-500/30 text-rose-400',
    'Data Science': 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400',
    'Data Analytics': 'from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400',
    'Web Dev': 'from-indigo-500/20 to-blue-500/20 border-indigo-500/30 text-indigo-400',
  };

  const getCategoryColor = (cat) => categoryColors[cat] || 'from-neutral-500/20 to-neutral-600/20 border-neutral-500/30 text-neutral-400';

  return (
    <div className="min-h-screen text-neutral-300 font-sans selection:bg-white/10 selection:text-white">
      <div className="luxury-sweep" aria-hidden="true" />
      <div className="luxury-vignette" aria-hidden="true" />
      <NeuralBackground />

      <div>
        {/* ─── Navigation ─────────────────────────────────────── */}
        <nav className="fixed top-0 w-full z-50 bg-neutral-950/80 backdrop-blur-md border-b border-white/10 shadow-lg shadow-emerald-900/10 transition-all duration-300">
          <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
            <div
              className="group cursor-pointer"
              onClick={() => scrollTo('home')}
            >
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 tracking-tight group-hover:from-emerald-300 group-hover:to-cyan-300 transition-all duration-300">
                Portfolio
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {['About', 'Projects', 'Skills', 'Contact'].map((item) => {
                const isActive = activeSection === item.toLowerCase();
                return (
                  <button
                    key={item}
                    onClick={() => scrollTo(item.toLowerCase())}
                    className={`relative text-sm font-medium transition-all duration-300 group py-1 ${isActive ? 'text-white' : 'text-neutral-500 hover:text-white'}`}
                  >
                    {item}
                    <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-400 to-cyan-400 transform transition-transform duration-300 origin-left ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                    {isActive && <span className="absolute -inset-2 bg-emerald-500/10 blur-md rounded-full -z-10"></span>}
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
                <span className="relative z-10">Hire Me</span>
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
                      className={`text-left text-lg font-medium transition-colors flex items-center justify-between group ${isActive ? 'text-white' : 'text-neutral-400 hover:text-white'}`}
                    >
                      {item}
                      {isActive && <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>}
                    </button>
                  );
                })}
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="text-left text-lg font-medium text-neutral-400 hover:text-white transition-colors flex items-center gap-2">
                  Resume <FileText size={18} />
                </a>
              </div>
            </div>
          )}
        </nav>

        {/* ─── Hero Section ────────────────────────────────────── */}
        <section id="home" className="pt-40 pb-20 px-6 relative z-10">
          <RevealOnScroll>
            <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-6 tracking-wider uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                {profile.availability}
              </div>

              {/* Avatar + Name */}
              <div className="relative mb-8">
                <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-emerald-500/30 shadow-[0_0_40px_rgba(52,211,153,0.2)] mx-auto mb-6">
                  {!photoError ? (
                    <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" onError={() => setPhotoError(true)} />
                  ) : (
                    <div className="w-full h-full bg-neutral-800 flex items-center justify-center text-3xl font-bold text-emerald-400">{profile.initials}</div>
                  )}
                </div>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs text-neutral-400">
                  <MapPin size={10} className="text-emerald-400" /> {profile.location}
                </div>
              </div>

              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight leading-tight">
                Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">{profile.name}</span>
              </h1>
              <div className="h-10 mb-4">
                <p className="text-xl md:text-2xl text-neutral-400 font-medium">
                  I am a <span className="text-emerald-400 font-semibold">{text}</span>
                  <span className="animate-pulse text-emerald-400">|</span>
                </p>
              </div>
              <p className="max-w-2xl text-lg text-neutral-500 mb-10 leading-relaxed">{profile.bio}</p>

              {/* Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 w-full max-w-2xl">
                {profile.stats.map((stat, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-white/[0.03] border border-neutral-800 hover:border-emerald-500/30 transition-colors">
                    <div className="text-2xl font-extrabold text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-neutral-500">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => scrollTo('projects')}
                  className="px-8 py-4 rounded-xl bg-emerald-500 text-white font-bold hover:bg-emerald-400 transition-all flex items-center gap-2 shadow-[0_0_30px_rgba(52,211,153,0.3)] hover:shadow-[0_0_40px_rgba(52,211,153,0.5)]"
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
                  <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 text-neutral-500 hover:text-white hover:bg-white/10 transition-all border border-neutral-800 hover:border-neutral-600">
                    <Github size={20} />
                  </a>
                  <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 text-neutral-500 hover:text-white hover:bg-white/10 transition-all border border-neutral-800 hover:border-neutral-600">
                    <Linkedin size={20} />
                  </a>
                  <a href={`mailto:${profile.social.email}`} className="p-3 rounded-xl bg-white/5 text-neutral-500 hover:text-white hover:bg-white/10 transition-all border border-neutral-800 hover:border-neutral-600">
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* ─── About Section ───────────────────────────────────── */}
        <section id="about" className="py-24 px-6 bg-white/[0.02] relative z-10">
          <RevealOnScroll threshold={0.2}>
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                  <User className="text-emerald-400" /> About Me
                </h2>
                <p className="text-neutral-500 max-w-xl mx-auto">Driven by curiosity, guided by data.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-16 items-start">
                {/* Photo + Quick Info */}
                <div className="space-y-6">
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-2xl blur opacity-40 group-hover:opacity-70 transition duration-1000"></div>
                    <div className="relative aspect-square rounded-2xl bg-neutral-900 overflow-hidden border border-neutral-800">
                      {!photoError ? (
                        <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" onError={() => setPhotoError(true)} />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-neutral-700">
                          <User size={120} strokeWidth={1} />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quick Info Cards */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-neutral-800 flex items-center gap-3">
                      <MapPin size={16} className="text-emerald-400 shrink-0" />
                      <div>
                        <div className="text-xs text-neutral-500">Location</div>
                        <div className="text-sm text-white font-medium">{profile.location}</div>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-neutral-800 flex items-center gap-3">
                      <Zap size={16} className="text-emerald-400 shrink-0" />
                      <div>
                        <div className="text-xs text-neutral-500">Status</div>
                        <div className="text-sm text-emerald-400 font-medium">Available</div>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-neutral-800 flex items-center gap-3">
                      <Github size={16} className="text-emerald-400 shrink-0" />
                      <div>
                        <div className="text-xs text-neutral-500">GitHub</div>
                        <div className="text-sm text-white font-medium">shamsampath06</div>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-neutral-800 flex items-center gap-3">
                      <Briefcase size={16} className="text-emerald-400 shrink-0" />
                      <div>
                        <div className="text-xs text-neutral-500">Projects</div>
                        <div className="text-sm text-white font-medium">12+ Built</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bio + Education + Experience + Certifications */}
                <div className="space-y-8">
                  <div>
                    <p className="text-neutral-400 leading-relaxed text-lg mb-4">{profile.bio}</p>
                    <p className="text-neutral-500 leading-relaxed">{profile.longBio}</p>
                  </div>

                  {/* Education */}
                  <div>
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                      <Award size={18} className="text-emerald-400" /> Education
                    </h3>
                    {profile.education.map((edu, i) => (
                      <div key={i} className="p-4 rounded-xl bg-white/[0.03] border border-neutral-800 border-l-2 border-l-emerald-500/50">
                        <div className="font-semibold text-white text-sm">{edu.degree}</div>
                        <div className="flex items-center gap-2 text-xs text-neutral-500 mt-1">
                          <Calendar size={12} /> {edu.year}
                        </div>
                        <div className="text-xs text-neutral-500 mt-2">{edu.desc}</div>
                      </div>
                    ))}
                  </div>

                  {/* Experience */}
                  <div>
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                      <Briefcase size={18} className="text-emerald-400" /> Experience
                    </h3>
                    {profile.experience.map((exp, i) => (
                      <div key={i} className="p-4 rounded-xl bg-white/[0.03] border border-neutral-800 border-l-2 border-l-cyan-500/50">
                        <div className="font-semibold text-white text-sm">{exp.role}</div>
                        <div className="text-xs text-emerald-400 mb-1">{exp.company}</div>
                        <div className="flex items-center gap-2 text-xs text-neutral-500 mb-2">
                          <Calendar size={12} /> {exp.period}
                        </div>
                        <div className="text-xs text-neutral-500">{exp.desc}</div>
                      </div>
                    ))}
                  </div>

                  {/* Certifications */}
                  <div>
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                      <Shield size={18} className="text-emerald-400" /> Key Expertise
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.certifications.map((cert, i) => (
                        <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </section>

        {/* ─── Projects Section ─────────────────────────────────── */}
        <section id="projects" className="py-24 px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll threshold={0.1}>
              <div className="mb-12 text-center">
                <h2 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                  <Briefcase className="text-emerald-400" /> All Projects
                </h2>
                <p className="text-neutral-500 max-w-lg mx-auto mb-8">
                  12 real-world AI & Data Science projects spanning Healthcare, Computer Vision, Sustainability, and more.
                </p>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-2">
                  {projectCategories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveFilter(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 border ${activeFilter === cat
                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-[0_0_15px_rgba(52,211,153,0.4)]'
                        : 'bg-white/[0.03] border-neutral-800 text-neutral-500 hover:border-neutral-600 hover:text-white'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </RevealOnScroll>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, idx) => (
                <RevealOnScroll key={project.title} delay={idx * 60} threshold={0.1}>
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="group relative rounded-2xl bg-white/[0.02] border border-neutral-800 p-6 hover:border-neutral-600 transition-all duration-300 flex flex-col h-full hover:bg-white/[0.04] cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40"
                  >
                    {/* Category badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-gradient-to-r ${getCategoryColor(project.category)} border`}>
                        {project.category}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${project.status === 'Active' ? 'text-emerald-400 bg-emerald-500/10' : 'text-neutral-500 bg-neutral-800'}`}>
                        {project.status}
                      </span>
                    </div>

                    <div className="mb-3 p-2.5 rounded-xl bg-white/[0.04] w-fit text-neutral-400 group-hover:scale-110 transition-transform group-hover:text-emerald-400">
                      <Layers size={22} />
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">{project.title}</h3>
                    <p className="text-neutral-500 text-sm mb-4 flex-grow leading-relaxed line-clamp-3">{project.desc}</p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-white/[0.04] text-neutral-500 border border-neutral-800">
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold text-neutral-600">+{project.tags.length - 3}</span>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm font-semibold text-neutral-400 hover:text-white transition-colors group-hover:gap-3">
                        View Details <ExternalLink size={14} />
                      </div>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        className="p-2 rounded-lg bg-white/[0.04] text-neutral-500 hover:text-white hover:bg-white/[0.08] transition-all border border-neutral-800"
                      >
                        <Github size={14} />
                      </a>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>

            {/* GitHub CTA */}
            <RevealOnScroll>
              <div className="mt-12 text-center">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white/[0.04] border border-neutral-700 text-white font-semibold hover:bg-white/[0.08] hover:border-neutral-500 transition-all"
                >
                  <Github size={20} />
                  View All Repositories on GitHub
                  <ExternalLink size={16} className="text-neutral-500" />
                </a>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ─── Skills Section ──────────────────────────────────── */}
        <section id="skills" className="py-24 px-6 bg-white/[0.02] relative z-10">
          <div className="max-w-6xl mx-auto">
            <RevealOnScroll>
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                  <Terminal className="text-emerald-400" /> Tech Stack & Skills
                </h2>
                <p className="text-neutral-500 max-w-lg mx-auto">Tools and technologies I use to build intelligent, scalable AI systems.</p>
              </div>
            </RevealOnScroll>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {profile.skills.map((skillGroup, idx) => (
                <RevealOnScroll key={idx} delay={idx * 80}>
                  <div className="bg-[#0f0f0f] p-6 rounded-2xl border border-neutral-800 hover:border-neutral-600 transition-colors group">
                    <h3 className="text-neutral-300 font-bold mb-5 flex items-center gap-2 text-sm uppercase tracking-wider group-hover:text-white transition-colors">
                      <span className="text-emerald-400"><SkillIcon type={skillGroup.icon} /></span>
                      {skillGroup.category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map(skill => (
                        <div key={skill} className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-neutral-800 text-xs text-neutral-400 hover:border-emerald-500/30 hover:text-emerald-400 hover:bg-emerald-500/5 transition-all cursor-default">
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

        {/* ─── Contact Section ─────────────────────────────────── */}
        <section id="contact" className="py-24 px-6 relative z-10">
          <div className="max-w-3xl mx-auto">
            <RevealOnScroll>
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-white mb-4">Let's work together.</h2>
                <p className="text-neutral-500 mb-6">I'm open to internships, collaborations, research projects, and full-time opportunities.</p>
                <div className="flex justify-center flex-wrap gap-4">
                  <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 transition-all text-sm font-medium">
                    <Github size={16} /> GitHub
                  </a>
                  <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 transition-all text-sm font-medium">
                    <Linkedin size={16} /> LinkedIn
                  </a>
                  <a href={`mailto:${profile.social.email}`} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 transition-all text-sm font-medium">
                    <Mail size={16} /> Email
                  </a>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll>
              <form onSubmit={handleContact} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 ml-1">Name</label>
                    <input required type="text" placeholder="Your Name" className="w-full bg-white/[0.03] border border-neutral-800 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500/50 transition-all text-white placeholder:text-neutral-700" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 ml-1">Email</label>
                    <input required type="email" placeholder="your@email.com" className="w-full bg-white/[0.03] border border-neutral-800 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500/50 transition-all text-white placeholder:text-neutral-700" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 ml-1">Subject</label>
                  <input type="text" placeholder="Internship / Collaboration / Project" className="w-full bg-white/[0.03] border border-neutral-800 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500/50 transition-all text-white placeholder:text-neutral-700" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 ml-1">Message</label>
                  <textarea required rows="5" placeholder="Tell me about your project or opportunity..." className="w-full bg-white/[0.03] border border-neutral-800 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500/50 transition-all text-white resize-none placeholder:text-neutral-700"></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-emerald-500 text-white font-bold transition-all flex items-center justify-center gap-2 hover:bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.2)] hover:shadow-[0_0_30px_rgba(52,211,153,0.4)]"
                >
                  Send Message <Send size={18} />
                </button>
                {formStatus && (
                  <p className="text-center text-emerald-400 font-medium animate-pulse">{formStatus}</p>
                )}
              </form>
            </RevealOnScroll>
          </div>
        </section>

        {/* ─── Terminal Section ─────────────────────────────────── */}
        <section className="py-20 px-6 bg-black/50 overflow-hidden relative z-10">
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

        {/* ─── Footer ──────────────────────────────────────────── */}
        <footer className="py-12 border-t border-neutral-800/50 px-6 relative z-10">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="text-neutral-600 text-sm">
                © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.
              </div>
            </div>
            <div className="flex items-center gap-6">
              <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="text-neutral-600 hover:text-white transition-colors text-sm flex items-center gap-1.5">
                <Github size={14} /> GitHub
              </a>
              <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-neutral-600 hover:text-white transition-colors text-sm flex items-center gap-1.5">
                <Linkedin size={14} /> LinkedIn
              </a>
              <a href={`mailto:${profile.social.email}`} className="text-neutral-600 hover:text-white transition-colors text-sm flex items-center gap-1.5">
                <Mail size={14} /> Email
              </a>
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
