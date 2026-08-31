import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Copy,
  Database,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Menu,
  Network,
  Server,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { toast } from 'sonner';

const projects = [
  {
    year: '2026',
    eyebrow: 'AUTONOMOUS AGENT · LOCAL LLM · LORA',
    title: 'VICE-MIND',
    description:
      'Autonomous Tommy Vercetti agent built around a trained local Qwen model, LoRA fine-tuning, and a perceive → decide → act loop.',
    metric: 'Phase 1 · 5,000-situation fine-tune',
    tags: ['Qwen2.5-0.5B', 'LoRA', 'PyTorch', 'LangGraph', 'Python'],
    image:
      'https://images.unsplash.com/photo-1760548425425-e42e77fa38f1?auto=format&fit=crop&w=1200&q=80',
    details:
      'VICE-MIND trains and integrates a local language model into an autonomous perceive → decide → act loop. Phase 1 uses a programmatically generated dataset of 5,000 simulated Vice City situations, LoRA for parameter-efficient fine-tuning, and local inference on a GTX 1650. The longer-term system is designed to connect this decision model to real Vice City game state and actions.',
    url: 'https://github.com/SRIRAMCHINMAY/VICE-MIND',
  },
  {
    year: '2025',
    eyebrow: 'VOICE-FIRST AGENTIC COMMERCE',
    title: 'Real-Time E-Commerce Voice Assistant',
    description:
      'AI-powered conversational commerce assistant with semantic product search, RAG, order tracking, and real-time voice interaction.',
    metric: 'Real-time voice + MCP orchestration',
    tags: ['LiveKit', 'MCP', 'Qdrant', 'OpenAI', 'FastAPI', 'Docker'],
    image:
      'https://images.unsplash.com/photo-1758073519996-6d3c63b4922c?auto=format&fit=crop&w=1200&q=80',
    details:
      'Built an agentic LLM system using MCP-based tool orchestration and Qdrant vector retrieval for semantic product search and order tracking, with FastAPI services, Docker, and LiveKit WebRTC for real-time voice interaction.',
    url: 'https://github.com/SRIRAMCHINMAY/Ecommerce-VoiceBot',
  },
  {
    year: '2025',
    eyebrow: 'EMBEDDED AI · WIRELESS SECURITY',
    title: 'WatchOut',
    description:
      'Wireless intrusion detection system combining ESP32 packet capture, MQTT ingestion, feature engineering, and multi-class ML classification.',
    metric: '4-class intrusion classification',
    tags: ['ESP32', 'AWID', 'MQTT', 'Random Forest', 'Neural Network'],
    image:
      'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1200',
    details:
      'WatchOut implements wireless intrusion detection using packet ingestion from an ESP32 device, MQTT transport, preprocessing and feature engineering on the AWID dataset, with Random Forest and neural-network classifiers.',
    url: 'https://github.com/SRIRAMCHINMAY/WatchOut',
  },
  {
    year: '2025',
    eyebrow: '95.1% AUC · FACEFORENSICS++',
    title: 'Deepfake Detection System',
    description:
      'Deep learning pipeline for media forensics with optimized real-time inference, achieving 92.4% AUC on DFDC and 95.1% AUC on FaceForensics++.',
    metric: '95.1% AUC · FaceForensics++',
    tags: ['EfficientNet-B4', 'TensorFlow', 'OpenCV', 'Computer Vision'],
    image:
      'https://images.unsplash.com/photo-1549605659-32d82da3a059?auto=format&fit=crop&w=1200&q=80',
    details:
      'Developed and deployed a deep learning pipeline for deepfake detection using EfficientNet-B4 and OpenCV, with benchmarked performance across DFDC and FaceForensics++ and optimized real-time inference.',
  },
  {
    year: '2023',
    eyebrow: 'MULTI-OUTPUT MACHINE LEARNING',
    title: 'Groundwater Quality Prediction',
    description:
      'Multi-output ML system predicting 15 groundwater quality parameters from large-scale geospatial and government datasets.',
    metric: '15 predicted quality parameters',
    tags: ['TensorFlow', 'Pandas', 'Scikit-learn', 'Geospatial Data'],
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    details:
      'Built a multi-output machine learning system over large geospatial and government datasets to predict 15 groundwater quality parameters.',
  },
];

const terminalFiles = {
  'bio.json': `{
  "name": "Sriram Chinmay",
  "role": "AI/ML Engineer",
  "focus": ["agentic AI", "RAG", "LLM systems"],
  "currently": "shipping production-ready AI"
}`,
  'philosophy.md': `# How I build

> A model in a notebook is a demo.
> A model behind an API is a product.

- Prototype fast, measure everything
- Latency is a feature, not a metric
- Retrieval > bigger context windows
- Ship, observe, fine-tune, repeat`,
  'stack.py': `stack = {
    "llm_agents": ["LangChain", "LangGraph", "CrewAI"],
    "ml": ["PyTorch", "TensorFlow", "scikit-learn"],
    "backend": ["FastAPI", "REST", "Webhooks", "Docker"],
    "data": ["MongoDB", "SQL", "Qdrant"],
    "languages": ["Python", "Java", "C/C++"],
}

assert stack.is_production_ready()  # True`,
};

const marqueeItems = [
  'AGENTIC AI',
  'RAG PIPELINES',
  'LLM FINE-TUNING',
  'LANGGRAPH',
  'PYTORCH',
  'VECTOR SEARCH',
  'FASTAPI',
  'CREWAI',
  'COMPUTER VISION',
  'MCP',
];

function App() {
  const [file, setFile] = useState('bio.json');
  const [project, setProject] = useState(null);
  const [menu, setMenu] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [formState, setFormState] = useState('idle');
  const email = 'sriramchinmay@gmail.com';
  const nav = [
    ['ABOUT', 'about'],
    ['SKILLS', 'skills'],
    ['PROJECTS', 'projects'],
    ['EXPERIENCE', 'experience'],
    ['CONTACT', 'contact'],
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenu(false);
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    toast.success('Email copied');
  };

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setFormState('sending');
    const form = e.currentTarget;
    const apiBase = import.meta.env.VITE_API_URL;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      if (!apiBase) {
        await new Promise((resolve) => setTimeout(resolve, 600));
        toast.success('Demo sent — add VITE_API_URL to enable delivery.');
      } else {
        const response = await fetch(`${apiBase}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error('Contact request failed');
        form.reset();
        toast.success('Message sent.');
      }
      setFormState('sent');
    } catch (error) {
      console.error(error);
      toast.error('Could not send the message right now.');
      setFormState('error');
    } finally {
      window.setTimeout(() => setFormState('idle'), 2200);
    }
  };

  return (
    <div className="site">
      <motion.div className="scroll-progress" style={{ scaleX: scrollProgress }} aria-hidden="true" />
      <div className="scanline" aria-hidden="true" />

      <header className="nav-wrap">
        <nav className="nav">
          <button className="brand" onClick={() => scrollTo('home')} aria-label="Back to top">
            SC<span>.dev</span>
          </button>
          <div className="desktop-nav">
            {nav.map(([label, id]) => (
              <motion.button key={id} onClick={() => scrollTo(id)} whileHover={{ y: -2, color: '#f8fafc' }}>
                {label}
              </motion.button>
            ))}
          </div>
          <div className="nav-right">
            <span className="available"><i /> AVAILABLE FOR AI/ML ROLES</span>
            <a className="github-pill" href="https://github.com/sriramchinmay" target="_blank" rel="noreferrer">
              <Github size={14} /> GitHub
            </a>
            <button className="menu-btn" onClick={() => setMenu((v) => !v)}>
              {menu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {menu && (
            <motion.div className="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
              {nav.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="grid-bg" />
          <div className="constellation" aria-hidden="true">
            {Array.from({ length: 22 }).map((_, i) => <i key={i} style={{ '--i': i }} />)}
          </div>
          <div className="container hero-inner">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} className="mono-label">
              // AGENTIC AI · RAG · LLM SYSTEMS
            </motion.div>
            <motion.h1 initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: .075 } } }}>
              {[
                ['SRIRAM', ''],
                ['CHINMAY', 'cyan'],
                ['AI SYSTEMS', 'dim'],
                ['ENGINEER', 'dim'],
              ].map(([text, cls]) => (
                <motion.span key={text} className={cls} variants={{ hidden: { opacity: 0, y: 34, filter: 'blur(8px)' }, show: { opacity: 1, y: 0, filter: 'blur(0)' } }} transition={{ duration: .72, ease: [.22, 1, .36, 1] }}>
                  {text}
                </motion.span>
              ))}
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4, duration: .65 }} className="lead">
              AI/ML engineer building LLM-powered applications, RAG pipelines and end-to-end machine learning systems with Python, PyTorch and modern AI frameworks.
            </motion.p>
            <motion.div className="hero-actions" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { delayChildren: .5, staggerChildren: .08 } } }}>
              <motion.button className="primary" onClick={() => scrollTo('projects')} variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} whileHover={{ y: -3, scale: 1.01 }}>
                View Projects <ArrowUpRight size={15} />
              </motion.button>
              <motion.button className="secondary" onClick={() => scrollTo('contact')} variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} whileHover={{ y: -3 }}>
                Get in touch
              </motion.button>
            </motion.div>
          </div>

        </section>

        <div className="skill-marquee" aria-label="skills ticker">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={`${item}-${i}`}>{item}<b>◆</b></span>
            ))}
          </div>
        </div>

        <section id="about" className="section">
          <div className="container">
            <div className="kicker">01 // ABOUT</div>
            <motion.div className="title-row" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}>
              <h2>Engineer behind the models</h2><span>RESEARCH → SYSTEMS</span>
            </motion.div>
            <div className="about-grid">
              <motion.div className="about-copy" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: .55 }}>
                <p className="big">AI engineering where research becomes a system.</p>
                <p>I'm an AI/ML engineer with hands-on experience in agentic AI, retrieval-augmented generation and end-to-end machine learning systems.</p>
                <p>At Samsung PRISM I designed and validated a real-time Sobel edge-detection accelerator on a ZCU104 FPGA — hitting 720p at 30+ FPS with 40% lower latency through Python-driven PYNQ automation.</p>
                <p>I care about the full path from experiment to production: clean APIs, observable pipelines and models that hold up under real traffic.</p>
                <div className="stats"><div><strong>4+</strong><span>PRODUCTION-GRADE AI BUILDS</span></div><div><strong>1</strong><span>SAMSUNG PRISM RESEARCH INTERNSHIP</span></div></div>
              </motion.div>

              <motion.div className="terminal" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: .55 }}>
                <div className="terminal-bar"><span className="window-dots"><i /><i /><i /></span><b><Terminal size={13} /> sriram@portfolio:~</b><span /></div>
                <div className="tabs">{Object.keys(terminalFiles).map((f) => <button className={file === f ? 'active' : ''} key={f} onClick={() => setFile(f)}>{f}</button>)}</div>
                <AnimatePresence mode="wait"><motion.pre key={file} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -7 }} transition={{ duration: .22 }}>{terminalFiles[file]}</motion.pre></AnimatePresence>
                <div className="terminal-foot"><i /> system.ready</div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-grid">
          <div className="container">
            <div className="kicker">02 // ARSENAL</div>
            <motion.div className="title-row" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}>
              <h2>The technical arsenal</h2><span>TOOLS · FRAMEWORKS · SYSTEMS</span>
            </motion.div>
            <div className="skills">
              <Skill icon={<Sparkles size={20} />} title="AI & ML Core" items={['Machine Learning', 'Deep Learning (CNN, DNN)', 'Generative AI', 'LLM Fine-tuning', 'PyTorch', 'TensorFlow', 'Scikit-learn']} />
              <Skill icon={<Network size={20} />} title="LLMs & Agents" items={['LangChain', 'LangGraph', 'CrewAI', 'OpenAI API', 'RAG', 'Prompt Engineering', 'Vector Embeddings']} />
              <Skill icon={<Server size={20} />} title="Backend & Systems" items={['Python', 'FastAPI', 'REST APIs', 'Webhooks', 'Docker', 'Java', 'C/C++']} />
              <Skill icon={<Database size={20} />} title="Data & Vector Stores" items={['MongoDB', 'SQL', 'Qdrant', 'Pandas', 'NumPy']} />
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container">
            <div className="kicker">03 // SELECTED WORK</div>
            <motion.div className="title-row" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}>
              <h2>Things I've built & shipped</h2><span>05 PROJECTS</span>
            </motion.div>
            <div className="projects">
              {projects.map((p, i) => (
                <motion.article key={p.title} className="project" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ delay: i * .05, duration: .55 }} whileHover={{ y: -7 }}>
                  <div className="media"><img src={p.image} alt="" /><span>{p.year}</span><button onClick={() => setProject(p)} aria-label={`Open ${p.title}`}><ArrowUpRight size={15} /></button></div>
                  <div className="project-body"><div className="mono-label">{p.eyebrow}</div><h3>{p.title}</h3><p>{p.description}</p><div className="metric">{p.metric}</div><div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div><div className="project-actions"><button className="text-link" onClick={() => setProject(p)}>View case study <ArrowUpRight size={14} /></button>{p.url && <a className="repo-link" href={p.url} target="_blank" rel="noreferrer"><Github size={13} /> GitHub <ExternalLink size={12} /></a>}</div></div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container">
            <div className="kicker">04 // EXPERIENCE</div>
            <motion.div className="experience" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-70px' }}>
              <div className="date">APR 2025 — SEP 2025</div>
              <div><div className="mono-label">SAMSUNG PRISM · RESEARCH INTERN</div><h2>FPGA Validation & Computer Vision Systems</h2><p>Designed and validated a real-time Sobel edge detection accelerator on ZCU104 FPGA using AXI/DMA and OpenCV, achieving 720p@30+ FPS with 40% lower latency via Python-driven PYNQ automation.</p><div className="pills"><span>ZCU104</span><span>FPGA</span><span>OpenCV</span><span>PYNQ</span><span>AXI/DMA</span></div></div>
              <a className="resume" href="/SriramChinmay_Resume.pdf" target="_blank" rel="noreferrer">Resume <ExternalLink size={14} /></a>
            </motion.div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="container">
            <div className="kicker">05 // CONTACT</div>
            <div className="contact-grid">
              <div className="contact-copy"><h2>Build something<br /><span>interesting.</span></h2><p>Open to AI/ML engineering roles, research collaborations and interesting problems.</p><div className="contacts"><button onClick={copyEmail}><Mail size={16} /><span>{email}</span><Copy size={14} /></button><a href="https://github.com/sriramchinmay" target="_blank" rel="noreferrer"><Github size={16} /><span>github.com/sriramchinmay</span><ExternalLink size={14} /></a><a href="https://www.linkedin.com/in/sriramchinmay" target="_blank" rel="noreferrer"><Linkedin size={16} /><span>linkedin.com/in/sriramchinmay</span><ExternalLink size={14} /></a></div></div>
              <motion.form onSubmit={submit} initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-70px' }}>
                <div className="form-row"><input name="name" required placeholder="Your name" /><input name="email" required type="email" placeholder="you@company.com" /></div><input name="subject" placeholder="Subject (optional)" /><textarea name="message" required rows="7" placeholder="Tell me about the role, project or idea..." />
                <div className="form-bottom"><span className="terminal-readout"><i /> {formState === 'sending' ? 'message.sending()' : formState === 'sent' ? 'message.sent()' : 'awaiting_input()'}</span><motion.button className="primary" type="submit" whileHover={{ y: -2 }} whileTap={{ scale: .98 }} disabled={formState === 'sending'}><Mail size={15} /> {formState === 'sending' ? 'Sending…' : formState === 'sent' ? 'Sent' : 'Send message'}</motion.button></div>
              </motion.form>
            </div>
          </div>
        </section>
      </main>

      <footer><div className="container"><span>© 2026 Sriram Chinmay · AI/ML Engineer</span><small className="vibecoded">vibecoded</small><div><a href="https://github.com/sriramchinmay" target="_blank" rel="noreferrer"><Github size={15} /></a><a href="https://www.linkedin.com/in/sriramchinmay" target="_blank" rel="noreferrer"><Linkedin size={15} /></a><button onClick={copyEmail}><Mail size={15} /></button></div></div></footer>

      <AnimatePresence>
        {project && (
          <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setProject(null)}>
            <motion.div className="modal-card" initial={{ y: 22, opacity: 0, scale: .985 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 16, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
              <button className="close" onClick={() => setProject(null)} aria-label="Close project dialog"><X size={18} /></button>
              <div className="mono-label">{project.eyebrow}</div><h2>{project.title}</h2><p>{project.details}</p><div className="modal-tags">{project.tags.map((t) => <span key={t}>{t}</span>)}</div>{project.url && <a className="modal-repo" href={project.url} target="_blank" rel="noreferrer"><Github size={14} /> Open repository <ExternalLink size={13} /></a>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Skill({ icon, title, items }) {
  return (
    <motion.div className="skill" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-70px' }} whileHover={{ y: -5 }}>
      <div className="skill-heading"><span className="skill-icon">{icon}</span><h3>{title}</h3></div>
      <div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>
    </motion.div>
  );
}

export default App;
