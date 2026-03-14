import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Github, Linkedin, Facebook, Twitter, ArrowUp } from 'lucide-react';

const sections = [
  { title:'Explore', links:[
    { label:'About', href:'#about' },
    { label:'Activities', href:'#activities' },
    { label:'Events', href:'#events' },
    { label:'Workshops', href:'#workshops' },
    { label:'Projects', href:'#projects' },
    { label:'Team', href:'#team' },
  ]},
  { title:'Members', links:[
    { label:'Sign In', href:'/login' },
    { label:'Register', href:'/register' },
    { label:'Dashboard', href:'/dashboard' },
    { label:'Gallery', href:'#gallery' },
  ]},
];

const socials = [
  { icon: Facebook, href:'#', label:'Facebook' },
  { icon: Linkedin, href:'#', label:'LinkedIn' },
  { icon: Github, href:'#', label:'GitHub' },
  { icon: Twitter, href:'#', label:'Twitter' },
];

export default function Footer() {
  const scrollTo = (href) => {
    if (href.startsWith('#')) document.querySelector(href)?.scrollIntoView({ behavior:'smooth' });
  };
  const scrollTop = () => window.scrollTo({ top:0, behavior:'smooth' });

  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="font-heading text-2xl font-bold text-white tracking-widest mb-3">ROUTER</div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              ECE Student Technology Club · Khulna University, Bangladesh.
              Innovating at the intersection of robotics, telecom, and AI.
            </p>
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href}
                  className="w-9 h-9 bg-gray-800 hover:bg-blue-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
                  aria-label={label}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav sections */}
          {sections.map(s => (
            <div key={s.title}>
              <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">{s.title}</h4>
              <ul className="space-y-2.5">
                {s.links.map(l => (
                  <li key={l.label}>
                    {l.href.startsWith('#')
                      ? <button onClick={() => scrollTo(l.href)} className="text-gray-400 hover:text-white text-sm transition-colors">{l.label}</button>
                      : <Link to={l.href} className="text-gray-400 hover:text-white text-sm transition-colors">{l.label}</Link>}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contact</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-2.5"><MapPin size={15} className="text-blue-500 flex-shrink-0 mt-0.5" />ECE Discipline, Khulna University, Khulna-9208, Bangladesh</div>
              <div className="flex items-center gap-2.5"><Mail size={14} className="text-blue-500 flex-shrink-0" />router@ku.ac.bd</div>
              <div className="flex items-center gap-2.5"><Phone size={14} className="text-blue-500 flex-shrink-0" />+880 1700-000001</div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} ROUTER Club · Khulna University. All rights reserved.</p>
          <button onClick={scrollTop}
            className="flex items-center gap-1.5 text-gray-400 hover:text-white text-sm transition-colors group">
            Back to top <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
