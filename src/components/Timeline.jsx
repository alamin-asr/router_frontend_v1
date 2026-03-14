import { useScrollReveal } from '../hooks/useScrollReveal';

const milestones = [
  { year:'2019', title:'ROUTER Founded', desc:'Club established under ECE Discipline, Khulna University with 12 founding members.', color:'bg-blue-600', tag:'Milestone' },
  { year:'2020', title:'First Workshop Series', desc:'Launched Arduino & Embedded Systems bootcamp — 40+ participants from 3 departments.', color:'bg-emerald-600', tag:'Workshop' },
  { year:'2021', title:'National Robotics Win', desc:'Won 1st place at KUET Robocon — line follower robot category. First national title.', color:'bg-amber-600', tag:'Achievement' },
  { year:'2022', title:'Research Lab Partnership', desc:'Signed MOU with ECE Faculty Lab for exclusive access to hardware resources and mentorship.', color:'bg-violet-600', tag:'Partnership' },
  { year:'2023', title:'100+ Members Milestone', desc:'ROUTER grew past 100 active members. Restructured into 6 specialized technical teams.', color:'bg-rose-600', tag:'Milestone' },
  { year:'2024', title:'Annual Fest & Hackathon', desc:'Hosted first-ever ROUTER Annual Fest — 20+ projects, 200+ attendees, 5 industry sponsors.', color:'bg-cyan-600', tag:'Event' },
  { year:'2025', title:'Inter-University Championship', desc:'ROUTER teams competed in 4 national competitions, securing 2 gold and 1 silver medals.', color:'bg-blue-700', tag:'Achievement' },
];

export default function Timeline() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="timeline" className="py-24 bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-16 reveal ${visible ? 'visible' : ''}`}>
          <span className="text-blue-700 text-sm font-semibold tracking-widest uppercase">Our Journey</span>
          <h2 className="section-title mt-2">Club History</h2>
          <p className="section-subtitle">From a small group of enthusiasts to a nationally recognized engineering club.</p>
        </div>

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 sm:-translate-x-px" />

          <div className="space-y-8">
            {milestones.map((m, i) => {
              const [mRef, mVisible] = useScrollReveal();
              const isLeft = i % 2 === 0;
              return (
                <div key={i} ref={mRef}
                  className={`relative flex items-start gap-6 sm:gap-0 ${isLeft ? 'sm:flex-row' : 'sm:flex-row-reverse'} reveal ${mVisible ? 'visible' : ''} delay-${Math.min(i*100, 500)}`}>
                  {/* Dot */}
                  <div className={`absolute left-4 sm:left-1/2 sm:-translate-x-1/2 w-4 h-4 rounded-full border-2 border-white dark:border-gray-950 ${m.color} z-10 mt-1`} />

                  {/* Spacer (desktop) */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Card */}
                  <div className={`flex-1 ml-12 sm:ml-0 ${isLeft ? 'sm:pr-10' : 'sm:pl-10'} sm:w-1/2`}>
                    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5 card-hover">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-heading text-lg font-bold text-blue-700 dark:text-blue-400">{m.year}</span>
                        <span className={`badge text-xs ${m.color.replace('bg-','bg-').replace('600','100')} text-gray-700 dark:bg-gray-700 dark:text-gray-300`}>{m.tag}</span>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white mb-1">{m.title}</h3>
                      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
