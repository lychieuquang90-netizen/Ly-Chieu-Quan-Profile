/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  ChevronRight, 
  Mail, 
  Linkedin, 
  Download, 
  BarChart3, 
  Layout, 
  Users, 
  MessageSquare, 
  Award, 
  GraduationCap,
  ExternalLink,
  Briefcase,
  PenTool,
  Code,
  CheckCircle2
} from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-white/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-lg font-bold tracking-tighter"
          >
            LÝ CHIÊU <span className="text-white/40 italic">QUÂN</span>
          </motion.div>
          <div className="hidden md:flex items-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#contact" className="px-5 py-2 glass rounded-full hover:bg-white/10 transition-all text-white/80">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6 overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[140%] h-[140%] -z-10 bg-[radial-gradient(circle_at_50%_0%,_#222_0%,_transparent_60%)] opacity-30" />
        <div className="absolute top-[20%] right-[10%] w-64 h-64 bg-blue-500/10 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-[20%] left-[10%] w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label mb-6">Building Impact Though Strategy</span>
            <h1 className="text-7xl md:text-[9vw] font-display font-bold leading-[0.85] mb-10 text-gradient tracking-tighter">
              Lý Chiêu Quân
            </h1>
            <p className="text-xl md:text-3xl text-white/40 font-light max-w-3xl mx-auto leading-relaxed mb-16 px-4">
              Industrial Management &bull; Data Analyst &bull; Content Strategy. <br className="hidden md:block" />
              <span className="text-white/80">Turning analytical insights into powerful brand narratives.</span>
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <a href="#experience" className="group px-8 py-4 bg-white text-black rounded-full font-semibold flex items-center gap-2 hover:bg-white/90 transition-all active:scale-95">
              View Experience <ChevronRight className="w-4 h-4" />
            </a>
            <button className="px-8 py-4 glass rounded-full font-semibold flex items-center gap-2 hover:bg-white/10 transition-all active:scale-95">
              Download CV <Download className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Introduction</span>
            <h2 className="text-4xl font-display font-medium mb-8 italic">
              Bridging the gap between <br />
              data and human connection.
            </h2>
            <div className="space-y-6 text-white/60 leading-relaxed text-lg">
              <p>
                As an Industrial Management student at Ho Chi Minh City University of Technology, I thrive at the intersection of analytical thinking and strategic communication.
              </p>
              <p>
                My approach is rooted in continuous improvement and cross-functional collaboration. Whether I'm diving into complex datasets or crafting brand narratives, my goal remains the same: driving meaningful impact.
              </p>
              <p>
                I am adaptable, impact-oriented, and dedicated to bridging the gap between numbers and the stories they tell.
              </p>
            </div>
          </motion.div>
          
          {/* Impact Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
             <StatCard number="80%" label="Engagement Boost" sub="Campaign Optimization" />
             <StatCard number="20k+" label="Viewers reached" sub="Graduation Campaign" />
             <StatCard number="170%" label="Mentee Growth" sub="Impact Matching" />
             <StatCard number="15+" label="Overseas Projects" sub="Copywriting" />
             <StatCard number="1,000+" label="Freshmen Support" sub="Event Logistics" />
             <StatCard number="IELTS" label="7.0 Band" sub="Professional Fluency" />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 bg-premium-gray">
        <div className="max-w-7xl mx-auto">
          <span className="section-label">Track Record</span>
          <h2 className="text-5xl font-display font-bold mb-16">Professional Experience</h2>
          
          <div className="space-y-px">
            <ExperienceRow 
              role="Junior Data Solutions"
              company="SMAC UK"
              period="Present"
              description="Crafting data-driven solutions and reporting frameworks for UK-based operations."
            />
            <ExperienceRow 
              role="Tutor & Teacher"
              company="123English Education - UK"
              period="2023 - Present"
              description="Dedicated to personalized education, mentoring students to achieve linguistic milestones."
            />
             <ExperienceRow 
              role="Freelance Copywriter"
              company="H&M Group"
              period="2022 - 2023"
              description="Executing cross-border content strategies for global marketing campaigns."
            />
            <ExperienceRow 
              role="Content Marketer"
              company="OISP Marketing Media"
              period="2022"
              description="Spearheaded content creation for university campaigns, reaching over 20k viewers."
            />
            <ExperienceRow 
              role="Support Team - Data & Content"
              company="BK Mentoring"
              period="2022"
              description="Integrated data workflows with content strategy to support mentorship matchmaking."
            />
             <ExperienceRow 
              role="Teaching Assistant"
              company="GEMS Education"
              period="2021"
              description="Facilitated high-standard educational support in a global learning environment."
            />
             <ExperienceRow 
              role="Customer Solutions Intern"
              company="Viettel Group"
              period="2021"
              description="Analyzing customer pain points and contributing to process optimization."
            />
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <span className="section-label">Capabilities</span>
          <h2 className="text-5xl font-display font-bold mb-16">The Toolkit</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SkillCategory 
              title="Data & Analysis"
              icon={<BarChart3 />}
              skills={["Excel", "SQL", "Power BI", "Data Reporting"]}
            />
            <SkillCategory 
              title="Digitalization"
              icon={<Code />}
              skills={["Power Apps", "VBA", "MS Office", "Task Automation"]}
            />
            <SkillCategory 
              title="Process & Strategy"
              icon={<Layout />}
              skills={["Organizational Skills", "Process Improvement", "Strategic Planning"]}
            />
            <SkillCategory 
              title="Communication"
              icon={<MessageSquare />}
              skills={["Presentation", "Public Relations", "Team Leadership"]}
            />
            <SkillCategory 
              title="Education"
              icon={<Users />}
              skills={["Teaching", "Mentoring", "Student Support"]}
            />
            <SkillCategory 
              title="Content"
              icon={<PenTool />}
              skills={["Copywriting", "Content Strategy", "Digital Marketing"]}
            />
          </div>
        </div>
      </section>

      {/* Education & Honors Section */}
      <section className="py-24 px-6 bg-premium-gray/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24">
          <div>
            <span className="section-label">Academic Foundations</span>
            <h2 className="text-4xl font-display font-bold mb-12 italic text-gradient">Education</h2>
            <div className="space-y-12">
              <div className="group">
                <h3 className="text-xl font-bold group-hover:text-blue-400 transition-colors">Ho Chi Minh City University of Technology</h3>
                <p className="text-white/60 mb-2">Bachelor of Industrial Management</p>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/40">
                  <CheckCircle2 className="w-3 h-3 text-blue-500" /> High-quality English Program
                </div>
              </div>
              <div className="group">
                <h3 className="text-xl font-bold group-hover:text-blue-400 transition-colors">Le Quy Don High School for the Gifted</h3>
                <p className="text-white/60">Binh Dinh Province</p>
                <p className="text-xs text-white/40 mt-1 italic">Academic highlights and leadership roles</p>
              </div>
            </div>
          </div>

          <div>
            <span className="section-label">Recognition</span>
            <h2 className="text-4xl font-display font-bold mb-12 italic text-gradient">Honors & Certs</h2>
            <div className="space-y-4">
              <HonorItem title="1st Prize" detail="Engineering & Management Festival 2024" />
              <HonorItem title="Top 30" detail="OISP Presentation Contest" />
              <HonorItem title="Top 25" detail="Start-Up Zone 2023" />
              <div className="h-px bg-white/5 my-8" />
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-bold text-blue-400 mb-1">Professional</span>
                  <CertBadge text="Google Data Analytics" />
                  <CertBadge text="MS Power BI Analyst" />
                  <CertBadge text="Microsoft Office Specialist" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-bold text-blue-400 mb-1">Languages</span>
                  <CertBadge text="IELTS 7.0" />
                  <CertBadge text="HSK2 Chinese" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-12 md:p-20 rounded-[4rem] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-[100px] -translate-y-1/2 translate-x-1/2" />
            
            <h2 className="text-5xl font-display font-bold mb-8">Let's work together.</h2>
            <p className="text-xl text-white/50 font-light mb-12 max-w-xl mx-auto leading-relaxed">
              Open to internships and job opportunities where I can apply my analytical skills and creative mindset.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 mb-16">
              <a href="mailto:lychieuquang90@gmail.com" className="flex items-center gap-3 text-lg hover:text-white/70 transition-colors">
                <Mail className="w-5 h-5" /> lychieuquang90@gmail.com
              </a>
              <a href="#" className="flex items-center gap-3 text-lg hover:text-white/70 transition-colors">
                <Linkedin className="w-5 h-5" /> LinkedIn
              </a>
            </div>

            <form className="max-w-md mx-auto space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Name" className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 focus:outline-none focus:border-white/30 transition-colors" />
                <input type="email" placeholder="Email" className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 focus:outline-none focus:border-white/30 transition-colors" />
              </div>
              <textarea placeholder="Your Message" rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 focus:outline-none focus:border-white/30 transition-colors" />
              <button className="w-full h-16 bg-white text-black rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-white/90 active:scale-95 transition-all">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-white/20 text-xs font-medium uppercase tracking-widest">
        &copy; 2026 Lý Chiêu Quân &bull; Premium Portfolio
      </footer>
    </div>
  );
}

function StatCard({ number, label, sub }: { number: string; label: string; sub: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass p-6 rounded-3xl group"
    >
      <div className="text-3xl font-display font-bold mb-1 group-hover:text-blue-400 transition-colors">{number}</div>
      <div className="text-xs font-bold uppercase tracking-widest mb-1">{label}</div>
      <div className="text-[10px] text-white/40 uppercase tracking-wider">{sub}</div>
    </motion.div>
  );
}

function ExperienceRow({ role, company, period, description }: { role: string; company: string; period: string; description: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="group relative py-12 flex flex-col md:flex-row md:items-start gap-8 border-b border-white/5 hover:bg-white/[0.02] -mx-6 px-6 transition-colors"
    >
      <div className="md:w-1/4 text-white/40 text-xs font-medium uppercase tracking-[0.2em]">{period}</div>
      <div className="md:w-3/4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-2xl font-bold">{role}</h3>
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 glass rounded-full opacity-60 group-hover:opacity-100 transition-opacity">{company}</span>
        </div>
        <p className="text-white/50 leading-relaxed max-w-xl">{description}</p>
      </div>
    </motion.div>
  );
}

function SkillCategory({ title, icon, skills }: { title: string; icon: React.ReactNode; skills: string[] }) {
  return (
    <div className="glass p-8 rounded-[2.5rem] hover:border-white/20 transition-colors group">
      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-6">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map(skill => (
          <span key={skill} className="px-3 py-1.5 rounded-lg bg-white/5 text-[11px] font-semibold tracking-wide text-white/60">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function HonorItem({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="flex items-center gap-4 group">
      <div className="w-2 h-2 rounded-full bg-blue-500 opacity-20 group-hover:opacity-100 transition-opacity" />
      <div>
        <span className="text-xs font-bold text-blue-400 mr-2 uppercase tracking-wider">{title}</span>
        <span className="font-medium text-white/80">{detail}</span>
      </div>
    </div>
  );
}

function CertBadge({ text }: { text: string }) {
  return (
    <div className="text-sm font-medium text-white/60 py-1 flex items-center gap-2">
      <CheckCircle2 className="w-3 h-3 text-white/20" /> {text}
    </div>
  );
}
