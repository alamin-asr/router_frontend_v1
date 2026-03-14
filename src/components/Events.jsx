import { useState, useEffect } from 'react';
import { Calendar, MapPin, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const upcomingEvents = [
  {
    id: 1, title: 'National Robotics Championship 2025', dateLabel: 'March 25, 2025',
    eventDate: '2025-03-25', location: 'KU Engineering Building',
    description: 'Annual robotics challenge — autonomous navigation, object detection, and line-following. Teams from 12 universities compete for national title.',
    category: 'COMPETITION', color: 'from-blue-600 to-blue-800', icon: '🤖', result: null,
  },
  {
    id: 2, title: 'IoT & Smart Systems Workshop', dateLabel: 'April 5, 2025',
    eventDate: '2025-04-05', location: 'ECE Lab, Room 304',
    description: 'Hands-on workshop covering ESP32, MQTT protocol, cloud integration, and real-time data dashboards. Limited to 25 participants.',
    category: 'WORKSHOP', color: 'from-emerald-600 to-teal-800', icon: '📡', result: null,
  },
  {
    id: 3, title: 'ROUTER Tech Talk: AI in Telecom', dateLabel: 'April 14, 2025',
    eventDate: '2025-04-14', location: 'Seminar Hall, KU',
    description: 'Guest lecture by industry expert on AI and machine learning applications in 5G, signal processing, and network optimization.',
    category: 'SEMINAR', color: 'from-violet-600 to-purple-800', icon: '🧠', result: null,
  },
];

const pastEvents = [
  {
    id: 4, title: 'KUET Inter-University Hackathon', dateLabel: 'January 10, 2025',
    eventDate: '2025-01-10', location: 'KUET Campus',
    description: 'ROUTER Team NeuralNet secured 2nd place with an AI-powered city traffic management system. 48-hour hackathon, 32 teams.',
    category: 'COMPETITION', color: 'from-amber-600 to-orange-800', icon: '🏆', result: '🥈 2nd Place',
  },
  {
    id: 5, title: 'PCB Design Bootcamp', dateLabel: 'December 5, 2024',
    eventDate: '2024-12-05', location: 'ECE Lab',
    description: 'Intensive 2-day bootcamp on Altium Designer and PCB manufacturing. Participants designed and ordered real circuit boards.',
    category: 'WORKSHOP', color: 'from-rose-600 to-pink-800', icon: '🔧', result: '30 Graduates',
  },
  {
    id: 6, title: 'ROUTER Annual Fest 2024', dateLabel: 'November 18, 2024',
    eventDate: '2024-11-18', location: 'KU Central Field',
    description: 'Biggest ROUTER event — 20+ student projects showcased, alumni talks, mini drone racing. 200+ attendees, 5 industry sponsors.',
    category: 'FEST', color: 'from-cyan-600 to-blue-800', icon: '🎉', result: '200+ Attendees',
  },
];

const catStyles = {
  COMPETITION: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  WORKSHOP: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  SEMINAR: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  FEST: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
};

function Countdown({ dateStr }) {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  const [expired, setExpired] = useState(false);
  useEffect(() => {
    const tick = () => {
      const diff = new Date(dateStr) - new Date();
      if (diff <= 0) { setExpired(true); return; }
      setT({ d: Math.floor(diff / 86400000), h: Math.floor((diff % 86400000) / 3600000), m: Math.floor((diff % 3600000) / 60000), s: Math.floor((diff % 60000) / 1000) });
    };
    tick(); const iv = setInterval(tick, 1000); return () => clearInterval(iv);
  }, [dateStr]);
  if (expired) return <div className="text-xs text-white/50 italic flex items-center gap-1"><Clock size={11} />Starting soon</div>;
  return (
    <div className="flex gap-2">
      {[['d', t.d], ['h', t.h], ['m', t.m], ['s', t.s]].map(([l, v]) => (
        <div key={l} className="flex flex-col items-center bg-white/10 backdrop-blur-sm rounded-lg px-2.5 py-1.5 min-w-[40px]">
          <span className="font-heading text-base font-bold text-white tabular-nums">{String(v).padStart(2, '0')}</span>
          <span className="text-[9px] text-blue-200 uppercase">{l}</span>
        </div>
      ))}
    </div>
  );
}

// Timeline-style event card (alternating left/right like club history)
function TimelineEvent({ event, index, past }) {
  const [ref, visible] = useScrollReveal();
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className={`relative flex items-stretch gap-0 mb-6 reveal ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 100}ms` }}>

      {/* Left side */}
      <div className={`flex-1 ${isLeft ? 'pr-8' : 'pl-8 order-last'}`}>
        {isLeft ? (
          <EventCard event={event} past={past} />
        ) : (
          <div className="h-full flex items-center justify-end">
            <DateBadge event={event} past={past} align="right" />
          </div>
        )}
      </div>

      {/* Center dot + line */}
      <div className="flex flex-col items-center flex-shrink-0 w-12">
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${event.color} flex items-center justify-center text-2xl shadow-lg z-10 flex-shrink-0`}>
          {event.icon}
        </div>
        <div className="w-0.5 flex-1 bg-gray-200 dark:bg-gray-700 mt-2" />
      </div>

      {/* Right side */}
      <div className={`flex-1 ${isLeft ? 'pl-8' : 'pr-8'}`}>
        {!isLeft ? (
          <EventCard event={event} past={past} />
        ) : (
          <div className="h-full flex items-center">
            <DateBadge event={event} past={past} align="left" />
          </div>
        )}
      </div>
    </div>
  );
}

function DateBadge({ event, past, align }) {
  return (
    <div className={`${align === 'right' ? 'text-right' : 'text-left'}`}>
      <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600 dark:text-gray-400">
        <Calendar size={14} className="text-blue-500" />
        {event.dateLabel}
      </div>
      {event.location && (
        <div className={`flex items-center gap-1 text-xs text-gray-400 mt-1 ${align === 'right' ? 'justify-end' : ''}`}>
          <MapPin size={11} className="text-blue-400" />{event.location}
        </div>
      )}
      {past && event.result && (
        <div className="mt-2 inline-block text-sm font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-3 py-1 rounded-full">
          {event.result}
        </div>
      )}
    </div>
  );
}

function EventCard({ event, past }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl shadow-md group`}>
      {/* Gradient header */}
      <div className={`bg-gradient-to-br ${event.color} p-5`}>
        <div className="flex items-start justify-between mb-3">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm`}>
            {event.category}
          </span>
          {past && event.result && (
            <span className="text-xs font-bold bg-yellow-400/90 text-yellow-900 px-2.5 py-1 rounded-full">{event.result}</span>
          )}
          {!past && <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse mt-1" />}
        </div>
        <h3 className="font-heading text-xl font-bold text-white leading-tight mb-1">{event.title}</h3>
        {!past && <Countdown dateStr={event.eventDate} />}
      </div>
      {/* Body */}
      <div className="bg-white dark:bg-gray-900 p-5 border border-t-0 border-gray-100 dark:border-gray-800 rounded-b-2xl">
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{event.description}</p>
        <div className="flex flex-wrap items-center gap-3 mt-4 text-xs text-gray-400">
          <span className="flex items-center gap-1"><Calendar size={11} className="text-blue-500" />{event.dateLabel}</span>
          {event.location && <span className="flex items-center gap-1"><MapPin size={11} className="text-blue-500" />{event.location}</span>}
        </div>
      </div>
    </div>
  );
}

// Mobile simple card (no alternating on mobile)
function MobileEventCard({ event, past }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
      <EventCard event={event} past={past} />
    </div>
  );
}

// Calendar widget
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS_SHORT = ['S','M','T','W','T','F','S'];
const ALL_EVENTS = [...upcomingEvents, ...pastEvents];

function CalendarView() {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selected, setSelected] = useState(null);
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const eventsByDay = {};
  ALL_EVENTS.forEach(e => {
    const d = new Date(e.eventDate);
    if (d.getMonth() === month && d.getFullYear() === year) {
      const day = d.getDate();
      if (!eventsByDay[day]) eventsByDay[day] = [];
      eventsByDay[day].push(e);
    }
  });
  const prev = () => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); };
  const next = () => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">{MONTHS[month]} {year}</h3>
        <div className="flex gap-1">
          <button onClick={prev} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"><ChevronLeft size={16} /></button>
          <button onClick={next} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"><ChevronRight size={16} /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAYS_SHORT.map(d => <div key={d} className="text-center text-xs text-gray-400 font-medium py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array(firstDay).fill(null).map((_, i) => <div key={`e${i}`} />)}
        {Array(daysInMonth).fill(null).map((_, i) => {
          const day = i + 1;
          const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
          const evts = eventsByDay[day];
          return (
            <button key={day} onClick={() => setSelected(evts || null)}
              className={`aspect-square flex flex-col items-center justify-center text-xs rounded-xl font-medium transition-all relative ${
                isToday ? 'bg-blue-700 text-white shadow-md' :
                evts ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 font-bold' :
                'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}>
              {day}
              {evts && !isToday && <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-blue-500" />}
            </button>
          );
        })}
      </div>
      {selected && (
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 space-y-2">
          {selected.map(e => (
            <div key={e.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${e.color} flex items-center justify-center text-base flex-shrink-0`}>{e.icon}</div>
              <div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">{e.title}</div>
                <div className="text-xs text-gray-400 mt-0.5">{e.location}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Events() {
  const [view, setView] = useState('timeline');
  const [ref, visible] = useScrollReveal();

  return (
    <section id="events" className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-10 reveal ${visible ? 'visible' : ''}`}>
          <span className="text-blue-700 text-sm font-semibold tracking-widest uppercase">What's Happening</span>
          <h2 className="section-title mt-2">Events</h2>
          <p className="section-subtitle mb-4">Competitions, workshops, and seminars — past and upcoming.</p>
          <div className="inline-flex bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-1">
            {[['timeline', 'Timeline'], ['calendar', 'Calendar']].map(([v, l]) => (
              <button key={v} onClick={() => setView(v)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${view === v ? 'bg-blue-700 text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}>
                {l}
              </button>
            ))}
          </div>
        </div>

        {view === 'calendar' ? (
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <CalendarView />
            <div className="space-y-3">
              <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white">All Events</h3>
              {ALL_EVENTS.map((e, i) => (
                <div key={e.id} className="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-700 transition-colors cursor-default">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${e.color} flex items-center justify-center text-xl flex-shrink-0 shadow-sm`}>{e.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 dark:text-white text-sm leading-snug truncate">{e.title}</div>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-400">
                      <Calendar size={10} className="text-blue-500" />{e.dateLabel}
                      {e.result && <span className="text-amber-600 dark:text-amber-400 font-semibold">{e.result}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Upcoming — timeline style */}
            <div className="mb-14">
              <div className="flex items-center gap-3 mb-8">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                <h3 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Upcoming Events</h3>
              </div>
              {/* Desktop timeline (alternating) */}
              <div className="hidden md:block">
                {upcomingEvents.map((e, i) => <TimelineEvent key={e.id} event={e} index={i} past={false} />)}
              </div>
              {/* Mobile stacked */}
              <div className="md:hidden space-y-4">
                {upcomingEvents.map(e => <MobileEventCard key={e.id} event={e} past={false} />)}
              </div>
            </div>

            {/* Past events — timeline style */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-2.5 h-2.5 bg-gray-400 rounded-full" />
                <h3 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Past Events</h3>
              </div>
              <div className="hidden md:block">
                {pastEvents.map((e, i) => <TimelineEvent key={e.id} event={e} index={i} past={true} />)}
              </div>
              <div className="md:hidden space-y-4">
                {pastEvents.map(e => <MobileEventCard key={e.id} event={e} past={true} />)}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
