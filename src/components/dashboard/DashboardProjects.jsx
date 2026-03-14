import { FolderKanban, Code2, Trophy } from 'lucide-react';
const projects = [
  { id:1, title:'AI-Based Traffic Flow Predictor', team:'Team NeuralNet', category:'AI / ML', year:'2025', techStack:['Python','TensorFlow','FastAPI'], achievement:'2nd Place – KUET Hackathon 2025' },
  { id:2, title:'Autonomous Line Following Robot', team:'Team RoboTrace', category:'Robotics', year:'2024', techStack:['STM32','PID','C++'], achievement:'1st Place – KUET Robocon 2024' },
];
export default function DashboardProjects() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white mb-6">Club Projects</h1>
      <div className="grid sm:grid-cols-2 gap-4">
        {projects.map(p => (
          <div key={p.id} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5">
            <div className="flex items-start justify-between mb-2">
              <span className="badge bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 text-xs">{p.category}</span>
              <span className="text-xs text-gray-400">{p.year}</span>
            </div>
            <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white mb-1">{p.title}</h3>
            <p className="text-xs text-gray-400 mb-3">{p.team}</p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {p.techStack.map(t => <span key={t} className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs rounded-md"><Code2 size={9} />{t}</span>)}
            </div>
            {p.achievement && <div className="flex items-center gap-1.5 text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 rounded-lg px-3 py-1.5"><Trophy size={11} />{p.achievement}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
