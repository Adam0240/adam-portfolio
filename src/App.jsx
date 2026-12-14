import { useRef, useState } from 'react'
import './App.css'
import fpsLobbyImage from './assets/fps_lobby_image.png'
import fpsGameplayImage from './assets/fps_gameplay_image.png'
import fpsRecording from './assets/FPSGame_Recording.mp4'
import mobileAppDockerImage from './assets/MA_Docker.png'
import mobileAppHomeImage from './assets/MobileApp_Home.png'
import mobileAppSwaggerImage from './assets/MA_SwaggerConnection.png'
import cppScreenshot1 from './assets/C++ Screenshot1.png'
import cppScreenshot2 from './assets/C++ Screenshot2.png'
import cppGameExe from './assets/AdamAC++Final_Arcadia.exe?url'
import bgImage from './assets/website_intro_bg.png'
import sageMainImage from './assets/SAGE_Main.png'
import sageGcodeViewerImage from './assets/SAGE_gcode_viewer.png'

function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuButtonRef = useRef(null)

    const aboutStats = [
        { value: '5+', label: 'Years Technical Experience' },
        { value: '15+', label: 'Technologies' },
        { value: '5+', label: 'Projects Completed' },
    ]

    const experienceItems = [
        {
            title: 'STEAM Specialist',
            company: 'Aiken Technical College',
            dates: 'May 2021 - Present',
            location: 'Aiken, SC',
            achievements: [
                'Designed and implemented hands-on STEAM projects including 3D printing workflows, laser engraving systems, and interactive technology demonstrations.',
                'Developed and maintained technical systems used by students, including 3D printers, lab machines, and software tools.',
                'Built custom software solutions, including a Python-based interactive assistant capable of retrieving and displaying 3D models.',
                'Assisted students and faculty with troubleshooting hardware and software issues across a wide range of technologies.',
                'Managed and maintained over 100 student laptops and lab systems.',
                'Led STEM outreach demonstrations, showcasing interactive projects and producing custom 3D-printed items for events.',
            ],
            technologies: [
                'Python',
                'OpenCV',
                'MediaPipe',
                'OctoPrint',
                '3D Printing',
                'Laser Engraving',
                'Windows Systems',
            ],
        },
    ]

    const skillGroups = [
        {
            title: 'Languages',
            accentClass: 'skill-card-primary',
            tagClass: 'skill-tag-primary',
            skills: ['C++', 'C#', 'JavaScript', 'Python', 'Dart', 'SQL'],
        },
        {
            title: 'Frontend & Mobile',
            accentClass: 'skill-card-secondary',
            tagClass: 'skill-tag-secondary',
            skills: ['React', 'Vite', 'Flutter', 'Mobile UI', 'Cross-Platform Apps'],
        },
        {
            title: 'Backend & APIs',
            accentClass: 'skill-card-primary',
            tagClass: 'skill-tag-primary',
            skills: [
                'ASP.NET Core',
                'REST APIs',
                'Swagger',
                'Service Integration',
                'Authentication',
            ],
        },
        {
            title: 'Infrastructure & Data',
            accentClass: 'skill-card-accent',
            tagClass: 'skill-tag-accent',
            skills: ['Docker', 'PostgreSQL', 'MongoDB', 'GitHub', 'Vercel', 'CI/CD'],
        },
        {
            title: 'Game & Interactive Systems',
            accentClass: 'skill-card-secondary',
            tagClass: 'skill-tag-secondary',
            skills: [
                'Unreal Engine',
                'Unity',
                'Multiplayer Networking',
                'Game Logic',
                'Real-Time Systems',
            ],
        },
        {
            title: 'Technical Strengths',
            accentClass: 'skill-card-primary',
            tagClass: 'skill-tag-primary',
            skills: [
                'Full-Stack Development',
                'Refactoring Legacy Code',
                'Unit Testing',
                'Deployment Workflows',
                'STEAM Lab Tech',
            ],
        },
    ]

    return (
        <div className="site-shell">
            <nav
                className="site-nav"
                aria-label="Main navigation"
                onKeyDown={(event) => {
                    if (event.key === 'Escape' && isMenuOpen) {
                        setIsMenuOpen(false)
                        menuButtonRef.current?.focus()
                    }
                }}
            >
                <div className="nav-inner">
                    <div className="nav-name">AA</div>

                    <button
                        ref={menuButtonRef}
                        type="button"
                        className="nav-toggle"
                        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={isMenuOpen}
                        aria-controls="nav-links"
                        onClick={() => setIsMenuOpen((open) => !open)}
                    >
                        <span aria-hidden="true" />
                        <span aria-hidden="true" />
                        <span aria-hidden="true" />
                    </button>

                    <div id="nav-links" className={`nav-links${isMenuOpen ? ' nav-links-open' : ''}`}>
                        {[
                            ['#', 'Home'],
                            ['#about', 'About'],
                            ['#projects', 'Projects'],
                            ['#experience', 'Experience'],
                            ['#skills', 'Skills'],
                            ['#contact', 'Contact'],
                        ].map(([href, label]) => (
                            <a key={href} href={href} onClick={() => {
                                setIsMenuOpen(false)
                                if (isMenuOpen) menuButtonRef.current?.focus()
                            }}>
                                {label}
                            </a>
                        ))}
                    </div>
                </div>
            </nav>

            <header className="hero">
                <div className="hero-background">
                    <img
                        src={bgImage}
                        alt=""
                        aria-hidden="true"
                        className="hero-background-image"
                    />
                </div>

                <div className="hero-overlay" />
                <div className="hero-glow hero-glow-primary" />
                <div className="hero-glow hero-glow-accent" />

                <div className="hero-content">
                    <h1 className="hero-name">Adam Abbadusky</h1>

                    <p className="hero-role-line">
                        Software Engineer &amp; STEAM Specialist
                    </p>

                    <p className="intro">
                        Building full-stack applications, backend APIs, and
                        interactive systems that connect software with real-world
                        technology.
                    </p>

                    <div className="hero-actions">
                        <a href="#projects" className="hero-button hero-button-primary">
                            View My Work
                        </a>

                        <a href="#contact" className="hero-button hero-button-secondary">
                            Get In Touch
                        </a>
                    </div>

                    <div className="hero-contact-links">
                        <a
                            href="https://github.com/Adam0240"
                            target="_blank"
                            rel="noreferrer"
                            className="hero-contact-link"
                        >
                            GitHub
                        </a>

                        <a
                            href="mailto:adam.adusky@gmail.com"
                            className="hero-contact-link"
                        >
                            Email
                        </a>

                        <a
                            href="https://www.linkedin.com/in/adama3561"
                            target="_blank"
                            rel="noreferrer"
                            className="hero-contact-link"
                        >
                            LinkedIn
                        </a>
                    </div>
                </div>

                <a href="#about" className="hero-scroll-indicator" aria-label="Scroll to about section">
                    <span className="hero-scroll-mouse">
                        <span className="hero-scroll-wheel" />
                    </span>
                </a>
            </header>

            <main className="content-sections">
                <section id="about" className="content-section">
                    <h2>About Me</h2>
                    <p>
                        I am a software engineer and STEAM Specialist with experience developing full-stack applications, backend APIs, AI-powered solutions, and interactive systems. 
                        I enjoy building practical software that solves real-world problems and integrates with existing technologies.
                    </p>
                    <p>
                        My technical experience includes backend development with ASP.NET Core, mobile application development with Flutter, and the development of real-time multiplayer systems. 
                        I have also developed applications involving artificial intelligence, computer vision, voice interaction, automation, and hardware integration.
                    </p>
                    <p>
                        I hold an Associate degree in Computer Science with an emphasis in Programming from Aiken Technical College and a Bachelor of Applied Technology in Software Engineering 
                        from West Virginia University at Parkersburg, which I earned in December 2026.
                    </p>

                    <div className="about-stats-grid">
                        {aboutStats.map((stat) => (
                            <article key={stat.label} className="about-stat-card">
                                <div className="about-stat-value">{stat.value}</div>
                                <div className="about-stat-label">{stat.label}</div>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="projects" className="content-section">
                    <h2>Featured Projects</h2>

                    <div className="project-grid">
                        <article className="project-card">
                            <img
                                src={sageMainImage}
                                alt="SAGE home screen with Talk to SAGE, Student Mode, and STEAM Guide controls"
                                className="project-image"
                            />

                            <h3>STEAM Artificial Guidance Expert (SAGE)</h3>

                            <p>
                                SAGE is a locally hosted, AI-powered desktop application
                                designed to preserve institutional knowledge, provide
                                technical guidance, and assist students and staff with
                                STEAM Room operations at Aiken Technical College.
                            </p>

                            <p>
                                Developed as my software engineering capstone project,
                                SAGE integrates a local large language model,
                                document-based knowledge retrieval, voice interaction,
                                computer vision-based touch controls, role-based
                                authentication, and 3D printer monitoring and control
                                through OctoPrint.
                            </p>

                            <p>
                                The application utilizes a modular architecture,
                                PostgreSQL database integration, and automated CI/CD
                                workflows. SAGE was validated through more than 550
                                passing automated tests and deployed across two
                                computers within the STEAM Room.
                            </p>

                            <p className="project-stack">
                                Python | PySide6 | Ollama | PostgreSQL | Docker |
                                OpenCV | MediaPipe | OctoPrint | Pytest | GitHub Actions
                            </p>

                            <div className="project-links">
                                <a
                                    href="https://github.com/Adam0240/SAGE"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link-button"
                                >
                                    View Source Code
                                </a>

                                <a
                                    href={sageGcodeViewerImage}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link-button"
                                >
                                    View G-code Viewer
                                </a>
                            </div>
                        </article>

                        <article className="project-card">
                            <img
                                src={fpsGameplayImage}
                                alt="Gameplay view of two connected players in the multiplayer FPS prototype"
                                className="project-image"
                            />

                            <h3>Multiplayer FPS Prototype</h3>

                            <p>
                                A Unity-based first-person shooter prototype featuring a
                                functional LAN multiplayer lobby, real-time player
                                synchronization, shared world state, custom map design,
                                and deployable Windows builds.
                            </p>

                            <p>
                                I built the core map, multiplayer functionality, player
                                systems, lobby flow, and major gameplay integration in a
                                3-person team project. The project was recently reopened
                                and revalidated to confirm multiplayer sessions still run
                                across connected clients.
                            </p>

                            <p className="project-stack">
                                Unity | C# | LAN Multiplayer | Real-Time Sync | Windows
                                Build Deployment
                            </p>

                            <div className="project-links">
                                <a
                                    href={fpsLobbyImage}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link-button"
                                >
                                    View Lobby Screenshot
                                </a>

                                <a
                                    href={fpsRecording}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link-button"
                                >
                                    Watch Gameplay Demo
                                </a>

                                <a
                                    href="https://github.com/Adam0240/unity-multiplayer-fps-prototype"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link-button"
                                >
                                    View Source Code
                                </a>
                            </div>
                        </article>

                        <article className="project-card">
                            <img
                                src={mobileAppHomeImage}
                                alt="Home screen of the WVUP mobile application"
                                className="project-image"
                            />

                            <h3>WVUP Mobile Application</h3>

                            <p>
                                A full-stack mobile application for West Virginia
                                University at Parkersburg that displays campus
                                information, news, events, cafeteria details, and
                                student-facing resources in one unified mobile
                                experience.
                            </p>

                            <p>
                                Built as a 3-person team project, this app was designed
                                to give WVUP students a practical mobile campus tool
                                backed by real data and services. My main contributions
                                included creating the core UI pages, setting up the
                                app&apos;s navigation structure, handling the backend and
                                database connection work, getting Swagger running for
                                endpoint testing, and connecting the Flutter frontend
                                to the API services.
                            </p>

                            <p className="project-stack">
                                Flutter | Dart | Mobile UI | REST API Integration |
                                ASP.NET Core | Swagger | Docker | PostgreSQL | Campus
                                Services
                            </p>

                            <div className="project-links">
                                <a
                                    href={mobileAppDockerImage}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link-button"
                                >
                                    View Docker Screenshot
                                </a>

                                <a
                                    href={mobileAppSwaggerImage}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link-button"
                                >
                                    View Swagger Screenshot
                                </a>

                                <a
                                    href="https://github.com/Adam0240/CS321"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link-button"
                                >
                                    View Source Code
                                </a>
                            </div>
                        </article>

                        <article className="project-card">
                            <img
                                src={cppScreenshot1}
                                alt="Primary screenshot from the Pokemon C++ Zork Adventure game"
                                className="project-image project-image-large"
                            />

                            <h3>Pokemon C++ Zork Adventure</h3>
                            <p>
                                A text-based adventure game built in C++ that reimagined
                                the Zork-style formula with a Pokemon theme, room
                                navigation, game logic, and custom interactive systems.
                            </p>
                            <p>
                                This project reflects both my early C++ foundation and
                                the software design lessons I later strengthened through
                                refactoring and systems work.
                            </p>
                            <p className="project-stack">
                                C++ | Game Logic | Object-Oriented Design | Console
                                Application
                            </p>

                            <div className="project-links">
                                <a
                                    href={cppScreenshot2}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link-button"
                                >
                                    View Code Screenshot
                                </a>

                                <a
                                    href={cppGameExe}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link-button"
                                    download
                                >
                                    Download Game EXE
                                </a>

                                <a
                                    href="https://github.com/Adam0240/Poke_Text_Adventure"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="project-link-button"
                                >
                                    View Source Code
                                </a>
                            </div>
                        </article>
                    </div>
                </section>

                <section id="experience" className="content-section">
                    <h2>Experience</h2>

                    <div className="experience-list">
                        {experienceItems.map((item) => (
                            <article key={item.title} className="experience-card">
                                <div className="experience-header">
                                    <div>
                                        <h3>{item.title}</h3>
                                        <p className="experience-company">
                                            {item.company}
                                        </p>
                                    </div>

                                    <div className="experience-meta">
                                        <p>{item.dates}</p>
                                        <p>{item.location}</p>
                                    </div>
                                </div>

                                <div className="experience-body">
                                    <div>
                                        <h4>Key Achievements</h4>
                                        <ul className="experience-achievements">
                                            {item.achievements.map((achievement) => (
                                                <li key={achievement}>
                                                    {achievement}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div>
                                        <h4>Technologies Used</h4>
                                        <div className="experience-tech-list">
                                            {item.technologies.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="skill-tag skill-tag-primary"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="skills" className="content-section">
                    <h2>Skills & Technology</h2>

                    <div className="skills-grid">
                        {skillGroups.map((group) => (
                            <article
                                key={group.title}
                                className={`skill-card ${group.accentClass}`}
                            >
                                <h3>{group.title}</h3>

                                <div className="skill-tag-list">
                                    {group.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className={`skill-tag ${group.tagClass}`}
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>

                    <article className="skills-summary-card">
                        <h3>Professional Focus</h3>
                        <p>
                            My work combines software development with hands-on
                            technical support and education. As a STEAM
                            Specialist, I help students learn and apply new
                            technologies while also managing lab systems,
                            producing 3D prints and laser engravings, and
                            maintaining technical resources. Alongside this, I
                            build software projects that focus on real-world
                            functionality and complete system design.
                        </p>
                    </article>
                </section>

                <section id="contact" className="content-section">
                    <h2>Contact Me</h2>

                    <div className="contact-grid">
                        <article className="contact-card">
                            <h3>Email</h3>
                            <p>
                                Reach me directly for project opportunities,
                                collaboration, or technical roles.
                            </p>
                            <a
                                href="mailto:adam.adusky@gmail.com"
                                className="project-link-button"
                            >
                                adam.adusky@gmail.com
                            </a>
                        </article>

                        <article className="contact-card">
                            <h3>GitHub</h3>
                            <p>
                                Browse my repositories, project history, and code
                                samples.
                            </p>
                            <a
                                href="https://github.com/Adam0240"
                                target="_blank"
                                rel="noreferrer"
                                className="project-link-button"
                            >
                                github.com/Adam0240
                            </a>
                        </article>
                    </div>
                </section>
            </main>

            <footer className="site-footer">
                <div className="site-footer-inner">
                    <div className="site-footer-name">Adam Abbadusky</div>

                    <p className="site-footer-message">
                        Software Engineer and STEAM Specialist focused on building
                        practical software systems, interactive applications, and
                        technology-driven solutions that connect code with real-world
                        use.
                    </p>

                    <div className="site-footer-bottom">
                        <p>&copy; 2026 Adam Abbadusky. Built with React &amp; Vite.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default App
