import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Trophy, Code2, Github, ExternalLink } from 'lucide-react';

const projects = [
  { id:1, title:'Autonomous Line Following Robot', team:'Team RoboTrace', category:'Robotics', year:'2024', description:'PID-controlled line follower using IR sensors and STM32 microcontroller.', techStack:['STM32','PID Control','IR Sensors','C++'], achievement:'1st Place – KUET Robocon 2024', featured:true },
  { id:2, title:'Smart Campus Energy Monitor', team:'Team GreenGrid', category:'IoT', year:'2024', description:'Real-time energy monitoring dashboard for KU campus using ESP32 and cloud analytics.', techStack:['ESP32','MQTT','Node-RED','InfluxDB'], achievement:'Best IoT Project – ROUTER Annual Fest 2024', featured:true },
  { id:3, title:'AI-Based Traffic Flow Predictor', team:'Team NeuralNet', category:'AI / ML', year:'2025', description:'LSTM-based model predicting city traffic patterns, deployed as a REST API.', techStack:['Python','TensorFlow','FastAPI','Docker'], achievement:'2nd Place – KUET Hackathon 2025', featured:true },
  { id:4, title:'Software-Defined Radio Receiver', team:'Team SpectraSense', category:'Telecom', year:'2024', description:'RTL-SDR based FM/AM receiver with real-time spectrum display.', techStack:['GNU Radio','RTL-SDR','Python','Qt'], achievement:'Best Telecom Project – ECE Showcase 2024', featured:false },
  { id:5, title:'Drone Swarm Coordination', team:'Team AeroByte', category:'Robotics', year:'2025', description:'Multi-drone formation flying using ESP-NOW protocol and swarm algorithms.', techStack:['ESP32','ESP-NOW','PX4','MAVLink'], achievement:'Ongoing Research Project', featured:false },
  { id:6, title:'ECG Signal Classification', team:'Team BioSignal', category:'Embedded + AI', year:'2025', description:'Portable ECG monitor with edge-AI arrhythmia classification on Raspberry Pi.', techStack:['Raspberry Pi','AD8232','TFLite','C'], achievement:'Published – KU Research Journal', featured:false },
];

const catColors = {
  Robotics:'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  IoT:'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  'AI / ML':'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  Telecom:'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  'Embedded + AI':'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
};

const bgGradients = [
  'from-blue-700 to-blue-900', 'from-emerald-700 to-emerald-900',
  'from-violet-700 to-violet-900', 'from-amber-700 to-amber-900',
  'from-rose-700 to-rose-900', 'from-cyan-700 to-cyan-900',
];

function FlipCard({ project, index, delay }) {
  const [ref, visible] = useScrollReveal();
  const grad = bgGradients[index % bgGradients.length];

  return (
    <div ref={ref} className={`reveal h-72 flip-card ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      <div className="flip-inner w-full h-full">
        {/* Front */}
        <div className="flip-front absolute inset-0 card card-hover flex flex-col gap-3">
          <div className="flex items-start justify-between">
            <span className={`badge text-xs ${catColors[project.category] || 'bg-gray-100 text-gray-600'}`}>{project.category}</span>
            <span className="text-xs text-gray-400">{project.year}</span>
          </div>
          <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white leading-tight">{project.title}</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed flex-1">{project.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0,3).map(t => (
              <span key={t} className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs rounded-md font-medium">
                <Code2 size={9} />{t}
              </span>
            ))}
            {project.techStack.length > 3 && <span className="text-xs text-gray-400">+{project.techStack.length-3}</span>}
          </div>
          <div className="text-xs text-gray-400 italic">Hover to see details →</div>
        </div>

        {/* Back */}
        <div className={`flip-back absolute inset-0 bg-gradient-to-br ${grad} rounded-xl p-6 flex flex-col gap-4`}>
          <h3 className="font-heading text-lg font-bold text-white leading-tight">{project.title}</h3>
          <div>
            <div className="text-blue-200 text-xs font-semibold mb-1.5 uppercase tracking-wider">Tech Stack</div>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map(t => (
                <span key={t} className="px-2 py-0.5 bg-white/10 text-white text-xs rounded-md font-medium border border-white/20">{t}</span>
              ))}
            </div>
          </div>
          <div>
            <div className="text-blue-200 text-xs font-semibold mb-1.5 uppercase tracking-wider">Team</div>
            <div className="text-white text-sm font-medium">{project.team}</div>
          </div>
          {project.achievement && (
            <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2 mt-auto">
              <Trophy size={14} className="text-yellow-300 flex-shrink-0" />
              <span className="text-white text-xs">{project.achievement}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [ref, visible] = useScrollReveal();
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-16 bg-gray-50 dark:bg-gray-900 dot-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-8 reveal ${visible ? 'visible' : ''}`}>
          <span className="text-blue-700 text-sm font-semibold tracking-widest uppercase">What We've Built</span>
          <h2 className="section-title mt-2">Project Showcase</h2>
          <p className="section-subtitle">Hover any card to reveal tech stack and team details.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(c => (
            <button key={c} onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === c
                  ? 'bg-blue-700 text-white'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-blue-300 hover:text-blue-700'
              }`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => <FlipCard key={p.id} project={p} index={i} delay={i * 80} />)}
        </div>
      </div>
    </section>
  );
}
