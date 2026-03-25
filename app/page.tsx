"use client";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur border-b border-cyan-500/20 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-gradient">Dpun</div>
          <div className="flex gap-6">
            {["Home", "About", "Projects", "Contact"].map((item) => (
              <button key={item} className="text-gray-300 hover:text-cyan-400 transition">
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <section className="min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4 text-gradient">Hi, I am Dpun</h1>
          <p className="text-2xl text-gray-300 mb-8">Full Stack Developer - Data Scientist - ML Engineer</p>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            CSSE @ BINUS | Building scalable systems and solving problems with code
          </p>
          <div className="flex gap-4 justify-center">
            <a href="#projects" className="px-8 py-3 bg-cyan-500 text-black font-bold rounded-lg hover:bg-pink-500 transition">
              View My Work
            </a>
            <a href="#contact" className="px-8 py-3 border-2 border-cyan-500 text-cyan-400 font-bold rounded-lg hover:bg-cyan-500/10 transition">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-4 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-gradient">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-300 mb-4">Passionate developer and data scientist studying Computer Science and Software Engineering at BINUS University.</p>
              <p className="text-gray-400">Expertise in full-stack development, machine learning, and quantitative analysis.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-cyan-400">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {["Python", "TypeScript", "React", "Next.js", "FastAPI", "PostgreSQL", "scikit-learn", "TensorFlow", "Docker", "Git"].map((t) => (
                  <span key={t} className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-gradient">Featured Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "DSC Kaggle Competition", desc: "Health Insurance Claims Forecasting - Time Series ML", score: "AVG3: 5.77%", tech: ["Python", "scikit-learn", "pandas"] },
              { title: "Trading Bot", desc: "Automated trading system with backtesting", score: null, tech: ["Python", "pandas", "numpy"] },
              { title: "Full Stack Web App", desc: "Interactive web application with modern stack", score: null, tech: ["Next.js", "Express", "PostgreSQL"] },
            ].map((p) => (
              <div key={p.title} className="bg-gray-900 p-6 rounded-lg border border-cyan-500/20 hover:border-pink-500/50 transition glow">
                <h3 className="text-xl font-bold text-cyan-400 mb-2">{p.title}</h3>
                <p className="text-gray-400 mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs bg-cyan-500/10 text-cyan-300 px-2 py-1 rounded">{t}</span>
                  ))}
                </div>
                {p.score && <p className="text-pink-400 font-bold">{p.score}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 bg-gray-900/50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-gradient">Get In Touch</h2>
          <p className="text-gray-300 mb-8">Interested in working together? Feel free to reach out!</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="https://github.com/dpunnn" className="px-6 py-3 bg-cyan-500/10 text-cyan-400 border border-cyan-500 rounded-lg hover:bg-cyan-500/20 transition">GitHub</a>
            <a href="mailto:dpinnn46@gmail.com" className="px-6 py-3 bg-pink-500/10 text-pink-400 border border-pink-500 rounded-lg hover:bg-pink-500/20 transition">Email</a>
            <a href="https://linkedin.com/in/dpunnn" className="px-6 py-3 bg-cyan-500/10 text-cyan-400 border border-cyan-500 rounded-lg hover:bg-cyan-500/20 transition">LinkedIn</a>
          </div>
        </div>
      </section>

      <footer className="bg-black/50 py-8 text-center text-gray-400 border-t border-cyan-500/20">
        <p>2026 Dpun. Built with Next.js and Tailwind CSS</p>
      </footer>
    </div>
  );
}
