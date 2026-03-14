import { useScrollReveal } from '../hooks/useScrollReveal';

const activities = [
  { icon:'🤖', title:'Robotics', desc:'Autonomous robots, line followers, maze solvers, and battle bots. Hardware and software combined.', color:'from-blue-600 to-blue-800', tags:['Arduino','ROS2','STM32','PID'] },
  { icon:'💡', title:'Embedded Systems', desc:'PCB design, firmware development, FPGA programming, and IoT device prototyping.', color:'from-emerald-600 to-emerald-800', tags:['ESP32','Altium','RTOS','C/C++'] },
  { icon:'💻', title:'Programming', desc:'Algorithms, competitive programming, backend APIs, and AI model development.', color:'from-violet-600 to-violet-800', tags:['Python','Java','LeetCode','ML'] },
  { icon:'📡', title:'Telecommunications', desc:'SDR experiments, 5G fundamentals, signal processing, and RF circuit design.', color:'from-amber-600 to-amber-800', tags:['GNU Radio','RTL-SDR','MATLAB','5G NR'] },
  { icon:'🔬', title:'Research', desc:'Collaborative research with faculty on AI, signal processing, and smart systems.', color:'from-rose-600 to-rose-800', tags:['IEEE','Publications','Sensors','AI/ML'] },
  { icon:'🏆', title:'Competitions', desc:'National hackathons, Robocon, inter-university challenges, and innovation showcases.', color:'from-cyan-600 to-cyan-800', tags:['KUET','Robocon','Hackathon','IEEE Xtreme'] },
];

export default function Activities() {
  const [titleRef, titleVisible] = useScrollReveal();

  return (
    <section id="activities" className="py-16 bg-gray-50 dark:bg-gray-900 dot-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={titleRef} className={`text-center mb-10 reveal ${titleVisible ? 'visible' : ''}`}>
          <span className="text-blue-700 text-sm font-semibold tracking-widest uppercase">What We Do</span>
          <h2 className="section-title mt-2">Technical Domains</h2>
          <p className="section-subtitle">Six specialized areas where ROUTER members learn, build, and compete.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {activities.map((a, i) => {
            const [ref, visible] = useScrollReveal();
            return (
              <div key={i} ref={ref}
                className={`group relative overflow-hidden bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 card-hover cursor-default reveal ${visible ? 'visible' : ''}`}
                style={{ transitionDelay: `${i * 80}ms` }}>
                {/* Gradient accent on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${a.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`} />

                <div className="relative z-10">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">{a.icon}</div>
                  <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white mb-2">{a.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">{a.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {a.tags.map(t => (
                      <span key={t} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-md font-medium">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
