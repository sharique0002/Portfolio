import { useState } from 'react'
import { totalTechCount } from './Skills'
import './Projects.css'

export const projects = [
        {
            id: 1,
            category: "AI / Autonomous Systems",
            title: "CARE",
            subtitle: "CUSTOMER AUTONOMOUS RESOLUTION ENGINE",
            year: "2026",
            status: "Live",
            statusColor: "#22C55E",
            tagline: "AI Agents That Don't Just Reply — They Resolve",
            description: "An autonomous AI customer support workflow engine performing automated ticket processing through multi-step reasoning and tool orchestration. Engineered with asynchronous task execution to reduce response latency and maximize throughput, backed by fault-tolerant retry, fallback, and escalation workflows.",
            keyFeatures: [
                "AI-Powered Customer Support Workflow Engine",
                "Automated Ticket Processing with Multi-Step Reasoning",
                "Agentic AI & Tool Orchestration (Order Lookups, Refunds, Inquiries)",
                "AsyncIO Asynchronous Task Execution for Latency Reduction",
                "Fault-Tolerant Architecture: Retry, Fallback & Escalation Workflows",
                "Real-Time Agent Thought Visualization & Auditable Logging"
            ],
            pipeline: ["Ticket Ingestion", "AsyncIO Task Queue", "Reasoning & LLM APIs", "Tool Orchestration", "Auto-Resolution & Audit"],
            techStack: ["Python", "FastAPI", "AsyncIO", "LangChain", "REST APIs", "LLM APIs", "Agentic AI", "Redis", "PostgreSQL"],
            role: "Solo Developer — AI & Backend Systems",
            impact: "100% autonomous resolution across benchmarks (20/20 tickets)  •  Sub-second task latency  •  Zero-human escalation for standard workflows",
            moduleColor: "module-agent",
            icon: "🤖",
            github: "https://github.com/Sharique002",
            demo: "https://care-frontend-five.vercel.app/",
            caseStudy: {
                problem: "Support teams face surging ticket backlogs, slow response times, and high human error on routine operations like order status lookups and refund processing.",
                solution: "Engineered an autonomous agentic AI resolution engine that ingests tickets, reasons over multi-step action plans, invokes verified internal tools, and completes resolution autonomously.",
                architecture: "Modular FastAPI backend with asynchronous AsyncIO task dispatch, LangChain reasoning loops, Redis state/caching, and PostgreSQL event logs.",
                decisions: "Adopted AsyncIO concurrent task pipelines to process multiple tickets simultaneously without blocking; designed deterministic fallback mechanisms to safely escalate uncertain actions to human agents.",
                performance: "Achieved sub-second agent cycle execution, fault-tolerant retry mechanisms on external LLM rate limits, and zero crashed workflows across sustained test loads.",
                result: "Recognized officially by Ksolves in the Agentic AI Hackathon 2026 (selected among 2,000+ global participants); validated with 100% autonomous resolution on benchmark tests."
            }
        },
        {
            id: 2,
            category: "AI / SaaS Platform",
            title: "reBorn_i",
            subtitle: "HIRING INTELLIGENCE ENGINE",
            year: "2026",
            status: "Live",
            statusColor: "#22C55E",
            tagline: "From Rejection to Reinvention",
            description: "A full-stack hiring probability intelligence platform that simulates real-world recruitment pipelines across ATS, recruiter, and market stages. Features automated resume parsing, candidate scoring, interview probability analysis, and semantic matching.",
            keyFeatures: [
                "Resume Parsing & Multi-Stage Candidate Evaluation",
                "ATS Survival Probability & Deterministic Risk Scoring",
                "Recruiter Workflow Visualization & Market Analysis",
                "Skill ROI Engine with Interactive Gap Simulation",
                "Embeddings & Semantic Retrieval for Job Matching",
                "Full-Stack Architecture with Optimized REST API Communication"
            ],
            pipeline: ["Resume Parsing", "ATS Scoring", "Recruiter Review", "Market Analysis", "Interview Probability"],
            techStack: ["Next.js", "React.js", "TypeScript", "FastAPI", "PostgreSQL", "REST APIs", "Embeddings", "Retrieval", "Zustand"],
            role: "Solo Developer — Full-Stack & AI",
            impact: "End-to-end full-stack architecture  •  Deterministic risk scoring  •  Semantic matching replacing heavy ML",
            moduleColor: "module-reborn",
            icon: "🧠",
            github: "https://github.com/Sharique002",
            demo: "https://re-born-i.vercel.app/",
            caseStudy: {
                problem: "Job applicants face silent rejection emails without transparency into why or at which stage their resumes were eliminated in corporate hiring pipelines.",
                solution: "Designed a multi-stage recruitment pipeline simulation modeling ATS keyword parsing, recruiter screening heuristics, and market competition to calculate interview probability.",
                architecture: "Next.js + React.js frontend with Zustand state management communicating via REST APIs with a modular FastAPI backend connected to PostgreSQL and vector embeddings.",
                decisions: "Replaced heavy, slow ML pipelines with lightweight embedding-based semantic matching and deterministic heuristics, drastically cutting API response latency and hosting overhead.",
                performance: "Optimized database queries and API payloads to deliver real-time interactive stage calculations and skill ROI sensitivity simulations in under 200 ms.",
                result: "Production-deployed SaaS platform delivering actionable rejection bottleneck diagnostics and concrete career pivot strategies."
            }
        },
        {
            id: 3,
            category: "Frontend / High-Performance Systems",
            title: "FLUX",
            subtitle: "HIGH-PERFORMANCE CLIENT-SIDE TELEMETRY PLATFORM",
            year: "2026",
            status: "Live",
            statusColor: "#22C55E",
            tagline: "Real-Time 60 FPS Telemetry Processing at 200 ms Intervals",
            description: "A high-performance client-side telemetry and real-time visualization platform built with React and TypeScript. Ingests and processes live telemetry data streams every 200 ms, rendering smooth ~60 FPS interactive dashboards with client-side filtering, sorting, virtualization, and CSV export.",
            keyFeatures: [
                "Real-Time Telemetry Stream Processing (Every 200 ms)",
                "Consistent ~60 FPS Chart Rendering & Real-Time Visualization",
                "Virtualization, Memoization & Lazy Loading for Peak Performance",
                "Event-Driven Architecture with Modular State Management",
                "Client-Side Multi-Parameter Filtering, Sorting & CSV Export",
                "Reusable UI Component Architecture & Responsive Dashboards"
            ],
            pipeline: ["Telemetry Ingestion", "200ms Processing", "Modular State", "Virtualization & Filter", "60 FPS Render"],
            techStack: ["React.js", "TypeScript", "Vite", "Chart.js", "Tailwind CSS", "Virtualization", "Event-Driven UI"],
            role: "Solo Developer — Frontend & Performance Optimization",
            impact: "200 ms live telemetry cycles  •  Consistent ~60 FPS rendering  •  Zero-lag client-side processing",
            moduleColor: "module-flux",
            icon: "⚡",
            github: "https://github.com/Sharique002",
            demo: "https://flux-beta-peach.vercel.app/",
            caseStudy: {
                problem: "Streaming high-frequency telemetry data to web applications frequently causes DOM thrashing, memory leaks, and dropped frame rates during rapid chart updates.",
                solution: "Engineered an event-driven telemetry platform that decouples stream ingestion from view rendering, processing telemetry batches every 200 ms while sustaining smooth 60 FPS animation.",
                architecture: "React.js + TypeScript bundled with Vite, leveraging modular component hierarchies, Chart.js canvas acceleration, and custom windowing algorithms.",
                decisions: "Utilized strict memoization (useMemo, useCallback, React.memo), lazy module loading, and virtualized list buffers to eliminate redundant component reconciliations.",
                performance: "Sustained sub-200ms telemetry update cycles with ~60 FPS rendering stability, zero frame drops, and instantaneous client-side filtering on thousands of metrics.",
                result: "Recognized as a Top 10 Finalist in Frontend Battle 2026 for frontend performance, UI responsiveness, and technical design."
            }
        },
        {
            id: 4,
            category: "AI / Knowledge Systems",
            title: "SKA",
            subtitle: "RAG-POWERED INTELLIGENCE",
            year: "2025",
            status: "Live",
            statusColor: "#22C55E",
            tagline: "Turn Documents Into Intelligent Knowledge Systems",
            description: "A context-grounded AI knowledge engine powered by Retrieval-Augmented Generation. Upload documents, build embeddings, query with precision — answers are always grounded in your data with full source citations.",
            keyFeatures: [
                "Document-to-Vector Transformation Pipeline",
                "FAISS-Powered Semantic Search",
                "Streaming AI Responses with Citations",
                "Chunk Retrieval & Similarity Visualization",
                "Multi-Collection Knowledge Management"
            ],
            pipeline: ["PDF Upload", "Chunking", "Embeddings", "FAISS Index", "AI Response"],
            techStack: ["React", "FastAPI", "Python", "FAISS", "LangChain", "OpenAI", "MongoDB"],
            role: "Solo Developer — AI & Systems",
            impact: "Full RAG pipeline  •  Vector search  •  Streaming AI responses",
            moduleColor: "module-rag",
            icon: "📚",
            github: "https://github.com/Sharique002",
            demo: "https://ska-peach.vercel.app/",
            caseStudy: {
                problem: "Standard LLMs suffer from hallucination and lack visibility into proprietary private documentation.",
                solution: "Engineered a full RAG pipeline that converts documents into vector embeddings and retrieves relevant chunks to ground generation in verified source text.",
                architecture: "React frontend interfacing with FastAPI, FAISS vector indexing, and LangChain orchestration.",
                decisions: "Implemented recursive chunking with optimal overlap to preserve context while avoiding embedding fragmentation.",
                performance: "Vector similarity search executed in under 50 ms with streaming token responses directly to the client UI.",
                result: "Fully functional production RAG system providing cited, hallucination-resistant knowledge querying."
            }
        },
        {
            id: 5,
            category: "EdTech / AI Platform",
            title: "LearniX",
            subtitle: "ADAPTIVE LEARNING ENGINE",
            year: "2025",
            status: "",
            statusColor: "",
            tagline: "Learning Systems That Adapt To You",
            description: "An AI-powered personalized learning engine that adapts to individual learning patterns. Features an AI mentor workspace, smart revision scheduling, personalized roadmaps, and progress analytics.",
            keyFeatures: [
                "AI Mentor with Contextual Memory",
                "Adaptive Learning Path Generation",
                "Smart Revision & Spaced Repetition",
                "Progress Analytics Dashboard",
                "Interactive Course Workspace"
            ],
            pipeline: ["Profile Setup", "Learning Path", "AI Mentor", "Practice", "Mastery"],
            techStack: ["Next.js", "TypeScript", "Python", "TensorFlow", "MongoDB", "TailwindCSS", "Redis"],
            role: "Solo Developer — Full-Stack",
            impact: "AI mentor integration  •  Adaptive learning engine  •  Progress analytics",
            moduleColor: "module-learnix",
            icon: "🎓",
            github: "https://github.com/Sharique002",
            demo: "#"
        },
        {
            id: 6,
            category: "Social / Networking Platform",
            title: "LegacyLoop",
            subtitle: "ALUMNI NETWORKING ECOSYSTEM",
            year: "2025",
            status: "",
            statusColor: "",
            tagline: "Build Your Network. Shape Your Legacy.",
            description: "A professional networking ecosystem connecting students and alumni through mentorship, hiring pipelines, and collaboration. Features real-time chat, event management, job boards, and mentorship tracking.",
            keyFeatures: [
                "Alumni Discovery & Smart Matching",
                "Mentorship Request & Session Tracking",
                "Real-Time Chat & Networking Feed",
                "Job Board with Application Pipeline",
                "Event Management & RSVP System"
            ],
            pipeline: ["Profile", "Discovery", "Connect", "Mentorship", "Opportunity"],
            techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JWT", "AWS"],
            role: "Solo Developer — Full-Stack",
            impact: "Real-time chat system  •  End-to-end platform  •  Mentorship pipeline",
            moduleColor: "module-legacy",
            icon: "🌐",
            github: "https://github.com/Sharique002",
            demo: "#"
        },
        {
            id: 7,
            category: "DevOps / Observability",
            title: "PulseWat",
            subtitle: "INFRASTRUCTURE MONITORING PLATFORM",
            year: "2025",
            status: "",
            statusColor: "",
            tagline: "Real-Time Observability for Every Layer of Your Stack",
            description: "A production-style, real-time infrastructure monitoring and observability platform built on containerized architecture. Collects, stores, and visualizes host and container metrics through pre-configured dashboards with automated alerting thresholds.",
            keyFeatures: [
                "Real-Time Host & Container Monitoring",
                "Pre-Provisioned Grafana Dashboards (3 Environments)",
                "Prometheus Alerting with 11 Threshold Rules",
                "Containerized Microservice Architecture (5 Services)",
                "Docker Bridge Network with Internal DNS"
            ],
            pipeline: ["Collectors", "Prometheus TSDB", "Alert Rules", "Grafana", "Dashboards"],
            techStack: ["Docker", "Prometheus", "Grafana", "Node Exporter", "cAdvisor", "Nginx", "PromQL"],
            role: "Solo Developer — DevOps & Infrastructure",
            impact: "Full observability pipeline  •  11 alert rules  •  3 monitoring dashboards",
            moduleColor: "module-pulsewat",
            icon: "🫀",
            github: "https://github.com/Sharique002",
            demo: "#"
        }
    ]

export const totalProjectsCount = projects.length

const Projects = () => {
    const [expandedId, setExpandedId] = useState(null)

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id)
    }

    const aiProjectsCount = projects.filter(p => p.category.toLowerCase().includes('ai')).length
    const liveProjectsCount = projects.filter(p => p.status === 'Live').length

    return (
        <section id="projects" className="projects-elegant">
            {/* Floating Decorative Elements */}
            <div className="floating-decor">
                <div className="float-circle float-1"></div>
                <div className="float-circle float-2"></div>
                <div className="float-circle float-3"></div>
                <div className="float-oval float-4"></div>
                <div className="float-oval float-5"></div>
                <div className="float-wave wave-1"></div>
                <div className="float-wave wave-2"></div>
                <div className="float-sparkle sparkle-1">🚀</div>
                <div className="float-sparkle sparkle-2">💻</div>
                <div className="float-sparkle sparkle-3">⚡</div>
                <div className="float-sparkle sparkle-4">🔧</div>
            </div>

            <div className="container">
                {/* Section Header */}
                <div className="section-header">
                    <div className="title-emoji">🚀</div>
                    <h2>Flagship Projects</h2>
                    <p>Engineering systems with purpose, scalability, and product vision ⚡</p>
                </div>

                {/* Project Stats Bar */}
                <div className="projects-stats-bar">
                    <div className="stat-pill">
                        <span className="stat-num">{totalProjectsCount}</span>
                        <span className="stat-txt">Projects</span>
                    </div>
                    <div className="stat-pill">
                        <span className="stat-num">{aiProjectsCount}</span>
                        <span className="stat-txt">AI-Powered</span>
                    </div>
                    <div className="stat-pill">
                        <span className="stat-num">{liveProjectsCount}</span>
                        <span className="stat-txt">Live</span>
                    </div>
                    <div className="stat-pill">
                        <span className="stat-num">{totalTechCount}+</span>
                        <span className="stat-txt">Technologies</span>
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="projects-showcase">
                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            className={`project-case-study ${project.moduleColor} ${expandedId === project.id ? 'expanded' : ''}`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            {/* Project Header */}
                            <div className="case-header">
                                <div className="case-meta">
                                    <div className="meta-left">
                                        <span className="project-icon-badge">{project.icon}</span>
                                        <span className="label-ribbon">{project.category}</span>
                                    </div>
                                    <div className="meta-right">
                                        {project.status && (
                                            <span
                                                className="status-badge"
                                                style={{ '--status-color': project.statusColor }}
                                            >
                                                <span className="status-dot"></span>
                                                {project.status}
                                            </span>
                                        )}
                                        <span className="case-year">{project.year}</span>
                                    </div>
                                </div>
                                <h3 className="case-title-serif">{project.title}</h3>
                                <h4 className="case-subtitle">{project.subtitle}</h4>
                                <p className="case-tagline">"{project.tagline}"</p>
                            </div>

                            {/* Project Content */}
                            <div className="case-content">
                                {/* Description */}
                                <div className="case-section">
                                    <h5 className="case-label">
                                        <span className="label-icon">📋</span>
                                        Description
                                    </h5>
                                    <p>{project.description}</p>
                                </div>

                                {/* Pipeline Visualization */}
                                <div className="case-section pipeline-section">
                                    <h5 className="case-label">
                                        <span className="label-icon">⚙️</span>
                                        System Pipeline
                                    </h5>
                                    <div className="pipeline-flow">
                                        {project.pipeline.map((step, i) => (
                                            <div key={i} className="pipeline-step-wrapper">
                                                <div className="pipeline-step">
                                                    <span className="step-number">{String(i + 1).padStart(2, '0')}</span>
                                                    <span className="step-label">{step}</span>
                                                </div>
                                                {i < project.pipeline.length - 1 && (
                                                    <div className="pipeline-arrow">→</div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Key Features & Role Grid */}
                                <div className="case-grid">
                                    <div className="case-info features-info">
                                        <h5 className="case-label">
                                            <span className="label-icon">⭐</span>
                                            Key Features
                                        </h5>
                                        <ul className="features-list">
                                            {project.keyFeatures.slice(0, expandedId === project.id ? project.keyFeatures.length : 3).map((feat, i) => (
                                                <li key={i}>{feat}</li>
                                            ))}
                                        </ul>
                                        {project.keyFeatures.length > 3 && expandedId !== project.id && (
                                            <span className="more-features">+{project.keyFeatures.length - 3} more</span>
                                        )}
                                    </div>

                                    <div className="case-info role-info">
                                        <h5 className="case-label">
                                            <span className="label-icon">👤</span>
                                            My Role
                                        </h5>
                                        <p className="role-text">{project.role}</p>
                                        <h5 className="case-label" style={{ marginTop: '1rem' }}>
                                            <span className="label-icon">📊</span>
                                            Impact
                                        </h5>
                                        <p className="impact-text">{project.impact}</p>
                                    </div>
                                </div>

                                {/* Tech Stack */}
                                <div className="case-section">
                                    <h5 className="case-label">
                                        <span className="label-icon">🛠️</span>
                                        Tech Stack
                                    </h5>
                                    <div className="case-tags">
                                        {project.techStack.map((tag, i) => (
                                            <span key={i} className="tag">{tag}</span>
                                        ))}
                                    </div>
                                </div>

                                {/* Deep Dive Engineering Case Study (When Expanded) */}
                                {expandedId === project.id && project.caseStudy && (
                                    <div className="deep-dive-section">
                                        <h5 className="case-label">
                                            <span className="label-icon">🔬</span>
                                            Engineering Case Study & Deep Dive
                                        </h5>
                                        <div className="deep-dive-grid">
                                            <div className="deep-dive-card">
                                                <h6><span>🎯</span> Problem</h6>
                                                <p>{project.caseStudy.problem}</p>
                                            </div>
                                            <div className="deep-dive-card">
                                                <h6><span>💡</span> Solution</h6>
                                                <p>{project.caseStudy.solution}</p>
                                            </div>
                                            <div className="deep-dive-card">
                                                <h6><span>🏗️</span> Architecture</h6>
                                                <p>{project.caseStudy.architecture}</p>
                                            </div>
                                            <div className="deep-dive-card">
                                                <h6><span>⚙️</span> Important Engineering Decisions</h6>
                                                <p>{project.caseStudy.decisions}</p>
                                            </div>
                                            <div className="deep-dive-card">
                                                <h6><span>🚀</span> Performance & Reliability</h6>
                                                <p>{project.caseStudy.performance}</p>
                                            </div>
                                            <div className="deep-dive-card">
                                                <h6><span>🏆</span> Result</h6>
                                                <p>{project.caseStudy.result}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Footer Actions */}
                            <div className="case-footer">
                                <button
                                    className="expand-btn"
                                    onClick={() => toggleExpand(project.id)}
                                >
                                    {expandedId === project.id ? 'Show Less ↑' : 'Show More ↓'}
                                </button>
                                <div className="action-links">
                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="action-link github-link"
                                        >
                                            <i className="fab fa-github"></i>
                                            <span>GitHub</span>
                                        </a>
                                    )}
                                    {project.demo && project.demo !== "#" && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="action-link demo-link"
                                        >
                                            <i className="fas fa-external-link-alt"></i>
                                            <span>Live Demo</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
