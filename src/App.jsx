import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState("About Me");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.name) setFormSubmitted(true);
  };

  const projects = [
    {
      title: "FixIT.core - RAG Diagnostic Tool",
      desc: "An intelligent AI assistant built to read complex technical manuals and troubleshoot hardware/software problems instantly. Features an Agentic UI where the layout dynamically adapts based on the AI's step-by-step diagnostic reasoning.",
      AI: "RAG Architectures, Agentic Logic, Vector Search",
      web: "FastAPI, React, Docker, Vercel",
      link: "https://fix-it-core.vercel.app/",
      github: "https://github.com/BrianMabunda/FixIT.core",
      img: "/FixItCore.png"
    },
    {
      title: "Sign Language Speller - Sign Recognition",
      desc: "An accessibility-focused Computer Vision tool that recognizes sign language gestures and translates them into readable text in real-time. Optimized for local device execution to minimize latency and guarantee user privacy.",
      AI: "Computer Vision, MediaPipe, Scikit-learn",
      web: "FastAPI, React, Docker, Vercel",
      link: "https://sign-language-speller-ui.vercel.app/",
      github: "https://github.com/BrianMabunda/sign_language_speller_UI",
      img: "/Sign.png"
    }
  ];

  return (
    <>
      <div className="background">
        <span></span>
        <span></span>
      </div>

      <div className="app-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="profile-pic-container">
            <img src="/pro_pic.png" alt="Brian Mabunda" className="profile-pic" />
          </div>
          <h3 style={{ textAlign: 'center', margin: '5px 0 0 0', color: '#fff' }}>Brian Mabunda</h3>
          <p style={{ textAlign: 'center', color: '#00d4ff', fontSize: '0.85rem', fontWeight: 'bold', margin: '4px 0 15px 0' }}>AI Engineer</p>
          
          <hr style={{ borderColor: 'rgba(255,255,255,0.06)', margin: '10px 0' }} />

          <nav className="nav-menu">
            <button 
              className={`nav-link ${activeTab === 'About Me' ? 'active' : ''}`} 
              onClick={() => setActiveTab('About Me')}
            >
              👤 About Me
            </button>
            <button 
              className={`nav-link ${activeTab === 'Projects' ? 'active' : ''}`} 
              onClick={() => setActiveTab('Projects')}
            >
              💻 Projects
            </button>
            <button 
              className={`nav-link ${activeTab === 'Contact' ? 'active' : ''}`} 
              onClick={() => setActiveTab('Contact')}
            >
              📩 Contact
            </button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="main-content">
          {activeTab === 'About Me' && (
            <div>
              {/* Intro Panel */}
              <div className="app-panel">
                <div style={{ display: 'grid', gridTemplateColumns: '2.5fr 1fr', gap: '40px', alignItems: 'start' }}>
                  <div>
                    <h1>Hi, I'm Brian Mabunda 👋</h1>
                    <h3 style={{ color: '#00d4ff', marginTop: '5px', marginBottom: '20px', fontSize: '1.1rem' }}>
                      AI Engineer | Full-Stack Developer | Computer Systems Engineer
                    </h3>
                    <p style={{ marginBottom: '15px' }}>
                      I am a Computer Systems Engineer specializing in building robust, high-performance artificial intelligence solutions that solve tangible real-world problems. My work bridges deep technical backend systems with clean, responsive user interfaces.
                    </p>
                    <p>
                      Whether engineering autonomous multi-step AI agents or deploying low-latency computer vision models for accessibility, I focus on building tools that are reliable, secure, and centered around user experience.
                    </p>
                  </div>
                  
                  {/* Sidebar Meta Box */}
                  <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '20px' }}>
                    <p style={{ color: '#00d4ff', fontWeight: 'bold', margin: '0 0 8px 0' }}>📍 Location</p>
                    <p style={{ margin: '0 0 16px 0', fontSize: '0.9rem' }}>Pretoria, South Africa</p>
                    
                    <p style={{ color: '#00d4ff', fontWeight: 'bold', margin: '0 0 8px 0' }}>🎓 Certifications</p>
                    <p style={{ margin: '0 0 4px 0', fontSize: '0.85rem' }}>• IBM Data Scientist Prof.</p>
                    <p style={{ margin: '0 0 16px 0', fontSize: '0.85rem' }}>• ND: Computer Systems Eng (TUT)</p>

                    <p style={{ color: '#00d4ff', fontWeight: 'bold', margin: '0 0 8px 0' }}>🔗 Connect</p>
                    <p style={{ margin: '0 0 4px 0', fontSize: '0.85rem' }}><a href="mailto:brianmabunda00@gmail.com" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Email Me</a></p>
                    <p style={{ margin: '0 0 4px 0', fontSize: '0.85rem' }}><a href="https://linkedin.com/in/brianmabunda" target="_blank" rel="noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>LinkedIn Profile</a></p>
                    <p style={{ margin: '0', fontSize: '0.85rem' }}><a href="https://github.com/BrianMabunda" target="_blank" rel="noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>GitHub Repos</a></p>
                  </div>
                </div>
              </div>

              {/* Expertise Panel */}
              <div className="app-panel">
                <h3 style={{ marginTop: 0, marginBottom: '15px' }}>🛠️ Core Technical Expertise</h3>
                <div className="expertise-grid">
                  <div className="expertise-card">
                    <h4>Software Engineering</h4>
                    <ul className="expertise-list">
                      <li>Python (FastAPI, Flask)</li>
                      <li>React & React Native</li>
                      <li>SQL & Relational Databases</li>
                      <li>RESTful API Design</li>
                    </ul>
                  </div>
                  <div className="expertise-card">
                    <h4>AI & Machine Learning</h4>
                    <ul className="expertise-list">
                      <li>RAG & Vector Search Architectures</li>
                      <li>Large Language Models (LLMs)</li>
                      <li>Computer Vision (YOLO, MediaPipe)</li>
                      <li>Scikit-learn & Predictive Modeling</li>
                    </ul>
                  </div>
                  <div className="expertise-card">
                    <h4>Data & DevOps</h4>
                    <ul className="expertise-list">
                      <li>Azure DevOps & CI/CD Pipelines</li>
                      <li>Docker Containerization</li>
                      <li>Apache Airflow Automation</li>
                      <li>Cloud Deployment (Vercel)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Projects' && (
            <div>
              <div className="app-panel">
                <h1>📂 Featured Engineering Projects</h1>
                <p style={{ marginBottom: '30px' }}>Production-ready applications demonstrating full-stack architecture and applied AI systems.</p>
                
                {projects.map((proj, idx) => (
                  <div key={idx} style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.8fr', gap: '30px', alignItems: 'center' }}>
                      <div>
                        <img src={proj.img} alt={proj.title} className="project-img" />
                      </div>
                      <div>
                        <h3 style={{ marginTop: 0 }}>{proj.title}</h3>
                        <p>{proj.desc}</p>
                        <p style={{ margin: '6px 0' }}><b>AI Stack:</b> {proj.AI}</p>
                        <p style={{ margin: '6px 0 16px 0' }}><b>Web Stack:</b> {proj.web}</p>
                        <div style={{ display: 'flex', gap: '12px' }}>
                          <a href={proj.github} target="_blank" rel="noreferrer" className="custom-btn">GitHub Repo</a>
                          <a href={proj.link} target="_blank" rel="noreferrer" className="custom-btn">Launch App</a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Contact' && (
            <div>
              <div className="app-panel" style={{ maxWidth: '700px' }}>
                <h1>📩 Get In Touch</h1>
                <p style={{ marginBottom: '25px' }}>Have a question, collaboration proposal, or want to talk AI and hardware? Drop me a message below.</p>
                
                {formSubmitted ? (
                  <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                    <h3 style={{ color: '#00d4ff' }}>Thank you, {formData.name}!</h3>
                    <p>Your message has been sent successfully. I will get back to you shortly.</p>
                    <button className="custom-btn" style={{ marginTop: '15px' }} onClick={() => { setFormSubmitted(false); setFormData({ name: '', email: '', message: '' }); }}>Send Another Message</button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit}>
                    <div className="form-group">
                      <label>Your Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. John Doe"
                        value={formData.name} 
                        onChange={(e) => setFormData({...formData, name: e.target.value})} 
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input 
                        type="email" 
                        required 
                        placeholder="e.g. john@example.com"
                        value={formData.email} 
                        onChange={(e) => setFormData({...formData, email: e.target.value})} 
                      />
                    </div>
                    <div className="form-group">
                      <label>Message</label>
                      <textarea 
                        rows="5" 
                        required 
                        placeholder="Write your message here..."
                        value={formData.message} 
                        onChange={(e) => setFormData({...formData, message: e.target.value})} 
                      />
                    </div>
                    <button type="submit" className="custom-btn" style={{ width: '100%', marginTop: '5px' }}>Send Message</button>
                  </form>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}