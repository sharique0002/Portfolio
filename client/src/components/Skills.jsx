import './Skills.css'

// Organize tech stack in a true expanding pyramid progression: 3, 5, 7, 9, 11, 13, 15, 17, 19 items per row (99 technologies total)
export const pyramidRows = [
    // Row 1 - 3 items (Top Languages & Core Identity)
    [
        { name: "Python", icon: "🐍" },
        { name: "JavaScript", icon: "JS" },
        { name: "React", icon: "⚛" }
    ],
    // Row 2 - 5 items (Modern Full-Stack & AI Frameworks)
    [
        { name: "Node.js", icon: "⬢" },
        { name: "TypeScript", icon: "TS" },
        { name: "Next.js", icon: "N" },
        { name: "FastAPI", icon: "⚡" },
        { name: "TensorFlow", icon: "TF" }
    ],
    // Row 3 - 7 items (Backend, Cloud & AI Engines)
    [
        { name: "PyTorch", icon: "🔥" },
        { name: "Docker", icon: "🐋" },
        { name: "AWS", icon: "☁" },
        { name: "PostgreSQL", icon: "Pg" },
        { name: "MongoDB", icon: "🍃" },
        { name: "Redis", icon: "⚡" },
        { name: "LangChain", icon: "🔗" }
    ],
    // Row 4 - 9 items (AI Systems, DB & Cloud Services)
    [
        { name: "AI Agents", icon: "🤖" },
        { name: "LLM APIs", icon: "⚡" },
        { name: "RAG", icon: "📚" },
        { name: "Vector Stores", icon: "🗄️" },
        { name: "OpenAI API", icon: "🤖" },
        { name: "FAISS", icon: "🔍" },
        { name: "MySQL", icon: "SQL" },
        { name: "Azure", icon: "☁" },
        { name: "Git", icon: "⎇" }
    ],
    // Row 5 - 11 items (Core CS, Systems Architecture & Production Observability)
    [
        { name: "System Design", icon: "🏗️" },
        { name: "Data Structures & Algorithms", icon: "🧮" },
        { name: "Object-Oriented Programming", icon: "🧱" },
        { name: "LLD", icon: "📐" },
        { name: "DBMS", icon: "🗃️" },
        { name: "Operating Systems", icon: "💻" },
        { name: "Computer Networks", icon: "🌐" },
        { name: "Linux", icon: "🐧" },
        { name: "Prometheus", icon: "📊" },
        { name: "Grafana", icon: "📈" },
        { name: "Nginx", icon: "▶" }
    ],
    // Row 6 - 13 items (Cloud Infrastructure, Async Backend & Core Web)
    [
        { name: "AsyncIO", icon: "⚡" },
        { name: "REST APIs", icon: "🔌" },
        { name: "API Design", icon: "📐" },
        { name: "DynamoDB", icon: "⚡" },
        { name: "ECS", icon: "📦" },
        { name: "ECR", icon: "🏷️" },
        { name: "Fargate", icon: "☁️" },
        { name: "CloudWatch", icon: "📊" },
        { name: "Redshift", icon: "🚀" },
        { name: "HTML", icon: "HTML" },
        { name: "CSS", icon: "CSS" },
        { name: "Tailwind", icon: "~" },
        { name: "Bootstrap", icon: "B" }
    ],
    // Row 7 - 15 items (Frontend Architecture, Optimization & Testing)
    [
        { name: "Vite", icon: "⚡" },
        { name: "Component-Based Architecture", icon: "🧩" },
        { name: "State Management", icon: "🔄" },
        { name: "REST API Integration", icon: "🔗" },
        { name: "Event-Driven UI", icon: "⚡" },
        { name: "Performance Optimization", icon: "🚀" },
        { name: "Virtualization", icon: "📜" },
        { name: "Memoization", icon: "💾" },
        { name: "Lazy Loading", icon: "⏳" },
        { name: "Cypress", icon: "🌲" },
        { name: "Unit Testing", icon: "🧪" },
        { name: "End-to-End (E2E) Testing", icon: "🔬" },
        { name: "Browser Developer Tools", icon: "🔍" },
        { name: "Linux CLI", icon: "⌨️" },
        { name: "SQL", icon: "💾" }
    ],
    // Row 8 - 17 items (Developer Ecosystem, Platforms & Programming Languages)
    [
        { name: "C", icon: "C" },
        { name: "C++", icon: "C++" },
        { name: "Java", icon: "☕" },
        { name: "Ruby", icon: "💎" },
        { name: "Ruby on Rails", icon: "🚂" },
        { name: "Flask", icon: "🧪" },
        { name: "OpenCV", icon: "CV" },
        { name: "NumPy", icon: "⊞" },
        { name: "Socket.io", icon: "🔌" },
        { name: "Firebase", icon: "FB" },
        { name: "GitHub", icon: "GH" },
        { name: "VS Code", icon: "⌨" },
        { name: "Vercel", icon: "▲" },
        { name: "Jupyter", icon: "📓" },
        { name: "Postman", icon: "📮" },
        { name: "Laravel", icon: "L" },
        { name: "Microsoft Office", icon: "📊" }
    ],
    // Row 9 - 19 items (Product Design, Visual Identity & Creative/Evaluation Systems)
    [
        { name: "Figma", icon: "🎨" },
        { name: "Photoshop", icon: "Ps" },
        { name: "Canva", icon: "🖌" },
        { name: "UI/UX Design", icon: "🎯" },
        { name: "Social Media Design", icon: "📱" },
        { name: "Brand Identity", icon: "🏷" },
        { name: "Typography", icon: "✒" },
        { name: "Color Theory", icon: "🎨" },
        { name: "Visual Hierarchy", icon: "👁" },
        { name: "Carousel Design", icon: "🎠" },
        { name: "Responsive Design", icon: "📐" },
        { name: "Marketing Creatives", icon: "📣" },
        { name: "Thumbnail Design", icon: "🖼" },
        { name: "Layout & Composition", icon: "📏" },
        { name: "Iconography", icon: "✦" },
        { name: "Tool Orchestration", icon: "🛠️" },
        { name: "Prompt & Context Engineering", icon: "✍️" },
        { name: "LLM Evaluation", icon: "🎯" },
        { name: "Retrieval", icon: "🔍" }
    ]
]

// Computed real-time count of all unique technologies
export const totalTechCount = pyramidRows.reduce((acc, row) => acc + row.length, 0)

const Skills = () => {
    return (
        <section id="skills" className="skills-tech-stack">
            <div className="tech-stack-bg"></div>

            <div className="container">
                <div className="tech-stack-header">
                    <h2>TECH STACK</h2>
                </div>

                <div className="tech-grid">
                    {pyramidRows.map((row, rowIndex) => (
                        <div key={rowIndex} className="tech-row">
                            {row.map((tech, techIndex) => (
                                <div
                                    key={techIndex}
                                    className="tech-card"
                                    title={tech.name}
                                    style={{ animationDelay: `${(rowIndex * 5 + techIndex) * 0.02}s` }}
                                >
                                    <div className="tech-icon">{tech.icon}</div>
                                    <div className="tech-name">{tech.name}</div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
