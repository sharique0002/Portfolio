import { totalProjectsCount } from './Projects'
import { totalTechCount } from './Skills'
import { totalCertCount } from './Certifications'
import './About.css'

const About = () => {
    return (
        <section id="about" className="about-modern">
            <div className="about-background"></div>

            <div className="container">
                <div className="about-header">
                    <h2>ABOUT ME</h2>
                    <div className="header-underline"></div>
                </div>

                <div className="about-grid">
                    {/* Left Column - Profile & Introduction */}
                    <div className="about-main">
                        {/* Profile Card */}
                        <div className="profile-card">
                            <div className="profile-image-container">
                                <img src="/images/image_02.png" alt="Sharique Hussain" className="profile-image" />
                            </div>

                            <div className="profile-info">
                                <h3>SHARIQUE HUSSAIN</h3>
                                <p className="profile-roles">
                                    <span className="role-badge">Software Engineer</span>
                                    <span className="role-badge">AI-Native Products</span>
                                    <span className="role-badge">Full-Stack & Backend</span>
                                    <span className="role-badge">DSA</span>
                                    <span className="role-badge">Cloud & DevOps</span>
                                </p>
                            </div>
                        </div>

                        {/* About Description */}
                        <div className="about-description-card">
                            <h4>👨‍💻 Who I Am</h4>
                            <p>
                                I am a <strong>Computer Science undergraduate</strong> with hands-on experience building 
                                <strong> AI-powered applications</strong>, <strong>full-stack web applications</strong>, 
                                <strong> backend services</strong>, <strong>REST APIs</strong>, <strong>agentic AI workflows</strong>, 
                                <strong> real-time web applications</strong>, and <strong>performance-optimized systems</strong>.
                            </p>
                            <p>
                                My journey in tech combines software engineering excellence with cutting-edge 
                                artificial intelligence. With strong proficiencies in <strong>React</strong>, <strong>TypeScript</strong>, 
                                <strong> Python</strong>, <strong>FastAPI</strong>, <strong>Node.js</strong>, <strong>PostgreSQL</strong>, and <strong>Cloud & DevOps</strong>, 
                                I build scalable, reliable architectures with high engineering rigor.
                            </p>
                            <p>
                                Whether architecting autonomous agentic workflows with multi-step reasoning and tool orchestration, 
                                designing high-throughput asynchronous backend APIs, or rendering 60 FPS real-time telemetry pipelines, 
                                I bring creativity, technical depth, and a relentless problem-solving mindset.
                            </p>
                        </div>

                        {/* Quick Stats */}
                        <div className="quick-stats">
                            <div className="stat-item">
                                <div className="stat-number">{totalProjectsCount}+</div>
                                <div className="stat-label">Projects</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number">{totalTechCount}+</div>
                                <div className="stat-label">Technologies</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-number">{totalCertCount}+</div>
                                <div className="stat-label">Certifications</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Education, Experience, Expertise */}
                    <div className="about-details">
                        {/* Education */}
                        <div className="detail-card">
                            <div className="card-icon">🎓</div>
                            <h3 className="card-title">EDUCATION</h3>
                            <div className="timeline-item">
                                <h4>Bachelor of Technology — Computer Science and Engineering</h4>
                                <ul className="timeline-details">
                                    <li>Specialization in Full-Stack Development & Cloud Computing with DevOps</li>
                                    <li>Focus on Artificial Intelligence & AI-Native Product Architecture</li>
                                    <li>Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Computer Networks, DBMS, System Design</li>
                                </ul>
                            </div>
                        </div>

                        {/* Technical Highlights */}
                        <div className="detail-card">
                            <div className="card-icon">⭐</div>
                            <h3 className="card-title">TECHNICAL HIGHLIGHTS</h3>
                            <ul className="timeline-details">
                                <li><strong>5★ Rating:</strong> 5★ HackerRank ratings in both C and C++.</li>
                                <li><strong>10+ Projects:</strong> Built 10+ software engineering projects across frontend, backend, AI-powered applications, and real-time systems.</li>
                                <li><strong>Scalable Systems:</strong> Deep experience with REST APIs, scalable backend services, asynchronous processing, and frontend performance optimization.</li>
                                <li><strong>AI-Native Engineering:</strong> Experience with AI-native application patterns including agentic workflows, RAG, retrieval, prompt & context engineering, tool orchestration, and LLM evaluation.</li>
                            </ul>
                        </div>

                        {/* Expertise */}
                        <div className="detail-card">
                            <div className="card-icon">⚡</div>
                            <h3 className="card-title">CORE EXPERTISE</h3>
                            <div className="expertise-grid">
                                <div className="expertise-item">
                                    <span className="expertise-icon">🌐</span>
                                    <h5>Full-Stack Development</h5>
                                    <p>React, Next.js, TypeScript, REST APIs</p>
                                </div>
                                <div className="expertise-item">
                                    <span className="expertise-icon">🤖</span>
                                    <h5>AI-Native Products</h5>
                                    <p>AI Agents, LangChain, RAG, LLM APIs</p>
                                </div>
                                <div className="expertise-item">
                                    <span className="expertise-icon">🧮</span>
                                    <h5>DSA & System Design</h5>
                                    <p>Algorithms, LLD, OOP, High Concurrency</p>
                                </div>
                                <div className="expertise-item">
                                    <span className="expertise-icon">☁️</span>
                                    <h5>Cloud & DevOps</h5>
                                    <p>AWS, Docker, Linux, CI/CD, Observability</p>
                                </div>
                                <div className="expertise-item">
                                    <span className="expertise-icon">🗄️</span>
                                    <h5>Database Management</h5>
                                    <p>PostgreSQL, MySQL, MongoDB, Redis</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
