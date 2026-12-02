import { motion, useScroll, useTransform, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Brain, Database, GraduationCap, Globe, Cpu, ChevronLeft, ChevronRight, Clapperboard, Search, Code2 } from "lucide-react";
import {
  SiPython,
  SiTensorflow,
  SiPytorch,
  SiOpenai,
  SiHuggingface,
  SiFastapi,
  SiStreamlit,
  SiDocker,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiOpencv,
  SiSpacy,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
  SiSupabase,
  SiPostgresql,
  SiAmazons3,
  SiClaude,
  SiGooglechrome,
  SiGooglecloud,
  SiHono,
  SiRailway,
  SiStripe,
  SiSui,
} from "react-icons/si";

/* ── Image Gallery (for projects with screenshots) ── */
const ImageGallery = ({ images, title }: { images: string[]; title: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const next = (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); setCurrentIndex((i) => (i + 1) % images.length); };
  const prev = (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); setCurrentIndex((i) => (i - 1 + images.length) % images.length); };
  const go = (idx: number, e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); setCurrentIndex(idx); };
  const arrow = "absolute top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 text-white transition-opacity hover:bg-black/75 focus-visible:opacity-100 opacity-100 md:opacity-0 md:group-hover/gallery:opacity-100";

  return (
    <div className="relative w-full aspect-[16/10] overflow-hidden group/gallery bg-muted">
      <img
        src={images[currentIndex]}
        alt={`${title} screenshot ${currentIndex + 1} of ${images.length}`}
        loading="lazy"
        decoding="async"
        width={1200}
        height={750}
        className="w-full h-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent pointer-events-none" />
      {images.length > 1 && (
        <>
          <button type="button" onClick={prev} aria-label={`Previous ${title} screenshot`} className={`${arrow} left-2`}><ChevronLeft className="w-4 h-4" aria-hidden="true" /></button>
          <button type="button" onClick={next} aria-label={`Next ${title} screenshot`} className={`${arrow} right-2`}><ChevronRight className="w-4 h-4" aria-hidden="true" /></button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex">
            {images.map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={(e) => go(i, e)}
                aria-label={`Show ${title} screenshot ${i + 1}`}
                aria-current={i === currentIndex}
                className="p-1.5"
              >
                <span className={`block h-2 rounded-full transition-all ${i === currentIndex ? "bg-white w-4" : "w-2 bg-white/60"}`} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

/* ── 3D tilt card wrapper ── */
const TiltCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 });
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  const handleMouse = (e: React.MouseEvent) => { const r = ref.current?.getBoundingClientRect(); if (!r) return; mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); };
  const handleLeave = () => { mx.set(0); my.set(0); };
  return (<motion.div ref={ref} style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} onMouseMove={handleMouse} onMouseLeave={handleLeave} className={className}>{children}</motion.div>);
};

/* ── Tech icon map ── */
const getTechIcon = (tech: string) => {
  const m: Record<string, any> = { "Python": SiPython, "TensorFlow": SiTensorflow, "PyTorch": SiPytorch, "OpenAI API": SiOpenai, "Hugging Face": SiHuggingface, "FastAPI": SiFastapi, "Streamlit": SiStreamlit, "Docker": SiDocker, "Pandas": SiPandas, "NumPy": SiNumpy, "Scikit-learn": SiScikitlearn, "OpenCV": SiOpencv, "spaCy": SiSpacy, "React": SiReact, "Next.js": SiNextdotjs, "Tailwind CSS": SiTailwindcss, "TypeScript": SiTypescript, "Node.js": SiNodedotjs, "Supabase": SiSupabase, "PostgreSQL": SiPostgresql, "AWS S3": SiAmazons3, "Claude Code": SiClaude, "Chrome Extension": SiGooglechrome, "Cloud Run": SiGooglecloud, "Hono": SiHono, "Railway": SiRailway, "Stripe": SiStripe, "Sui": SiSui };
  return m[tech] || Code2;
};

/* ── Project type ── */
interface Project {
  title: string;
  description: string;
  tech: string[];
  category: string;
  icon: any;
  color: string;
  features: string[];
  images?: string[];
  link?: string;
  gradient: string;      // fallback header gradient for cards without images
}

/* ── Single project card ── */
const ProjectCard = ({ project }: { project: Project }) => {
  const [expanded, setExpanded] = useState(false);
  const IconComponent = project.icon;
  const hasLink = !!project.link;
  const hasImages = project.images && project.images.length > 0;

  return (
    <div className="h-full group" style={{ perspective: 1000 }}>
      <TiltCard className="h-full">
        <Card className="project-card h-full group-hover:shadow-2xl group-hover:shadow-primary/10 flex flex-col hover-glow overflow-hidden transition-shadow duration-300">
          {/* Header — image gallery or gradient fallback */}
          {hasImages ? (
            <ImageGallery images={project.images!} title={project.title} />
          ) : (
            <div className={`relative w-full h-52 overflow-hidden flex items-center justify-center ${project.gradient}`}>
              <IconComponent className="w-16 h-16 text-white/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
            </div>
          )}

          <CardHeader className="pb-3 flex-shrink-0">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-card border border-border/50 ${project.color}`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <Badge variant="outline" className="bg-primary/10 border-primary/30 text-primary text-xs">
                  {project.category}
                </Badge>
              </div>
              {hasLink && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} (new tab)`} className="p-2 rounded-lg hover:bg-primary/10 transition-colors">
                  <ExternalLink className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" aria-hidden="true" />
                </a>
              )}
            </div>
            <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
              {project.title}
            </CardTitle>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col space-y-4">
            <div>
              <CardDescription className={`text-muted-foreground leading-relaxed text-sm ${expanded ? "" : "line-clamp-3"}`}>
                {project.description}
              </CardDescription>
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className="mt-1 text-xs font-medium text-primary hover:underline"
              >
                {expanded ? "Show less" : "Read more"}
              </button>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-foreground">Key Features:</h4>
              <div className="flex flex-wrap gap-1.5">
                {project.features.map((f) => (
                  <Badge key={f} variant="secondary" className="text-xs bg-secondary/50 text-secondary-foreground border-border/50 px-2 py-0.5">{f}</Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2 mt-auto">
              <h4 className="text-xs font-semibold text-foreground">Tech Stack:</h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.slice(0, 5).map((t) => {
                  const TI = getTechIcon(t);
                  return (<div key={t} className="flex items-center gap-1 px-2 py-1 rounded-md bg-card/50 border border-border/30 hover:border-primary/50 transition-colors"><TI className="w-3 h-3" aria-hidden="true" /><span className="text-xs text-muted-foreground">{t}</span></div>);
                })}
                {project.tech.length > 5 && (
                  <div className="flex items-center px-2 py-1 rounded-md bg-card/50 border border-border/30"><span className="text-xs text-muted-foreground">+{project.tech.length - 5}</span></div>
                )}
              </div>
            </div>

            {hasLink && (
              <Button asChild className="w-full mt-4" variant="outline">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
                  Visit {project.title}
                </a>
              </Button>
            )}
          </CardContent>
        </Card>
      </TiltCard>
    </div>
  );
};

/* ════════════════════════════════════════════════════════════
   PROJECTS SECTION — responsive grid
   ════════════════════════════════════════════════════════════ */

export const ProjectsSection = () => {
  const ref = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  // Parallax background
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const orbY1 = useTransform(scrollYProgress, [0, 1], [120, -100]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [80, -140]);
  const orbY3 = useTransform(scrollYProgress, [0, 1], [150, -70]);
  const floatX = useTransform(scrollYProgress, [0, 1], [-25, 25]);

  // ── All projects (unified, no categories) ──
  const projects: Project[] = [
    {
      title: "Launch Videos",
      description: "My own AI video generation product. A founder sends a website URL and a song and gets a 1920×1080, 60 fps launch film that rebuilds their real interface in motion. Each film is rendered by a headless Claude Code agent on Google Cloud Run Jobs; launched on Product Hunt.",
      tech: ["TypeScript", "React", "Hono", "Claude Code", "Cloud Run", "Stripe"],
      category: "AI Video · Founder",
      icon: Clapperboard,
      color: "text-amber-600",
      features: ["Website URL to Launch Film", "Headless AI Agent Rendering", "Stripe Plans & Checkout", "Median Render 34 min"],
      images: ["/projects/launchvideos-1.webp", "/projects/launchvideos-2.webp", "/projects/launchvideos-3.webp", "/projects/launchvideos-4.webp"],
      link: "https://launchvideos.app/",
      gradient: "",
    },
    {
      title: "betterfind AI",
      description: "Answer engine optimization platform: measures how often ChatGPT, Gemini, Google AI Overviews and Perplexity mention a business when people ask for a recommendation, shows the answers behind every number, and tells the business what to change. I build it at Spiral Labs with an agentic Claude Code pipeline that takes features from a Notion task to a tested deploy.",
      tech: ["TypeScript", "React", "Python", "Supabase", "PostgreSQL", "Playwright"],
      category: "AI Search · SaaS",
      icon: Search,
      color: "text-emerald-600",
      features: ["AI Visibility Tracking", "Citation Analysis", "Recommended Next Steps", "Agentic Dev Pipeline"],
      images: ["/projects/betterfind-1.webp", "/projects/betterfind-2.webp", "/projects/betterfind-3.webp", "/projects/betterfind-4.webp"],
      link: "https://betterfind.ai/",
      gradient: "",
    },
    {
      title: "Verten",
      description: "AI workforce training and job-matching platform: learn a job skill, prove it with an AI-assessed demonstration, and get matched to roles on proven skills rather than resume keywords. I built the AI résumé builder, LLM-powered skill-gap analysis against live roles and AI salary insights, with media storage on AWS S3.",
      tech: ["TypeScript", "React", "Node.js", "OpenAI API", "AWS S3"],
      category: "HR Tech · AI",
      icon: GraduationCap,
      color: "text-green-700",
      features: ["AI Résumé Builder", "Skill-Gap Analysis", "AI Salary Insights", "Verified Credentials"],
      images: ["/projects/verten-1.webp", "/projects/verten-2.webp", "/projects/verten-3.webp", "/projects/verten-4.webp"],
      link: "https://www.verten.ai/",
      gradient: "",
    },
    {
      title: "myNeutron",
      description: "Chrome extension that acts as an AI second brain: persistent memory for the internet with AI context management, embeddings-based semantic search across platforms, and one-click capture with client-side end-to-end encryption.",
      tech: ["Chrome Extension", "TypeScript", "Embeddings", "Semantic Search"],
      category: "AI Product",
      icon: Brain,
      color: "text-purple-500",
      features: ["AI Memory System", "Semantic Search", "Context Injection", "Privacy-First"],
      images: ["/projects/neutron-1.webp", "/projects/neutron-2.webp"],
      link: "https://chromewebstore.google.com/detail/ojjgidkegodkkcjcpoefndpgfjhamhhb",
      gradient: "",
    },
    {
      title: "Inflectiv AI",
      description: "Data infrastructure platform that turns raw data into structured, tokenized intelligence assets for AI agents, with fault-tolerant ETL ingestion processing 100K+ datasets, an intelligence marketplace and custom AI agent deployment.",
      tech: ["React", "Next.js", "TypeScript", "Node.js", "Sui"],
      category: "Data Infrastructure",
      icon: Database,
      color: "text-orange-500",
      features: ["100K+ Datasets Ingested", "AI Agent Deployment", "Intelligence Marketplace", "Dataset Tokenization"],
      images: ["/projects/inflectiv-1.webp", "/projects/inflectiv-2.webp", "/projects/inflectiv-3.webp", "/projects/inflectiv-4.webp"],
      link: "https://inflectiv.ai/",
      gradient: "",
    },
    {
      title: "FileScout",
      description: "Data intelligence platform that orchestrates web scraping pipelines, AI research agents and post-processing workflows: scheduled crawls, Apify actor management, and data quality pipelines with deduplication, conflict resolution and metadata merging.",
      tech: ["React", "TypeScript", "Node.js", "Apify", "Railway"],
      category: "Data Intelligence",
      icon: Cpu,
      color: "text-amber-500",
      features: ["Pipeline Orchestration", "AI Web Research Agent", "Data Quality Pipelines", "Crawl Scheduling"],
      images: ["/projects/filescout-1.webp", "/projects/filescout-2.webp", "/projects/filescout-3.webp", "/projects/filescout-4.webp"],
      link: "https://dashboard-development-f9bb.up.railway.app/",
      gradient: "",
    },
  ];

  return (
    <section id="projects" className="py-16 ai-bg relative overflow-hidden" ref={sectionRef}>
      {/* Parallax background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div className="absolute -top-10 right-[10%] w-80 h-80 bg-primary/4 rounded-full blur-3xl will-change-transform" style={{ y: orbY1, x: floatX }} />
        <motion.div className="absolute bottom-10 -left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl will-change-transform" style={{ y: orbY2 }} />
        <motion.div className="absolute top-1/3 left-[60%] w-48 h-48 bg-primary/3 rounded-full blur-2xl will-change-transform" style={{ y: orbY3 }} />
        <motion.div className="absolute top-[12%] left-[8%] w-2 h-2 rounded-full bg-accent/20 will-change-transform" style={{ y: orbY2 }} />
        <motion.div className="absolute bottom-[15%] right-[6%] w-1.5 h-1.5 rounded-full bg-primary/25 will-change-transform" style={{ y: orbY1 }} />
      </div>

      {/* Section header */}
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            className="flex items-center justify-center gap-3 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Globe className="w-8 h-8 text-primary" aria-hidden="true" />
            <Cpu className="w-8 h-8 text-accent" aria-hidden="true" />
            <Brain className="w-8 h-8 text-primary" aria-hidden="true" />
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Featured<span className="text-shimmer"> work</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Products I've built and shipped: AI video, AI search, AI hiring and AI data tools, all live today
          </p>
        </motion.div>
      </div>

      {/* ── Project grid ── */}
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project) => (
            <li key={project.title} className="h-full">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
