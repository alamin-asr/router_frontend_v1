import { useScrollReveal } from '../hooks/useScrollReveal';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

const team = [
  {
    name: 'Dr. Anisur Rahman', role: 'Faculty Advisor', dept: 'ECE, KU',
    initials: 'AR', color: 'from-blue-700 to-blue-900', bg: '#1e3a8a',
    bio: 'Professor at KU ECE department. Research focus on signal processing and telecommunications.',
    achievements: ['PhD from BUET', '20+ Publications', 'IEEE Senior Member'],
  },
  {
    name: 'Md. Rafiqul Islam', role: 'President', dept: 'ECE, 4th Year',
    initials: 'RI', color: 'from-violet-700 to-violet-900', bg: '#4c1d95',
    bio: 'Leading ROUTER since 2023. Specializes in embedded systems and microcontroller programming.',
    achievements: ['Robocon Champion', 'Arduino Expert', 'IEEE Student'],
  },
  {
    name: 'Nusrat Jahan', role: 'Vice President', dept: 'ECE, 4th Year',
    initials: 'NJ', color: 'from-emerald-700 to-emerald-900', bg: '#064e3b',
    bio: 'Robotics team leader. Works on ROS2, SLAM navigation, and autonomous systems.',
    achievements: ['ROS2 Certified', 'Best Researcher 2024', '3 Patents Pending'],
  },
  {
    name: 'Farhan Hossain', role: 'Technical Lead', dept: 'ECE, 3rd Year',
    initials: 'FH', color: 'from-amber-700 to-amber-900', bg: '#78350f',
    bio: 'Telecom team lead. Expertise in 5G NR, SDR systems, and GNU Radio development.',
    achievements: ['5G Certified', 'Hackathon Winner', 'Published Author'],
  },
  {
    name: 'Sadia Islam', role: 'Research Lead', dept: 'ECE, 3rd Year',
    initials: 'SI', color: 'from-rose-700 to-rose-900', bg: '#881337',
    bio: 'Heads the AI/ML research team. Focused on edge AI, TensorFlow Lite deployments.',
    achievements: ['2 Publications', 'KU Best Project', 'TF Developer Cert'],
  },
  {
    name: 'Imran Hossain', role: 'Robotics Lead', dept: 'ECE, 3rd Year',
    initials: 'IH', color: 'from-cyan-700 to-cyan-900', bg: '#164e63',
    bio: 'Designs and builds competitive robots. Specialist in PID control and sensor fusion.',
    achievements: ['Line Follower Champ', 'PCB Designer', 'STM32 Expert'],
  },
  {
    name: 'Tania Akter', role: 'Events Manager', dept: 'ECE, 2nd Year',
    initials: 'TA', color: 'from-indigo-700 to-indigo-900', bg: '#312e81',
    bio: 'Organizes all club events and workshops. Coordinated Annual Fest 2024.',
    achievements: ['Annual Fest Organizer', '200+ Events', 'Community Builder'],
  },
  {
    name: 'Arif Hossain', role: 'Treasurer', dept: 'ECE, 2nd Year',
    initials: 'AH', color: 'from-teal-700 to-teal-900', bg: '#134e4a',
    bio: 'Manages club finances and sponsorships. Also active in IoT project development.',
    achievements: ['IoT Specialist', 'Budget Manager', 'ESP32 Developer'],
  },
];

function MemberCard({ member, index }) {
  const [ref, visible] = useScrollReveal();

  return (
    <div ref={ref}
      className={`group bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden card-hover reveal ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 70}ms` }}>

      {/* Photo area — large gradient portrait */}
      <div className={`relative h-52 bg-gradient-to-br ${member.color} flex items-center justify-center overflow-hidden`}>
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, white 1px, transparent 1px), radial-gradient(circle at 70% 80%, white 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        {/* Large initials as photo placeholder */}
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="w-28 h-28 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/30 flex items-center justify-center">
            <span className="font-heading text-5xl font-bold text-white">{member.initials}</span>
          </div>
        </div>
        {/* Role ribbon */}
        <div className="absolute bottom-0 left-0 right-0 px-4 py-2 bg-black/30 backdrop-blur-sm text-center">
          <span className="text-white text-xs font-bold uppercase tracking-wider">{member.role}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white leading-tight">{member.name}</h3>
        <p className="text-blue-600 dark:text-blue-400 text-xs font-semibold mt-0.5 mb-2">{member.dept}</p>
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">{member.bio}</p>

        {/* Achievements */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {member.achievements.map(a => (
            <span key={a} className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full">{a}</span>
          ))}
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-2 pt-3 border-t border-gray-100 dark:border-gray-800">
          {[
            { Icon: Github, color: 'hover:text-gray-800 dark:hover:text-white', label: 'GitHub' },
            { Icon: Linkedin, color: 'hover:text-blue-600', label: 'LinkedIn' },
            { Icon: Mail, color: 'hover:text-red-500', label: 'Email' },
          ].map(({ Icon, color, label }) => (
            <button key={label} title={label}
              className={`w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 dark:text-gray-600 ${color} transition-colors hover:bg-gray-50 dark:hover:bg-gray-800`}>
              <Icon size={15} />
            </button>
          ))}
          <button className="ml-auto text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 font-medium">
            Profile <ExternalLink size={11} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Team() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="team" className="py-16 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-12 reveal ${visible ? 'visible' : ''}`}>
          <span className="text-blue-700 text-sm font-semibold tracking-widest uppercase">The People</span>
          <h2 className="section-title mt-2">Meet the Team</h2>
          <p className="section-subtitle">The dedicated members driving ROUTER's mission forward.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {team.map((member, i) => <MemberCard key={member.name} member={member} index={i} />)}
        </div>
      </div>
    </section>
  );
}
