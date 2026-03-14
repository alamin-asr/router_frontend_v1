import { useScrollReveal } from '../hooks/useScrollReveal';
import { Target, Eye, Zap, Users, Award, Globe } from 'lucide-react';

const stats = [
  { value:'120+', label:'Active Members', icon: Users, color:'text-blue-600' },
  { value:'6+', label:'Years Active', icon: Zap, color:'text-emerald-600' },
  { value:'15+', label:'National Awards', icon: Award, color:'text-amber-600' },
  { value:'3+', label:'University Ties', icon: Globe, color:'text-violet-600' },
];

const pillars = [
  { icon:'🔬', title:'Research', desc:'Collaborative projects with ECE faculty and national research institutes.' },
  { icon:'🏆', title:'Compete', desc:'National and international competitions in robotics, telecom, and AI.' },
  { icon:'📚', title:'Learn', desc:'Workshops, seminars, and bootcamps run by members and industry experts.' },
  { icon:'🤝', title:'Network', desc:'Connect with alumni, faculty advisors, and industry professionals.' },
];

export default function About() {
  const [titleRef, titleVisible] = useScrollReveal();
  const [leftRef, leftVisible] = useScrollReveal();
  const [rightRef, rightVisible] = useScrollReveal();

  return (
    <section id="about" className="py-16 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={titleRef} className={`text-center mb-10 reveal ${titleVisible ? 'visible' : ''}`}>
          <span className="text-blue-700 text-sm font-semibold tracking-widest uppercase">Who We Are</span>
          <h2 className="section-title mt-2">About ROUTER</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            ROUTER is the official student technology club of the Electronics and Communication Engineering
            discipline at Khulna University — a community built on curiosity, innovation, and impact.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {stats.map((s, i) => {
            const [ref, visible] = useScrollReveal();
            return (
              <div key={i} ref={ref} className={`card text-center card-hover reveal ${visible ? 'visible' : ''}`}
                style={{ transitionDelay:`${i * 100}ms` }}>
                <s.icon size={24} className={`${s.color} mx-auto mb-2`} />
                <div className={`font-heading text-3xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-gray-500 dark:text-gray-400 text-sm mt-1">{s.label}</div>
              </div>
            );
          })}
        </div>

        {/* Mission / Vision */}
        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          <div ref={leftRef} className={`reveal-left ${leftVisible ? 'visible' : ''}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 rounded-xl flex items-center justify-center">
                <Target size={20} className="text-blue-700 dark:text-blue-400" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Our Mission</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              To foster a culture of technical excellence, innovation, and collaboration among ECE students at
              Khulna University. We bridge the gap between classroom theory and real-world engineering through
              hands-on projects, competitions, and mentorship.
            </p>
          </div>
          <div ref={rightRef} className={`reveal-right ${rightVisible ? 'visible' : ''}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center">
                <Eye size={20} className="text-emerald-700 dark:text-emerald-400" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Our Vision</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              To become Bangladesh's most recognized student engineering club — producing graduates who lead
              innovation in telecommunications, embedded systems, robotics, and AI on a national and global stage.
            </p>
          </div>
        </div>

        {/* 4 pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p, i) => {
            const [ref, visible] = useScrollReveal();
            return (
              <div key={i} ref={ref} className={`card card-hover text-center reveal ${visible ? 'visible' : ''}`}
                style={{ transitionDelay:`${i * 120}ms` }}>
                <div className="text-3xl mb-3">{p.icon}</div>
                <h4 className="font-heading text-lg font-bold text-gray-900 dark:text-white mb-2">{p.title}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
