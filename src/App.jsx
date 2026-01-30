import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import SchrodingerCat from './SchrodingerCat';
import SchrodingerFavicon from './SchrodingerFavicon';
import {
  Github, Linkedin, Mail, ArrowUpRight,
  Code, Atom, User, Cpu, BookOpen,
  GraduationCap, Briefcase, Award, Terminal, Activity,
  ArrowLeft, FileText, Loader2, Layers
} from 'lucide-react';

import profileImg from './assets/me.jpeg';

// --- MAIN APPLICATION ---
const App = () => {
  const [currentView, setCurrentView] = useState('home');

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans selection:bg-cyan-500 selection:text-white">
      <SchrodingerFavicon />
      {currentView === 'home' ? (
        <HomeView onNavigateToCoursework={() => setCurrentView('coursework')} />
      ) : (
        <CourseworkView onBack={() => setCurrentView('home')} />
      )}

      {/* EASTER EGG ADDED HERE */}
      {/* Regardless of page (Home or Coursework), keep the cat always at bottom-right */}
      <SchrodingerCat />

    </div>
  );

};

// --- 1. HOME VIEW (Portfolio) ---
const HomeView = ({ onNavigateToCoursework }) => {
  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tighter text-neutral-900">
            ABE<span className="text-cyan-600">.</span>
          </div>
          <div className="flex gap-6 text-sm font-medium text-neutral-600">
            <a href="#experience" className="hover:text-black transition-colors">Experience</a>
            {/*<a href="#projects" className="hover:text-black transition-colors">Projects</a>*/}
            {/* CV LINK */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition-colors">Resume (PDF)
            </a>
            <a href="#contact" className="hover:text-black transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-16 px-6 max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-5">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-tight">
              Ahmet Buğra <br />
              <span className="text-neutral-600">Ertürk</span>
            </h1>
            <h2 className="text-lg text-neutral-600 font-medium">
              <strong className="text-neutral-700 font-bold">Computer Engineering</strong> & <strong className="text-neutral-700 font-bold">Physics</strong> Student
            </h2>
            <p className="text-neutral-500 leading-relaxed">
              I leverage my theoretical physics background to approach complex problems in <span className="text-neutral-600 font-semibold">AI</span> and <span className="text-neutral-600 font-semibold">Scientific Computing</span>.
              Experienced in developing <span className="text-neutral-600 font-semibold">Deep Learning</span> pipelines for real-world data, using tools ranging from <span className="text-neutral-600 font-semibold">MATLAB</span>, <span className="text-neutral-600 font-semibold">Python</span> and <span className="text-neutral-600 font-semibold">PyTorch</span> to <span className="text-neutral-600 font-semibold">C</span> and <span className="text-neutral-600 font-semibold">Java</span>.
            </p>
            <div className="flex gap-3 pt-2">
              <SocialLink href="https://github.com/ahmetbugraerturk" icon={<Github size={18} />} label="GitHub" />
              <SocialLink href="https://linkedin.com/in/ahmetbugraerturk/" icon={<Linkedin size={18} />} label="LinkedIn" />
              <SocialLink href="mailto:aerturk23@ku.edu.tr" icon={<Mail size={18} />} label="Email" />
              <SocialLink href="/resume.pdf" icon={<FileText size={18} />} label="Resume" />
            </div>
          </div>

          {/* RIGHT: Profile Area */}
          <div className="shrink-0 relative">
            <div className="w-[200px] h-[200px] md:w-[250px] md:h-[250px] bg-neutral-50 rounded-full border border-neutral-200 flex items-center justify-center relative overflow-hidden group hover:border-neutral-300 transition-colors shadow-sm">
              <img
                src={profileImg}
                alt="Ahmet Buğra Ertürk"
                className="w-full h-full object-cover"
              />

            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-6 max-w-4xl mx-auto border-t border-neutral-100">
        <div className="flex items-center gap-3 mb-6">
          <GraduationCap className="text-cyan-600" size={24} />
          <h2 className="text-2xl font-bold text-neutral-900">Education</h2>
        </div>

        <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200">
          <div className="flex justify-between items-start flex-wrap gap-2">
            <div>
              <h3 className="text-xl font-bold text-neutral-900">Koç University</h3>
              <p className="text-neutral-600 mt-1">B.Sc. in <span className="text-neutral-700 font-semibold">Computer Engineering</span> & <span className="text-neutral-700 font-semibold">Physics</span> (Double Major)</p>
            </div>
            <span className="px-3 py-1 bg-white border border-neutral-200 rounded-full text-sm text-neutral-500 font-mono">
              Expected 2028
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-neutral-600 font-mono">
            <span className="flex items-center gap-1"><Activity size={14} /> GPA: <span className="text-neutral-700 font-semibold">3.94</span> / 4.00</span>
            <span className="flex items-center gap-1"><Award size={14} /> Full Merit Scholarship</span>
          </div>

          {/* --- NEW SECTION ADDED: TRACKS --- */}
          <div className="mt-5">
            <div className="flex items-center gap-2 mb-4">
              <Layers size={14} className="text-neutral-400" />
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wide">Track Programs</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "Artificial Intelligence",
                "Computational Physics",
                "Quantum & Photonics",
                "Cognitive & Brain Science"
              ].map((track, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-white border border-neutral-200 rounded-md text-sm text-neutral-700 shadow-sm hover:border-cyan-200 hover:bg-cyan-50/50 transition-colors cursor-default"
                >
                  {track}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-neutral-200">
            <button
              onClick={onNavigateToCoursework}
              className="group flex items-center gap-2 px-4 py-2 bg-white border border-neutral-300 rounded-lg text-sm font-medium text-neutral-700 hover:border-cyan-500 hover:text-cyan-700 transition-all shadow-sm"
            >
              <Github size={16} className="text-neutral-500 group-hover:text-cyan-600" />
              View Full Coursework
              <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100" />
            </button>
            <p className="mt-2 text-xs text-neutral-400">
              Fetched dynamically from GitHub Repository
            </p>
          </div>
        </div>
      </section>

      <section id="experience" className="py-10 px-6 max-w-4xl mx-auto border-t border-neutral-100">
        <div className="flex items-center gap-3 mb-8">
          <Briefcase className="text-cyan-600" size={24} />
          <h2 className="text-2xl font-bold text-neutral-900">Experience</h2>
        </div>
        <div className="space-y-8 border-l-2 border-neutral-100 pl-8 ml-3 relative">
          <div className="relative">
            <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-white bg-cyan-500"></div>
            <h3 className="text-lg font-bold text-neutral-900">Undergraduate Research Assistant</h3>
            <p className="text-cyan-700 text-sm font-medium mb-1">Koç University, IUI Lab | Feb 2025 - Present</p>
            <p className="text-neutral-600 leading-relaxed text-sm">
              Conducting research on <strong>cybersickness prediction</strong> using EEG and Deep Learning under the supervision of <strong>Prof. Metin Sezgin</strong>.
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-neutral-500 list-disc list-inside">
              <li> Developing models in <strong>PyTorch</strong> and preprocessing data via <strong>MATLAB/Python</strong>, utilizing <strong>Linux-based HPC clusters</strong> for CUDA-accelerated training. </li>
              <li> Designed a <strong>multimodal experimental setup</strong> integrating EEG, GSR, and biosensors for VR data acquisition. </li>
              <li> Lead author of the manuscript: <i>"A Systematic Survey on Experimental Designs for Cybersickness"</i> (in preparation). </li>
              <li> Acknowledged in <strong>IEEE SIU 2025</strong> for contributions to data processing in the paper <a href='https://doi.org/10.1109/SIU66497.2025.11112301' target="_blank" rel="noopener noreferrer" className="text-cyan-700 hover:text-cyan-900 hover:underline transition-colors cursor-pointer"> <i>"A Convolutional Transformer Model for EEG-Driven Cybersickness Detection"</i> </a>. </li>
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-white bg-neutral-300"></div>
            <h3 className="text-lg font-bold text-neutral-900">Undergraduate Teaching Assistant</h3>
            <p className="text-cyan-700 text-sm font-medium mb-1">Koç University, College of Engineering | Feb 2025 - June 2025</p>
            <p className="text-neutral-600 leading-relaxed text-sm">
              Assisted COMP 100 (Intro to CS). Managed labs, review sessions, and helped students with Python assignments.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-white bg-neutral-300"></div>
            <h3 className="text-lg font-bold text-neutral-900">Intern</h3>
            <p className="text-cyan-700 text-sm font-medium mb-1">Intertech | May 2025</p>
            <p className="text-neutral-600 leading-relaxed text-sm">
              Completed a 3-week technical training program covering Generative AI, Agile methodologies, and Cybersecurity.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 px-6 max-w-4xl mx-auto border-t border-neutral-100">
        <div className="flex items-center gap-3 mb-6">
          <Award className="text-cyan-600" size={24} />
          <h2 className="text-2xl font-bold text-neutral-900">Student Engagement</h2>
        </div>
        <div className="grid gap-4">
          <EngagementCard title="Academic Committee Leader" place="Koç University ACM Student Chapter" desc="Leading the chapter’s academic initiatives and managing relations with guest researchers for events." />
          <EngagementCard title="Assistant" place="Koç University Student Interest Group in Neurology" desc="Coordinated communication for Neuroscience Festival." />
          <EngagementCard title="FRC Team Mentor & Alumni Captain" place="Tekno NFL" desc="Mentoring the team on engineering design cycles; previously led the team to the Rookie Inspiration Award (2020) as Captain." />
        </div>
      </section>

      {/* --- SKILLS (NEW CV FORMAT) --- */}
      <section className="py-10 px-6 max-w-4xl mx-auto border-t border-neutral-100">
        <div className="flex items-center gap-3 mb-6">
          <Terminal className="text-cyan-600" size={24} />
          <h2 className="text-2xl font-bold text-neutral-900">Skills</h2>
        </div>

        <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200 text-sm leading-relaxed">
          <div className="space-y-4">

            {/* Programming */}
            <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-1 md:gap-4">
              <strong className="font-semibold text-neutral-900">Programming:</strong>
              <span className="text-neutral-700">
                Python, Java, C, MATLAB, Dart (Flutter), Git, Bash/Shell, HPC (Linux Clusters/Slurm), Qiskit/Cirq
              </span>
            </div>

            {/* AI & Data Science */}
            <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-1 md:gap-4 border-t border-neutral-200 pt-3 md:border-none md:pt-0">
              <strong className="font-semibold text-neutral-900">AI & Data Science:</strong>
              <span className="text-neutral-700">
                PyTorch (CUDA), Deep Learning, Data Preprocessing, Pandas/NumPy
              </span>
            </div>

            {/* Physics Core */}
            <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-1 md:gap-4 border-t border-neutral-200 pt-3 md:border-none md:pt-0">
              <strong className="font-semibold text-neutral-900">Physics Core:</strong>
              <span className="text-neutral-700">
                Wave Mechanics, Electromagnetism, Quantum Computing
              </span>
            </div>

            {/* Research */}
            <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-1 md:gap-4 border-t border-neutral-200 pt-3 md:border-none md:pt-0">
              <strong className="font-semibold text-neutral-900">Research:</strong>
              <span className="text-neutral-700">
                Experimental Design, Academic Writing, Statistical Error Analysis, Problem Solving, LaTeX
              </span>
            </div>

            {/* Languages */}
            <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-1 md:gap-4 border-t border-neutral-200 pt-3 md:border-none md:pt-0">
              <strong className="font-semibold text-neutral-900">Languages:</strong>
              <span className="text-neutral-700">
                English (Full Professional Proficiency), Turkish (Native)
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* --- SELECTED PROJECTS --- */}
      {/* <section id="projects" className="py-16 px-6 max-w-4xl mx-auto border-t border-neutral-100">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-neutral-900 mb-1">Selected Projects</h2>
            <p className="text-neutral-500 text-sm">Highlights from research and engineering.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          
          <div className="md:col-span-2 row-span-1 bg-neutral-50 rounded-2xl p-6 border border-neutral-200 hover:border-neutral-300 transition-all group relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-white text-purple-600 px-2 py-1 rounded-md text-[10px] font-bold border border-purple-100 uppercase tracking-wider">
              IEEE SIU 2025
            </div>
            <div className="h-full flex flex-col justify-end relative z-10">
              <h3 className="text-xl font-bold text-neutral-900 mb-2">EEG-Driven Cybersickness Detection</h3>
              <p className="text-neutral-600 text-sm mb-4 max-w-sm">
                Acknowledged in the paper <i>"A Convolutional Transformer Model for EEG-Driven Cybersickness Detection in VR Experience"</i> for contributions to data processing.
              </p>
              <div className="flex gap-2">
                <TechTag name="Transformer" />
                <TechTag name="CNN" />
                <TechTag name="VR" />
              </div>
            </div>
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-200/40 blur-[60px] -translate-y-1/2 translate-x-1/2"></div>
          </div>

          <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200 hover:border-neutral-300 transition-all flex flex-col justify-between group relative overflow-hidden">
            <div className="self-end bg-white text-cyan-600 px-2 py-1 rounded-md text-[10px] font-bold border border-cyan-100 uppercase tracking-wider">
              In Prep
            </div>
            <div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Systematic Survey</h3>
              <p className="text-neutral-600 text-xs">
                Lead author of a manuscript synthesizing multimodal biosensing and VR immersion setups.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <TechTag name="Academic Writing" />
              <TechTag name="HCI" />
            </div>
          </div>

          <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200 hover:border-neutral-300 transition-all flex flex-col justify-between group relative overflow-hidden">
             <div className="self-end bg-white text-green-600 px-2 py-1 rounded-md text-[10px] font-bold border border-green-100 uppercase tracking-wider">
              Robotics
            </div>
            <div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Tekno NFL Robot</h3>
              <p className="text-neutral-600 text-xs">
                Mentoring engineering design cycles. Rookie Inspiration Award (2020) alumni captain.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <TechTag name="Engineering" />
              <TechTag name="Leadership" />
            </div>
          </div>

          <div className="md:col-span-2 bg-neutral-50 rounded-2xl p-6 border border-neutral-200 hover:border-neutral-300 transition-all flex flex-col justify-center relative overflow-hidden">
             <div className="absolute top-4 right-4 bg-white text-blue-600 px-2 py-1 rounded-md text-[10px] font-bold border border-blue-100 uppercase tracking-wider">
              Physics
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-neutral-900 mb-2">Scientific Computing</h3>
              <p className="text-neutral-600 text-sm mb-4 max-w-md">
                Combining Quantum Computing (Qiskit/Cirq) with HPC environments. Working on wave mechanics and electromagnetism simulations.
              </p>
              <div className="flex gap-2">
                <TechTag name="Qiskit" />
                <TechTag name="Cirq" />
                <TechTag name="HPC" />
              </div>
            </div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-200/40 blur-[60px] translate-y-1/3 translate-x-1/3"></div>
          </div>

        </div>
      </section> */}

      {/* --- FOOTER (CONTACT) --- */}
      <footer id="contact" className="py-12 border-t border-neutral-200 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Get in Touch</h2>
          <div className="flex justify-center gap-6 mb-8">
            <SocialLink href="mailto:aerturk23@ku.edu.tr" icon={<Mail size={24} />} label="Email" />
            <SocialLink href="https://linkedin.com/in/ahmetbugraerturk/" icon={<Linkedin size={24} />} label="LinkedIn" />
            <SocialLink href="https://github.com/ahmetbugraerturk" icon={<Github size={24} />} label="GitHub" />
          </div>
          <p className="text-neutral-400 text-xs">
            &copy; 2026 Ahmet Buğra Ertürk. Built with React & Physics.
          </p>
        </div>
      </footer>
    </>
  );
};

// --- 2. COURSEWORK VIEW ---
const CourseworkView = ({ onBack }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const repoUrl = "https://raw.githubusercontent.com/ahmetbugraerturk/Coursework/main/README.md";

    fetch(repoUrl)
      .then(response => {
        if (!response.ok) throw new Error("Failed to fetch");
        return response.text();
      })
      .then(text => {
        // --- FİLTRELEME MANTIĞI ---
        let processedContent = text;

        const coursesHeaderRegex = /#{1,6}\s+Courses/i;
        const startMatch = text.match(coursesHeaderRegex);

        if (startMatch) {
          processedContent = text.substring(startMatch.index);
          const headerLength = startMatch[0].length;
          const contentAfterHeader = processedContent.substring(headerLength);
          const endMatch = contentAfterHeader.match(/\n-{3,}/);

          if (endMatch) {
            processedContent = processedContent.substring(0, headerLength + endMatch.index);
          }
        }

        setContent(processedContent);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="bg-white border-b border-neutral-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black transition-colors"
          >
            <ArrowLeft size={16} /> Back to CV
          </button>
          <div className="font-mono text-xs text-neutral-400">
            <a href="https://github.com/ahmetbugraerturk/Coursework" target="_blank" rel="noopener noreferrer">repo: ahmetbugraerturk/Coursework</a>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl p-8 md:p-12 border border-neutral-200 shadow-sm min-h-[500px]">

          {loading && (
            <div className="flex flex-col items-center justify-center h-64 text-neutral-400">
              <Loader2 size={32} className="animate-spin mb-4 text-cyan-500" />
              <p>Fetching data from GitHub...</p>
            </div>
          )}

          {error && (
            <div className="flex flex-col items-center justify-center h-64 text-red-500">
              <FileText size={32} className="mb-4" />
              <p>Could not load README.md.</p>
              <a href="https://github.com/ahmetbugraerturk/Coursework" target="_blank" rel="noreferrer" className="mt-4 px-4 py-2 bg-neutral-100 rounded text-neutral-700 text-sm hover:bg-neutral-200">
                Open in GitHub
              </a>
            </div>
          )}

          {!loading && !error && (
            <div className="prose prose-neutral max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw]}
                components={{
                  table: ({ node, ...props }) => (
                    <div className="overflow-x-auto my-8 border border-neutral-200 rounded-lg shadow-sm">
                      <table className="w-full text-sm text-left border-collapse" {...props} />
                    </div>
                  ),
                  thead: ({ node, ...props }) => (
                    <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-900 font-semibold uppercase tracking-wider text-xs" {...props} />
                  ),
                  tbody: ({ node, ...props }) => <tbody className="bg-white divide-y divide-neutral-100" {...props} />,
                  tr: ({ node, ...props }) => <tr className="hover:bg-neutral-50/50 transition-colors" {...props} />,
                  th: ({ node, ...props }) => <th className="px-6 py-4 whitespace-nowrap" {...props} />,
                  td: ({ node, ...props }) => <td className="px-6 py-4 text-neutral-600 whitespace-nowrap align-top" {...props} />,

                  h1: ({ node, ...props }) => <h1 className="text-3xl font-bold text-neutral-900 mb-6 pb-4 border-b border-neutral-100" {...props} />,
                  h2: ({ node, ...props }) => <h2 className="text-2xl font-bold text-neutral-900 mt-2 mb-6 flex items-center gap-2" {...props} />,
                  a: ({ node, ...props }) => <a className="text-cyan-600 hover:text-cyan-800 hover:underline font-medium transition-colors" {...props} />,
                }}
              >
                {content}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- HELPER COMPONENTS ---
const SocialLink = ({ href, icon, label }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="p-2 bg-white border border-neutral-200 rounded-full text-neutral-500 hover:text-black hover:border-neutral-400 hover:bg-neutral-50 transition-all shadow-sm">
    {icon}
  </a>
);

const EngagementCard = ({ title, place, desc }) => (
  <div className="flex items-start gap-4 p-4 bg-white border border-neutral-100 rounded-xl hover:border-neutral-200 transition-colors">
    <div className="mt-1 min-w-[6px] h-[6px] rounded-full bg-cyan-500"></div>
    <div>
      <h4 className="font-bold text-neutral-900 text-sm">{title} <span className="font-normal text-neutral-400">| {place}</span></h4>
      <p className="text-neutral-600 text-sm mt-1">{desc}</p>
    </div>
  </div>
);

const TechTag = ({ name }) => (
  <span className="px-2 py-1 rounded bg-white text-neutral-600 text-[10px] font-bold uppercase tracking-wide border border-neutral-200">
    {name}
  </span>
);

export default App;