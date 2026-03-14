// ─── Central mock data store with localStorage persistence ───────────────────

const KEYS = {
  USERS: 'router_users',
  SLIDES: 'router_slides',
  COMPETITIONS: 'router_competitions',
  COMP_REGISTRATIONS: 'router_comp_regs',
  WORKSHOPS: 'router_workshops',
  WORKSHOP_REGS: 'router_workshop_regs',
  EVENTS: 'router_events',
  ANNOUNCEMENTS: 'router_announcements',
  RESULTS: 'router_results',
  GALLERY: 'router_gallery',
};

// ── Default data ──────────────────────────────────────────────────────────────

const DEFAULT_USERS = [
  { id:1, name:'Admin User', email:'admin@router.ku.ac.bd', password:'admin123', role:'ADMIN', department:'ECE', batch:'Faculty', phone:'01700000001', bio:'Club Administrator', avatarUrl:null, emailVerified:true, joinDate:'2023-01-01', isActive:true },
  { id:2, name:'Arif Hossain', email:'arif@ku.ac.bd', password:'member123', role:'MEMBER', department:'ECE', batch:'3rd Year', phone:'01700000002', bio:'Robotics enthusiast.', avatarUrl:null, emailVerified:true, joinDate:'2023-06-15', isActive:true },
  { id:3, name:'Rahim Uddin', email:'rahim@gmail.com', password:'student123', role:'STUDENT', department:'CSE', university:'KUET', phone:'01800000003', bio:'Interested in robotics competitions.', avatarUrl:null, emailVerified:true, joinDate:'2024-01-10', isActive:true },
];

const DEFAULT_SLIDES = [
  { id:1, title:'KUET Robocon 2024', subtitle:'1st Place — Line Following Category', tag:'🏆 National Champions', gradient:'from-blue-900 via-blue-800 to-indigo-900', icon:'🤖', year:'2024', active:true, order:1 },
  { id:2, title:'ROUTER Annual Fest 2024', subtitle:'200+ Attendees · 20+ Projects · 5 Sponsors', tag:'🎉 Biggest Event Yet', gradient:'from-violet-900 via-purple-800 to-blue-900', icon:'🎓', year:'2024', active:true, order:2 },
  { id:3, title:'IoT Workshop Series', subtitle:'ESP32, MQTT, Cloud Integration — 40 Participants', tag:'📡 Hands-on Learning', gradient:'from-emerald-900 via-teal-800 to-cyan-900', icon:'💡', year:'2025', active:true, order:3 },
  { id:4, title:'Drone Swarm Research', subtitle:'Multi-drone ESP-NOW formation — Published Research', tag:'🚁 Research Project', gradient:'from-rose-900 via-red-800 to-orange-900', icon:'🚁', year:'2025', active:true, order:4 },
  { id:5, title:'PCB Design Bootcamp', subtitle:'Altium Designer · 2-Day Intensive · 30 Students', tag:'🔧 Skill Building', gradient:'from-amber-900 via-yellow-800 to-orange-900', icon:'⚡', year:'2024', active:true, order:5 },
];

const DEFAULT_COMPETITIONS = [
  { id:1, title:'ROUTER Robo-Rumble 2025', description:'Annual robotics championship across four categories. Open to all universities.', dateLabel:'May 28, 2025', compDate:'2025-05-28', teamSize:'2-4 members', maxParticipants:80, prize:'BDT 50,000', deadline:'May 10, 2025', deadlineDate:'2025-05-10', categories:['Line Follower','Maze Solver','Battle Bot','Drone Racing'], rules:'Teams must register before the deadline. All robots must pass safety inspection.', isActive:true, createdAt:'2025-03-01', status:'OPEN' },
  { id:2, title:'ECE Innovation Showcase', description:'Showcase your ECE project and compete for the best innovation award.', dateLabel:'June 5, 2025', compDate:'2025-06-05', teamSize:'1-3 members', maxParticipants:60, prize:'BDT 30,000', deadline:'May 20, 2025', deadlineDate:'2025-05-20', categories:['IoT','AI/ML','Telecom','Green Energy'], rules:'Projects must be original. Submit a 2-page abstract with your registration.', isActive:true, createdAt:'2025-03-05', status:'OPEN' },
];

const DEFAULT_WORKSHOPS = [
  { id:1, title:'Arduino & Embedded Systems Fundamentals', instructor:'Md. Rafiqul Islam', instructorRole:'Technical Lead', dateLabel:'April 8–10, 2025', startDate:'2025-04-08', duration:'3 Days', level:'BEGINNER', description:'Learn microcontroller programming, GPIO, and sensor interfacing.', totalSeats:25, isActive:true },
  { id:2, title:'ROS2 & Autonomous Robotics', instructor:'Nusrat Jahan', instructorRole:'Robotics Lead', dateLabel:'April 20–22, 2025', startDate:'2025-04-20', duration:'3 Days', level:'INTERMEDIATE', description:'Hands-on ROS2, URDF modelling, SLAM, and navigation stack.', totalSeats:20, isActive:true },
  { id:3, title:'Python for Signal Processing', instructor:'Dr. Anisur Rahman', instructorRole:'Faculty Advisor', dateLabel:'May 3–5, 2025', startDate:'2025-05-03', duration:'3 Days', level:'INTERMEDIATE', description:'NumPy, SciPy — FFT, filters, spectrogram analysis.', totalSeats:30, isActive:true },
  { id:4, title:'5G Networks & SDR Basics', instructor:'Farhan Hossain', instructorRole:'Telecom Lead', dateLabel:'May 15, 2025', startDate:'2025-05-15', duration:'1 Day', level:'ADVANCED', description:'5G NR architecture and SDR using GNU Radio.', totalSeats:20, isActive:true },
];

const DEFAULT_WORKSHOP_REGS = [
  { id:1, workshopId:1, userId:2, userName:'Arif Hossain', userEmail:'arif@ku.ac.bd', userDept:'ECE', experienceLevel:'BEGINNER', status:'CONFIRMED', registeredAt:'2025-03-10T10:00:00Z' },
];

const DEFAULT_COMP_REGS = [
  { id:1, competitionId:1, userId:3, userName:'Rahim Uddin', userEmail:'rahim@gmail.com', userUniversity:'KUET', teamName:'Team Alpha', leaderName:'Rahim Uddin', leaderEmail:'rahim@gmail.com', phone:'01800000003', category:'Line Follower', teamMembers:['Karim Ahmed'], status:'PENDING', registeredAt:'2025-03-12T09:00:00Z' },
];

const DEFAULT_EVENTS = [
  { id:1, title:'National Robotics Championship 2025', dateLabel:'March 25, 2025', eventDate:'2025-03-25', location:'KU Engineering Building', description:'Annual robotics challenge — autonomous navigation, object detection, and line-following.', category:'COMPETITION', isUpcoming:true, color:'from-blue-600 to-blue-800', icon:'🤖' },
  { id:2, title:'IoT & Smart Systems Workshop', dateLabel:'April 5, 2025', eventDate:'2025-04-05', location:'ECE Lab, Room 304', description:'Hands-on workshop covering ESP32, MQTT protocol, and cloud integration.', category:'WORKSHOP', isUpcoming:true, color:'from-emerald-600 to-teal-800', icon:'📡' },
  { id:3, title:'ROUTER Tech Talk: AI in Telecom', dateLabel:'April 14, 2025', eventDate:'2025-04-14', location:'Seminar Hall, KU', description:'Guest lecture on AI and ML in modern telecommunications.', category:'SEMINAR', isUpcoming:true, color:'from-violet-600 to-purple-800', icon:'🧠' },
  { id:4, title:'KUET Inter-University Hackathon', dateLabel:'January 10, 2025', eventDate:'2025-01-10', location:'KUET Campus', description:'ROUTER secured 2nd place with an AI-powered traffic management system.', category:'COMPETITION', isUpcoming:false, color:'from-amber-600 to-orange-800', icon:'🏆', result:'🥈 2nd Place' },
  { id:5, title:'PCB Design Bootcamp', dateLabel:'December 5, 2024', eventDate:'2024-12-05', location:'ECE Lab', description:'Intensive 2-day bootcamp on Altium Designer.', category:'WORKSHOP', isUpcoming:false, color:'from-rose-600 to-pink-800', icon:'🔧', result:'30 Graduates' },
  { id:6, title:'ROUTER Annual Fest 2024', dateLabel:'November 18, 2024', eventDate:'2024-11-18', location:'KU Central Field', description:'20+ student projects, alumni talks, and drone racing.', category:'FEST', isUpcoming:false, color:'from-cyan-600 to-blue-800', icon:'🎉', result:'200+ Attendees' },
];

const DEFAULT_ANNOUNCEMENTS = [
  { id:1, title:'Workshop Registration Open – Arduino Fundamentals', body:'Registration is now open for Arduino & Embedded Systems (April 8–10). Only 8 seats remaining!', priority:'HIGH', audience:'ALL', isActive:true, createdAt:'2025-03-25T10:00:00Z' },
  { id:2, title:'Robo-Rumble 2025 – Team Registration', body:'Submit team registration before May 10. Prize pool of BDT 50,000 across four categories.', priority:'HIGH', audience:'ALL', isActive:true, createdAt:'2025-03-22T14:00:00Z' },
  { id:3, title:'General Meeting – March 30', body:'Monthly general meeting on March 30 at 4:00 PM in ECE Seminar Hall.', priority:'MEDIUM', audience:'MEMBER', isActive:true, createdAt:'2025-03-20T09:00:00Z' },
  { id:4, title:'New Project Submission Portal Live', body:'Submit your semester projects for the Annual Showcase. Deadline: April 25, 2025.', priority:'LOW', audience:'ALL', isActive:true, createdAt:'2025-03-18T11:00:00Z' },
];

const DEFAULT_RESULTS = [];

// ── Store helpers ─────────────────────────────────────────────────────────────

function load(key, def) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; }
  catch { return def; }
}
function save(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

export const store = {
  // Users
  getUsers: () => load(KEYS.USERS, DEFAULT_USERS),
  saveUsers: (v) => save(KEYS.USERS, v),

  // Slides
  getSlides: () => load(KEYS.SLIDES, DEFAULT_SLIDES),
  saveSlides: (v) => save(KEYS.SLIDES, v),

  // Competitions
  getCompetitions: () => load(KEYS.COMPETITIONS, DEFAULT_COMPETITIONS),
  saveCompetitions: (v) => save(KEYS.COMPETITIONS, v),

  // Competition registrations
  getCompRegs: () => load(KEYS.COMP_REGISTRATIONS, DEFAULT_COMP_REGS),
  saveCompRegs: (v) => save(KEYS.COMP_REGISTRATIONS, v),

  // Workshops
  getWorkshops: () => load(KEYS.WORKSHOPS, DEFAULT_WORKSHOPS),
  saveWorkshops: (v) => save(KEYS.WORKSHOPS, v),

  // Workshop registrations
  getWorkshopRegs: () => load(KEYS.WORKSHOP_REGS, DEFAULT_WORKSHOP_REGS),
  saveWorkshopRegs: (v) => save(KEYS.WORKSHOP_REGS, v),

  // Events
  getEvents: () => load(KEYS.EVENTS, DEFAULT_EVENTS),
  saveEvents: (v) => save(KEYS.EVENTS, v),

  // Announcements
  getAnnouncements: () => load(KEYS.ANNOUNCEMENTS, DEFAULT_ANNOUNCEMENTS),
  saveAnnouncements: (v) => save(KEYS.ANNOUNCEMENTS, v),

  // Results
  getResults: () => load(KEYS.RESULTS, DEFAULT_RESULTS),
  saveResults: (v) => save(KEYS.RESULTS, v),

  nextId: (arr) => arr.length > 0 ? Math.max(...arr.map(x => x.id)) + 1 : 1,
};
