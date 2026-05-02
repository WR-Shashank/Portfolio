import { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { 
  Mail, 
  ExternalLink,
  Activity,
  Code2, 
  Database,
  Trophy,
  Award,
  ChevronRight,
  MonitorSmartphone,
  Server,
  Star
} from 'lucide-react';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="app">
      <div className="bg-gradient-mesh"></div>

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-content">
          <a href="#" className="logo">
            <span className="text-gradient">S</span>hashank.
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="about" className="hero container">
          <div className="hero-content">
            <div className="fade-in">
              <p className="hero-greeting">Hi, my name is</p>
              <h1 className="hero-title">Shashank.</h1>
              <h2 className="hero-subtitle">I build <span className="text-gradient">innovative web solutions.</span></h2>
            </div>
            
            <p className="hero-desc fade-in delay-1">
              I'm an IT undergraduate at IIIT Bhopal with a passion for software development, 
              competitive programming, and cybersecurity. I specialize in building scalable 
              full-stack applications and creating exceptional digital experiences.
            </p>
            
            <div className="hero-actions fade-in delay-2">
              <a href="mailto:shashankiiitb@gmail.com" className="btn btn-primary">
                <Mail size={20} /> Get In Touch
              </a>
              <a href="#projects" className="btn btn-secondary">
                View My Work
              </a>
            </div>

            <div className="social-links fade-in delay-3">
              <a href="https://github.com/WR-Shashank" target="_blank" rel="noreferrer" title="GitHub"><FaGithub size={24} /></a>
              <a href="https://www.linkedin.com/in/shashank-7b09b9250" target="_blank" rel="noreferrer" title="LinkedIn"><FaLinkedin size={24} /></a>
              <a href="https://leetcode.com/u/WR_Shashank/" target="_blank" rel="noreferrer" title="Leetcode"><Code2 size={24} /></a>
              <a href="https://codolio.com/profile/WR_Shashank" target="_blank" rel="noreferrer" title="Codolio"><Activity size={24} /></a>
            </div>
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="container">
          <h2>Experience & Education</h2>
          
          <div className="timeline animate-on-scroll fade-up">
            {/* Experience 1 */}
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-panel">
                <span className="timeline-date">August 2025 - Present</span>
                <h3 className="timeline-title">PR Outreach Lead</h3>
                <h4 className="timeline-subtitle">Xploit | IIIT Bhopal</h4>
                <div className="timeline-desc">
                  <ul>
                    <li>Founded and spearheaded a student-led cybersecurity club, expanding to 50+ active members.</li>
                    <li>Orchestrated Xploit Quest, a large-scale cybersecurity quiz engaging 400+ participants.</li>
                    <li>Directed planning and execution of Zero Day CTF for 50+ participants, fostering ethical hacking skills.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Experience 2 */}
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-panel">
                <span className="timeline-date">June 2025 - August 2025</span>
                <h3 className="timeline-title">Software Developer Intern</h3>
                <h4 className="timeline-subtitle">Celebel Technologies</h4>
                <div className="timeline-desc">
                  <ul>
                    <li>Shortlisted among top 150 from 6600+ applicants for the Summer Internship 2025.</li>
                    <li>Created and deployed over 10 scalable full-stack features for a React, Firebase, and Node.js web app.</li>
                    <li>Significantly enhanced overall functionality, performance, and user experience.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education 1 */}
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-panel">
                <span className="timeline-date">September 2023 - May 2027</span>
                <h3 className="timeline-title">B.Tech in Information Technology</h3>
                <h4 className="timeline-subtitle">Indian Institute of Information Technology, Bhopal</h4>
                <div className="timeline-desc">
                  <ul>
                    <li>SCGPA: 7.70</li>
                    <li>Relevant Coursework: Data Structure & Algorithms, OOPS, DBMS, OS</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education 2 */}
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-panel">
                <span className="timeline-date">April 2020 - March 2022</span>
                <h3 className="timeline-title">AISSCE (Class 12th)</h3>
                <h4 className="timeline-subtitle">Prakrtik School, Patna</h4>
                <div className="timeline-desc">
                  <ul>
                    <li>Percentage: 89.4%</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education 3 */}
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-panel">
                <span className="timeline-date">2010 - 2020</span>
                <h3 className="timeline-title">CBSE (Class 10th)</h3>
                <h4 className="timeline-subtitle">Radiant International School, Patna</h4>
                <div className="timeline-desc">
                  <ul>
                    <li>Percentage: 94.8%</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="container">
          <h2>Featured Projects</h2>
          
          <div className="projects-grid animate-on-scroll fade-up delay-1">
            {/* Project 1 */}
            <div className="project-card glass-panel">
              <div className="project-header floating">
                <MonitorSmartphone size={40} className="project-icon" />
                <div className="project-links">
                  <a href="https://github.com/WR-Shashank/LangoGo-AI-Powered-Language-Learning" target="_blank" rel="noreferrer"><FaGithub size={22} /></a>
                </div>
              </div>
              <h3 className="project-title">LangoGo</h3>
              <p className="project-desc">
                AI-Powered Language Learning platform.
                <ul>
                  <li>Integrated AI Language Assistant via OpenAI API for real-time contextual feedback.</li>
                  <li>Built Peer-to-Peer Architecture using Stream SDK and Zustand for low-latency video and screen sharing.</li>
                </ul>
              </p>
              <div className="project-tech">
                <span className="tech-tag">React</span>
                <span className="tech-tag">Node</span>
                <span className="tech-tag">MongoDB</span>
                <span className="tech-tag">OpenAI</span>
                <span className="tech-tag">Stream SDK</span>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card glass-panel">
              <div className="project-header floating-delayed">
                <Server size={40} className="project-icon" />
                <div className="project-links">
                  <a href="https://github.com/WR-Shashank/Ticket-Collect" target="_blank" rel="noreferrer"><FaGithub size={22} /></a>
                </div>
              </div>
              <h3 className="project-title">Ticket Collect</h3>
              <p className="project-desc">
                Event ticketing system with payment processing.
                <ul>
                  <li>Integrated Stripe API for secure, real-time payment processing (100+ transactions).</li>
                  <li>Designed an intuitive Next.js interface reducing bounce rates by 25%.</li>
                  <li>Deployed a scalable cloud-hosted solution on Firebase and MongoDB (99% uptime).</li>
                </ul>
              </p>
              <div className="project-tech">
                <span className="tech-tag">Next.js</span>
                <span className="tech-tag">Tailwind CSS</span>
                <span className="tech-tag">Firebase</span>
                <span className="tech-tag">Stripe API</span>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-card glass-panel">
              <div className="project-header floating">
                <Database size={40} className="project-icon" />
                <div className="project-links">
                  <a href="https://github.com/WR-Shashank/CarRental" target="_blank" rel="noreferrer"><FaGithub size={22} /></a>
                </div>
              </div>
              <h3 className="project-title">Car Rental</h3>
              <p className="project-desc">
                Comprehensive vehicle rental management system.
                <ul>
                  <li>Built user-facing features serving 500+ test users across multiple devices.</li>
                  <li>Leveraged JWT authentication enforcing role-based access control.</li>
                  <li>Created an Admin Dashboard automating reporting processes for key metrics.</li>
                </ul>
              </p>
              <div className="project-tech">
                <span className="tech-tag">React.js</span>
                <span className="tech-tag">Node.js</span>
                <span className="tech-tag">MongoDB</span>
                <span className="tech-tag">JWT</span>
              </div>
            </div>
          </div>
        </section>

        {/* Skills & Achievements */}
        <section id="skills" className="container">
          <h2>Skills & Achievements</h2>
          
          <div className="skills-container animate-on-scroll zoom-in delay-1">
            {/* Skills Left */}
            <div>
              <div className="skill-category">
                <h3 className="skill-category-title">Languages</h3>
                <div className="skill-list">
                  <span className="skill-item glass-panel"><Code2 size={16} /> C++</span>
                  <span className="skill-item glass-panel"><Code2 size={16} /> JavaScript</span>
                  <span className="skill-item glass-panel"><Code2 size={16} /> Python</span>
                  <span className="skill-item glass-panel"><Code2 size={16} /> C</span>
                  <span className="skill-item glass-panel"><Code2 size={16} /> HTML/CSS</span>
                </div>
              </div>
              
              <div className="skill-category">
                <h3 className="skill-category-title">Technologies</h3>
                <div className="skill-list">
                  <span className="skill-item glass-panel">React.js</span>
                  <span className="skill-item glass-panel">Next.js</span>
                  <span className="skill-item glass-panel">Node.js</span>
                  <span className="skill-item glass-panel">Express.js</span>
                  <span className="skill-item glass-panel">Tailwind CSS</span>
                  <span className="skill-item glass-panel">MongoDB</span>
                  <span className="skill-item glass-panel">Firebase</span>
                  <span className="skill-item glass-panel">REST APIs</span>
                </div>
              </div>

              <div className="skill-category">
                <h3 className="skill-category-title">Soft Skills</h3>
                <div className="skill-list">
                  <span className="skill-item glass-panel">Leadership</span>
                  <span className="skill-item glass-panel">Team Work</span>
                  <span className="skill-item glass-panel">Public Speaking</span>
                  <span className="skill-item glass-panel">Strategic Thinking</span>
                  <span className="skill-item glass-panel">Debater</span>
                </div>
              </div>
            </div>

            {/* Achievements Right */}
            <div className="achievements-list">
              <div className="achievement-card glass-panel">
                <Trophy className="achievement-icon" size={24} />
                <div>
                  <h4 style={{color:'white', marginBottom:'0.25rem'}}>Smart India Hackathon</h4>
                  <p style={{color:'var(--text-secondary)', fontSize:'0.9rem'}}>Ranked 1st in Intra-College SIH by developing an innovative tech solution, outperforming 50+ teams.</p>
                </div>
              </div>

              <div className="achievement-card glass-panel">
                <Award className="achievement-icon" size={24} />
                <div>
                  <h4 style={{color:'white', marginBottom:'0.25rem'}}>JEE Excellence</h4>
                  <p style={{color:'var(--text-secondary)', fontSize:'0.9rem'}}>Achieved AIR 18,454 in JEE Advanced and AIR 32,864 in JEE Mains out of 1.3 million candidates.</p>
                </div>
              </div>

              <div className="achievement-card glass-panel">
                <Star className="achievement-icon" size={24} />
                <div>
                  <h4 style={{color:'white', marginBottom:'0.25rem'}}>Competitive Programming</h4>
                  <p style={{color:'var(--text-secondary)', fontSize:'0.9rem'}}>4-Star on CodeChef (Global Rank 128 in Starters 219, GR 634 in Starters 181), Pupil on Codeforces, and 1800+ rating on LeetCode (800+ algorithmic challenges).</p>
                </div>
              </div>

              <div className="achievement-card glass-panel">
                <Award className="achievement-icon" size={24} />
                <div>
                  <h4 style={{color:'white', marginBottom:'0.25rem'}}>World's Scholars Cup</h4>
                  <p style={{color:'var(--text-secondary)', fontSize:'0.9rem'}}>Won 3 Gold and 4 Silver Medals at the state-level inter-school debate competition.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>© 2026 Shashank. Built with React.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
