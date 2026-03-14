import { Trophy, Calendar, Users } from 'lucide-react';
const myComps = [];
export default function MyCompetitions() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white mb-6">My Competitions</h1>
      {myComps.length === 0 ? (
        <div className="text-center py-16 text-gray-400"><Trophy size={40} className="mx-auto mb-3 opacity-30" />No competition registrations yet. <a href="/#competitions" className="text-blue-600 hover:underline ml-1">Browse competitions →</a></div>
      ) : null}
    </div>
  );
}
