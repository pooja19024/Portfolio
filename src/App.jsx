import {
  Mail, MapPin, GraduationCap,
  Download, ExternalLink, Code2, User, Layers,
  Briefcase, FileText
} from "lucide-react";

import {
  FaHtml5, FaCss3Alt, FaJs, FaReact,
  FaNodeJs, FaBootstrap, FaGitAlt,
  FaGithub, FaLinkedin, FaDatabase
} from "react-icons/fa";

import {
  SiMongodb, SiExpress, SiPostman,
  SiVite, SiJsonwebtokens
} from "react-icons/si";

const resume = "/resume.pdf";

const skills = [
  "HTML5", "CSS3", "JavaScript", "React.js",
  "Bootstrap", "Node.js", "Express.js",
  "MongoDB", "REST APIs", "JWT", "Git",
  "GitHub", "Postman", "Vite", "SQL"
];

const skillIcons = {
  "HTML5": <FaHtml5 color="#E34F26" />,
  "CSS3": <FaCss3Alt color="#1572B6" />,
  "JavaScript": <FaJs color="#F7DF1E" />,
  "React.js": <FaReact color="#61DAFB" />,
  "Bootstrap": <FaBootstrap color="#A78BFA" />,
  "Node.js": <FaNodeJs color="#83CD29" />,
  "Express.js": <SiExpress color="#FFFFFF" />,
  "MongoDB": <SiMongodb color="#47A248" />,
  "REST APIs": <Code2 color="#60A5FA" />,
  "JWT": <SiJsonwebtokens color="#F472B6" />,
  "Git": <FaGitAlt color="#F05032" />,
  "GitHub": <FaGithub color="#FFFFFF" />,
  "Postman": <SiPostman color="#FF6C37" />,
  "Vite": <SiVite color="#A78BFA" />,
  "SQL": <FaDatabase color="#60A5FA" />
};

const projects = [
  {
    name: "TradeSphere",
    type: "MERN Full Stack Development",
    description:
      "A stock trading simulation platform inspired by Zerodha, featuring JWT authentication, protected routes, user-specific orders and an interactive trading dashboard.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/pooja19024/tradesphere-mern",
    live: "https://tradesphere-frontend.vercel.app"
  },
  {
    name: "CareerPilot AI",
    type: "Full Stack Development | In Progress",
    description:
      "A career preparation platform being developed to support interview preparation and career growth, with user authentication and planned AI-powered features.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"]
  },
  {
    name: "BookMyStay",
    type: "Backend & Web Development",
    description:
      "An Airbnb-inspired accommodation listing application built using server-side rendering, Express routing and MongoDB database integration.",
    tech: ["Node.js", "Express", "MongoDB", "EJS"]
  },
  {
    name: "React Weather App",
    type: "Frontend Development",
    description:
      "A responsive weather application that retrieves weather information through an external API and displays city-specific weather conditions.",
    tech: ["React", "REST API", "Material UI", "Vite"]
  }
];

const navigation = [
  { name: "About", icon: User },
  { name: "Skills", icon: Code2 },
  { name: "Projects", icon: Layers },
  { name: "Experience", icon: Briefcase },
  { name: "Education", icon: GraduationCap },
  { name: "Resume", icon: FileText },
  { name: "Contact", icon: Mail }
];

function App() {
  return (
    <div className="portfolio">

      {/* Profile Sidebar */}

      <aside className="sidebar">
        <img
          className="profile-photo"
          src="/photos/Profile%20photo.jpeg"
          alt="Pooja Kumari"
        />

        <h1>Pooja Kumari</h1>
        <p className="role">MERN Stack Developer</p>

        <div className="availability">
          <span></span> Open to Work
        </div>

        <div className="profile-details">
          <a href="mailto:pkumari19024@gmail.com">
            <Mail size={18} />
            pkumari19024@gmail.com
          </a>

          <p>
            <MapPin size={18} />
            Ghaziabad, Uttar Pradesh
          </p>

          <p>
            <GraduationCap size={18} />
            MCA Graduate - AKTU
          </p>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/pooja19024"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/pooja-kumari24/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
        </div>

        <a
          className="primary-btn"
          href={resume}
          download="Pooja_Kumari_Resume.pdf"
        >
          <Download size={18} /> Download Resume
        </a>
      </aside>

      {/* Main Content */}

      <main className="main-content">

        <nav className="navbar">
          {navigation.map(({ name, icon: Icon }) => (
            <a key={name} href={`#${name.toLowerCase()}`}>
              <Icon size={16} />
              {name}
            </a>
          ))}
        </nav>

        {/* About */}

        <section id="about">
          <span className="eyebrow">INTRODUCTION</span>
          <h2>About Me</h2>

          <p>
            I am an MCA graduate from Dr. A.P.J. Abdul
            Kalam Technical University with a strong
            interest in full-stack web development.
          </p>

          <p>
            I enjoy building responsive, interactive and
            user-friendly web applications using the MERN
            stack. My interests include frontend development,
            backend integration, RESTful APIs and database
            management.
          </p>

          <p>
            I am currently looking for entry-level
            opportunities where I can apply my technical
            knowledge, contribute to meaningful projects
            and grow as a software developer.
          </p>

          <div className="action-buttons">
            <a className="primary-btn" href="#projects">
              View Projects
            </a>

            <a className="secondary-btn" href="#resume">
              View Resume
            </a>
          </div>
        </section>

        {/* Skills */}

        <section id="skills">
          <span className="eyebrow">TECHNOLOGIES</span>
          <h2>Technical Skills</h2>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                {skillIcons[skill] || <Code2 />}
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}

        <section id="projects">
          <span className="eyebrow">MY WORK</span>
          <h2>Featured Projects</h2>

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className="project-card"
                key={project.name}
              >
                <span className="project-type">
                  {project.type}
                </span>

                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="tech-tags">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaGithub size={17} /> Source Code
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={17} /> Live Demo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}

        <section id="experience">
          <span className="eyebrow">MY JOURNEY</span>
          <h2>Experience</h2>

          <div className="timeline">
            <article className="timeline-item">
              <h3>Head - Prayan Foundation</h3>
              <span>NGO | Leadership & Volunteering</span>

              <ul>
                <li>
                  Led a team and coordinated activities.
                </li>
                <li>
                  Contributed creative ideas and managed
                  project execution.
                </li>
                <li>
                  Developed leadership, communication
                  and teamwork skills.
                </li>
              </ul>
            </article>
          </div>
        </section>

        {/* Education */}

        <section id="education">
          <span className="eyebrow">ACADEMIC BACKGROUND</span>
          <h2>Education</h2>

          <div className="timeline">
            <article className="timeline-item">
              <h3>Master of Computer Applications</h3>
              <p>
                Dr. A.P.J. Abdul Kalam Technical University
              </p>
            </article>

            <article className="timeline-item">
              <h3>
                B.A. (Computer Application & Mathematics)
              </h3>
              <p>Shyama Prasad Mukherjee College</p>
              <p>University of Delhi</p>
            </article>
          </div>
        </section>

        {/* Resume */}

        <section id="resume">
          <div className="section-header">
            <div>
              <span className="eyebrow">RESUME</span>
              <h2>My Resume</h2>
            </div>

            <a
              className="primary-btn"
              href={resume}
              download="Pooja_Kumari_Resume.pdf"
            >
              <Download size={18} /> Download Resume
            </a>
          </div>

          <p>
            View my resume below or download a PDF copy.
          </p>

          <iframe
            src={`${resume}#toolbar=0&navpanes=0&view=FitH&page=1`}
            title="Pooja Kumari Resume"
            className="resume-viewer"
          />

          <a
            className="secondary-btn"
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink size={16} /> Open Full Resume
          </a>
        </section>

        {/* Contact */}

        <section id="contact">
  <span className="eyebrow">GET IN TOUCH</span>
  <h2>Contact Me</h2>

  <p>
   I am seeking entry-level opportunities where I can apply my technical skills, contribute to meaningful projects, and continuously grow as a software developer. I look forward to connecting with professionals and exploring new career opportunities.
  </p>

 <div className="contact-grid">

  <a
    href="https://mail.google.com/mail/?view=cm&fs=1&to=pkumari19024@gmail.com"
    target="_blank"
    rel="noopener noreferrer"
    className="contact-card"
  >
    <Mail size={26} />
    <h3>Email</h3>
    <p>pkumari19024@gmail.com</p>
    <span>Send an Email ↗</span>
  </a>

  <a
    href="https://www.linkedin.com/in/pooja-kumari24"
    target="_blank"
    rel="noopener noreferrer"
    className="contact-card"
  >
    <FaLinkedin size={26} />
    <h3>LinkedIn</h3>
    <p>Pooja Kumari</p>
    <span>Connect with Me ↗</span>
  </a>

</div>

</section>

        <footer>
  &copy; 2026 Pooja Kumari. Built with React & Vite.
</footer>

      </main>
    </div>
  );
}

export default App;
