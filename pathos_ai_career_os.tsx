import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Compass,
  Sparkles,
  CheckCircle2,
  Circle,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Bookmark,
  Calendar,
  Clock,
  Award,
  Layers,
  Bot,
  Send,
  RotateCcw,
  UserCheck,
  Zap,
  GitBranch,
  Target,
  X,
  MessageSquare,
  Check,
  Loader2,
  GraduationCap,
  Briefcase,
  Code,
  Lightbulb,
  Filter
} from 'lucide-react';

// ============================================================================
// CONSTANTS & CONFIGURATION
// ============================================================================
const STORAGE_KEY = 'pathos_career_os_state_v1';
const GEMINI_MODEL = 'gemini-3-flash-preview';
const API_KEY = ''; // Automatically injected at runtime by the environment

const SUBJECT_OPTIONS = [
  'Visual Design & Drawing',
  'Computers & Coding',
  'Math & Logic Puzzles',
  'Biology & Health',
  'Business & Money',
  'Writing & Storytelling',
  'Physics & Gadgets',
  'Video Editing & Media',
  'Psychology & People',
  'History & Politics'
];

const PROBLEM_STYLES = [
  {
    id: 'building',
    title: 'Building & Fixing Things',
    desc: 'I love making apps, websites, robots, or hands-on prototypes.',
    icon: Code
  },
  {
    id: 'creating',
    title: 'Creating Visuals & Media',
    desc: 'I enjoy designing interfaces, editing videos, storytelling, and aesthetics.',
    icon: Sparkles
  },
  {
    id: 'analyzing',
    title: 'Analyzing Data & Strategy',
    desc: 'I like solving puzzles, finding patterns, and making smart decisions.',
    icon: Target
  },
  {
    id: 'helping',
    title: 'Helping & Leading People',
    desc: 'I enjoy mentoring, healthcare, organizing teams, or solving social issues.',
    icon: UserCheck
  }
];

const MATH_COMFORT = [
  { id: 'love', label: 'Love it', desc: 'Bring on Calculus, Physics, and tough logic.' },
  { id: 'average', label: 'Average / Manageable', desc: 'I can handle applied math, but not hardcore theory.' },
  { id: 'avoid', label: 'Prefer to avoid', desc: 'I thrive much better in creative, verbal, or bio/commerce tracks.' }
];

const WEEKLY_HOURS = [
  { id: '2-3 hrs', label: '2–3 hrs / week', desc: 'Light exploration alongside busy school/tuitions' },
  { id: '5-6 hrs', label: '5–6 hrs / week', desc: 'Steady momentum with weekend mini-projects' },
  { id: '8+ hrs', label: '8+ hrs / week', desc: 'Fast-track mode for competitions and deep skills' }
];

const DREAM_IMPACTS = [
  'Build digital products & apps used by millions',
  'Start my own business or tech startup',
  'High-paying global remote career in tech/design',
  'Make a direct impact in healthcare, climate, or society',
  'Creative freedom in media, gaming, or storytelling'
];

const AGENT_QUICK_CHIPS = [
  'I only have 3 hours this week',
  'Show me a Plan B without tough exams',
  'Suggest a beginner project for this weekend'
];

// ============================================================================
// DEMO STUDENT DATA (AARAV — CLASS 10) & FALLBACKS
// ============================================================================
const DEMO_STATE = {
  view: 'dashboard',
  profile: {
    name: 'Aarav',
    subjects: ['Computers & Coding', 'Visual Design & Drawing', 'Video Editing & Media'],
    problemStyle: 'Creating Visuals & Media',
    mathComfort: 'Average / Manageable',
    weeklyHours: '5-6 hrs',
    dreamImpact: 'Build digital products & apps used by millions'
  },
  recommendations: [
    {
      id: 'rec-1',
      title: 'UI/UX & AI Product Designer',
      stream: 'Commerce + Computer Science / Any Stream',
      matchPercentage: 95,
      isEmerging: true,
      tagline: 'Design the next generation of apps, AI interfaces, and digital experiences without needing hardcore JEE Physics.',
      whyItFits: [
        'Blends your love for visuals, media, and technology seamlessly.',
        'Does not require advanced JEE-level Math—focuses on empathy, layout, and digital tools.',
        'High demand at Indian startups and global tech firms right out of college.'
      ],
      keySkills: ['Figma', 'Design Thinking', 'AI Prototyping', 'Frontend Basics (HTML/CSS)']
    },
    {
      id: 'rec-2',
      title: 'Creative Technologist & Frontend Dev',
      stream: 'MPC (PCM) or Commerce with Applied Math',
      matchPercentage: 88,
      isEmerging: true,
      tagline: 'Bring interactive websites, 3D visuals, and web apps to life using code and design.',
      whyItFits: [
        'Matches your interest in both computers and visual craft.',
        'Applied Math is plenty—you can build a standout GitHub portfolio starting in Class 11.',
        'Great bridge between engineering and digital media.'
      ],
      keySkills: ['HTML/CSS/JS', 'React', 'Motion Design', 'Prompt Engineering']
    },
    {
      id: 'rec-3',
      title: 'Digital Media & Motion Systems Producer',
      stream: 'Humanities / Commerce + Media Studies',
      matchPercentage: 84,
      isEmerging: false,
      tagline: 'Lead visual storytelling, interactive brand campaigns, and AI-assisted video production.',
      whyItFits: [
        'Directly leverages your video editing and visual design strengths.',
        'Allows you to start freelancing or building an audience while still in Class 11–12.',
        'Low exam pressure with portfolio-driven admissions.'
      ],
      keySkills: ['Storyboarding', 'Motion Graphics', 'AI Video Tools', 'Brand Strategy']
    }
  ],
  selectedCareer: {
    id: 'rec-1',
    title: 'UI/UX & AI Product Designer',
    stream: 'Commerce + CS / Any Stream (UCEED Eligible)',
    matchPercentage: 95,
    isEmerging: true,
    tagline: 'Design the next generation of apps, AI interfaces, and digital experiences without needing hardcore JEE Physics.',
    whyItFits: [
      'Blends your love for visuals, media, and technology seamlessly.',
      'Does not require advanced JEE-level Math—focuses on empathy, layout, and digital tools.',
      'High demand at Indian startups and global tech firms right out of college.'
    ],
    keySkills: ['Figma', 'Design Thinking', 'AI Prototyping', 'Frontend Basics']
  },
  roadmap: [
    {
      stageNumber: 1,
      title: 'Class 11–12 Foundation',
      subtitle: 'Stream selection, visual literacy & core tools',
      milestones: [
        {
          id: 'm-1-1',
          title: 'Choose a low-burnout stream (Any stream + CS/Design)',
          description: 'Pick Commerce with CS/Applied Math or Humanities with Fine Arts so you have time to build design skills while staying eligible for UCEED & NID.',
          completed: true
        },
        {
          id: 'm-1-2',
          title: 'Master Figma fundamentals & UI anatomy',
          description: 'Learn frames, auto-layout, typography, and color hierarchy by recreating 3 screens of your favorite Indian apps (Swiggy, Zomato, CRED).',
          completed: true
        },
        {
          id: 'm-1-3',
          title: 'Start a daily 15-minute sketching & observation log',
          description: 'Practice perspective sketching and visual problem-solving—essential for NID DAT and UCEED Part B.',
          completed: false
        }
      ]
    },
    {
      stageNumber: 2,
      title: 'Entrance Exams & College',
      subtitle: 'Top design & interdisciplinary degrees in India',
      milestones: [
        {
          id: 'm-2-1',
          title: 'Prepare for UCEED (IIT B.Des) & NID DAT',
          description: 'Solve past 5 years of UCEED visual aptitude papers to target IIT Bombay, IIT Delhi, IIT Hyderabad, or NID Ahmedabad.',
          completed: false
        },
        {
          id: 'm-2-2',
          title: 'Shortlist backup B.Des / HCI colleges',
          description: 'Apply to IIIT Delhi (CSD), MITID Pune, and Srishti Manipal as strong alternatives alongside IITs.',
          completed: false
        }
      ]
    },
    {
      stageNumber: 3,
      title: 'Skills & Portfolio Projects',
      subtitle: 'Prove your craft with real case studies',
      milestones: [
        {
          id: 'm-3-1',
          title: 'Publish 3 UX Case Studies on Behance / Notion',
          description: 'Document real problems (e.g., redesigning your school bus tracker or a Class 11 exam planner) with wireframes and prototypes.',
          completed: false
        },
        {
          id: 'm-3-2',
          title: 'Learn AI-assisted prototyping & HTML/CSS basics',
          description: 'Turn your Figma designs into working interactive web prototypes using AI coding tools and Tailwind CSS.',
          completed: false
        }
      ]
    },
    {
      stageNumber: 4,
      title: 'Internships & First Job',
      subtitle: 'Real-world experience & career launch',
      milestones: [
        {
          id: 'm-4-1',
          title: 'Join 2 student hackathons as the Product Designer',
          description: 'Team up with student coders at youth hackathons to design winning pitch decks and app UIs under 24 hours.',
          completed: false
        },
        {
          id: 'm-4-2',
          title: 'Land your first Product Design Internship',
          description: 'Pitch your portfolio to early-stage startups on Wellfound, LinkedIn, and Internshala during your 1st/2nd year of college.',
          completed: false
        }
      ]
    }
  ],
  weeklyPlan: [
    {
      id: 'w-1',
      day: 'Mon–Tue',
      title: 'Figma Auto-Layout Crash Practice',
      description: 'Watch a 30-min Figma beginner tutorial and rebuild a clean login screen with proper spacing.',
      duration: '1 hr',
      completed: true
    },
    {
      id: 'w-2',
      day: 'Wednesday',
      title: 'App Teardown: Why Does CRED or Zomato Feel Good?',
      description: 'Screenshot 3 screens of an app you use daily and write 5 sticky notes on what makes it easy or confusing.',
      duration: '45 mins',
      completed: false
    },
    {
      id: 'w-3',
      day: 'Thu–Fri',
      title: 'UCEED Visual Aptitude Warmup',
      description: 'Attempt 10 spatial reasoning & pattern recognition puzzles from a past UCEED question paper.',
      duration: '1 hr',
      completed: false
    },
    {
      id: 'w-4',
      day: 'Saturday',
      title: 'Mini-Project: Redesign Your School Timetable App',
      description: 'Sketch 2 wireframes on paper, then design a dark-mode mobile screen in Figma.',
      duration: '1.5 hrs',
      completed: false
    },
    {
      id: 'w-5',
      day: 'Sunday',
      title: 'Share & Reflect',
      description: 'Show your mobile screen to 2 friends, note 1 piece of feedback, and refine the typography.',
      duration: '45 mins',
      completed: false
    }
  ],
  opportunities: [
    {
      id: 'opp-1',
      title: 'IIT Bombay UCEED Mock & Design Workshop',
      category: 'Competition / Exam',
      eligibility: 'Class 11–12 (All Streams)',
      deadline: 'Oct–Nov (Annual Registration)',
      description: 'Gateway to B.Des at IIT Bombay, IIT Delhi, IIT Guwahati, and IIT Hyderabad. Open to Commerce, Arts, and Science students.',
      bookmarked: true
    },
    {
      id: 'opp-2',
      title: 'ATL Marathon (Atal Tinkering Labs)',
      category: 'Youth Hackathon',
      eligibility: 'Classes 6–12 (India)',
      deadline: 'Jan 31, 2027',
      description: 'NITI Aayog national innovation challenge where high schoolers prototype solutions to community problems—great for UI/UX & product builders.',
      bookmarked: true
    },
    {
      id: 'opp-3',
      title: 'INSPIRE Awards – MANAK',
      category: 'Scholarship & Grant',
      eligibility: 'Classes 6–10 / Early 11',
      deadline: 'Sep 15 (Annual Cycle)',
      description: 'Department of Science & Technology grant (₹10,000) to build original tech or design prototypes for everyday problems.',
      bookmarked: false
    },
    {
      id: 'opp-4',
      title: 'Young Designers Challenge (NID / Teen Designathon)',
      category: 'Design Competition',
      eligibility: 'High School (Ages 14–18)',
      deadline: 'Mar 20, 2027',
      description: 'Weekend online designathon focused on redesigning everyday student experiences using Figma or paper prototypes.',
      bookmarked: false
    },
    {
      id: 'opp-5',
      title: 'CBSE / National Coding & AI Youth Bootcamp',
      category: 'Workshop',
      eligibility: 'Classes 10–12',
      deadline: 'Rolling Cohort',
      description: 'Hands-on weekend sessions teaching students how to pair UI design with modern AI tools to ship working web apps.',
      bookmarked: false
    }
  ],
  planB: null,
  agentMessages: [
    {
      id: 'msg-init',
      role: 'agent',
      text: "Hey Aarav! I'm synced with your UI/UX & AI Product Designer roadmap. You've already knocked out 2 milestones! Tell me if your exam week gets busy, if you want a weekend project, or if you'd like to explore a no-exam Plan B—I'll update your dashboard directly."
    }
  ]
};

// ============================================================================
// GEMINI API HELPER WITH EXPONENTIAL BACKOFF
// ============================================================================
async function callGeminiStructured({ prompt, systemInstruction, responseSchema }) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${API_KEY}`;
  const payload = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    },
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema
    }
  };

  const delays = [1000, 2000, 4000];
  let lastError = null;

  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error('Empty model response');

      return JSON.parse(rawText);
    } catch (err) {
      lastError = err;
      if (attempt < delays.length) {
        await new Promise((res) => setTimeout(res, delays[attempt]));
      }
    }
  }
  throw lastError;
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Core OS State
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage errors
    }
    return {
      view: 'discovery', // 'discovery' | 'recommendations' | 'dashboard'
      profile: {
        name: '',
        subjects: [],
        problemStyle: '',
        mathComfort: '',
        weeklyHours: '5-6 hrs',
        dreamImpact: ''
      },
      recommendations: [],
      selectedCareer: null,
      roadmap: [],
      weeklyPlan: [],
      opportunities: [],
      planB: null,
      agentMessages: []
    };
  });

  // UI & Interaction State
  const [quizStep, setQuizStep] = useState(1);
  const [activeTab, setActiveTab] = useState('roadmap'); // 'roadmap' | 'weekly' | 'opportunities'
  const [oppFilter, setOppFilter] = useState('all'); // 'all' | 'bookmarked'
  const [isGeneratingRecs, setIsGeneratingRecs] = useState(false);
  const [isGeneratingOS, setIsGeneratingOS] = useState(false);
  const [isGeneratingPlanB, setIsGeneratingPlanB] = useState(false);
  const [isAgentThinking, setIsAgentThinking] = useState(false);
  const [agentInput, setAgentInput] = useState('');
  const [mobileAgentOpen, setMobileAgentOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [highlightWeekly, setHighlightWeekly] = useState(false);

  const chatEndRef = useRef(null);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  // Auto-scroll agent chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.agentMessages, isAgentThinking]);

  // Show temporary gold toast notification
  const triggerToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 4000);
  };

  // Compute Live Career Readiness Score
  const readinessStats = useMemo(() => {
    const allMilestones = state.roadmap.flatMap((s) => s.milestones || []);
    const completedMilestones = allMilestones.filter((m) => m.completed).length;
    const totalWeekly = state.weeklyPlan.length;
    const completedWeekly = state.weeklyPlan.filter((w) => w.completed).length;

    const totalItems = allMilestones.length + totalWeekly;
    const completedItems = completedMilestones + completedWeekly;
    const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

    return {
      percentage,
      completedMilestones,
      totalMilestones: allMilestones.length,
      completedWeekly,
      totalWeekly
    };
  }, [state.roadmap, state.weeklyPlan]);

  // ==========================================================================
  // HANDLERS: DEMO & RESET
  // ==========================================================================
  const handleLoadDemo = () => {
    setState(DEMO_STATE);
    setActiveTab('roadmap');
    setOppFilter('all');
    triggerToast('Loaded Demo Student: Aarav (Class 10)');
  };

  const handleRestartDiscovery = () => {
    setState({
      view: 'discovery',
      profile: {
        name: '',
        subjects: [],
        problemStyle: '',
        mathComfort: '',
        weeklyHours: '5-6 hrs',
        dreamImpact: ''
      },
      recommendations: [],
      selectedCareer: null,
      roadmap: [],
      weeklyPlan: [],
      opportunities: [],
      planB: null,
      agentMessages: []
    });
    setQuizStep(1);
    setActiveTab('roadmap');
    triggerToast('Started fresh Class 10 Discovery');
  };

  // ==========================================================================
  // HANDLERS: DISCOVERY QUIZ (BLOCK 1)
  // ==========================================================================
  const toggleSubject = (subject) => {
    setState((prev) => {
      const exists = prev.profile.subjects.includes(subject);
      const updated = exists
        ? prev.profile.subjects.filter((s) => s !== subject)
        : [...prev.profile.subjects, subject];
      return { ...prev, profile: { ...prev.profile, subjects: updated } };
    });
  };

  const canAdvanceStep = () => {
    const { subjects, problemStyle, mathComfort, weeklyHours, dreamImpact } = state.profile;
    if (quizStep === 1) return subjects.length > 0;
    if (quizStep === 2) return Boolean(problemStyle);
    if (quizStep === 3) return Boolean(mathComfort);
    if (quizStep === 4) return Boolean(weeklyHours);
    if (quizStep === 5) return Boolean(dreamImpact.trim());
    return false;
  };

  const handleGenerateRecommendations = async () => {
    setIsGeneratingRecs(true);
    const p = state.profile;
    const studentName = p.name.trim() || 'Student';

    const schema = {
      type: 'OBJECT',
      properties: {
        recommendations: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              id: { type: 'STRING' },
              title: { type: 'STRING' },
              stream: { type: 'STRING' },
              matchPercentage: { type: 'INTEGER' },
              isEmerging: { type: 'BOOLEAN' },
              tagline: { type: 'STRING' },
              whyItFits: { type: 'ARRAY', items: { type: 'STRING' } },
              keySkills: { type: 'ARRAY', items: { type: 'STRING' } }
            },
            required: ['id', 'title', 'stream', 'matchPercentage', 'isEmerging', 'tagline', 'whyItFits', 'keySkills']
          }
        }
      },
      required: ['recommendations']
    };

    try {
      const result = await callGeminiStructured({
        systemInstruction:
          'You are PathOS, an expert Indian career counselor for students who just finished Class 10. Recommend 3 realistic, exciting, tailored career paths with exact Indian Class 11-12 stream advice (MPC/PCM, BiPC/PCB, Commerce/MEC, Humanities, or interdisciplinary). Include at least one emerging AI/modern career. Keep text punchy and student-friendly.',
        prompt: `Analyze this Class 10 student's profile and return 3 distinct career recommendations:
        - Name: ${studentName}
        - Favorite Subjects/Activities: ${p.subjects.join(', ')}
        - Problem-Solving Style: ${p.problemStyle}
        - Comfort with Math & Science: ${p.mathComfort}
        - Weekly Exploration Hours: ${p.weeklyHours}
        - Dream Impact/Lifestyle: ${p.dreamImpact}`,
        responseSchema: schema
      });

      if (result?.recommendations?.length) {
        setState((prev) => ({
          ...prev,
          profile: { ...prev.profile, name: studentName },
          recommendations: result.recommendations.slice(0, 3),
          view: 'recommendations'
        }));
      } else {
        throw new Error('Invalid recommendations payload');
      }
    } catch {
      // Graceful realistic fallback so live demos never break
      setState((prev) => ({
        ...prev,
        profile: { ...prev.profile, name: studentName },
        recommendations: DEMO_STATE.recommendations,
        view: 'recommendations'
      }));
      triggerToast('Generated tailored career paths (offline fallback active)');
    } finally {
      setIsGeneratingRecs(false);
    }
  };

  // ==========================================================================
  // HANDLER: GENERATE FULL CAREER OS FOR SELECTED PATH
  // ==========================================================================
  const handleSelectCareer = async (career) => {
    setIsGeneratingOS(true);
    const p = state.profile;

    const schema = {
      type: 'OBJECT',
      properties: {
        roadmap: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              stageNumber: { type: 'INTEGER' },
              title: { type: 'STRING' },
              subtitle: { type: 'STRING' },
              milestones: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    id: { type: 'STRING' },
                    title: { type: 'STRING' },
                    description: { type: 'STRING' }
                  },
                  required: ['id', 'title', 'description']
                }
              }
            },
            required: ['stageNumber', 'title', 'subtitle', 'milestones']
          }
        },
        weeklyPlan: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              id: { type: 'STRING' },
              day: { type: 'STRING' },
              title: { type: 'STRING' },
              description: { type: 'STRING' },
              duration: { type: 'STRING' }
            },
            required: ['id', 'day', 'title', 'description', 'duration']
          }
        },
        opportunities: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              id: { type: 'STRING' },
              title: { type: 'STRING' },
              category: { type: 'STRING' },
              eligibility: { type: 'STRING' },
              deadline: { type: 'STRING' },
              description: { type: 'STRING' }
            },
            required: ['id', 'title', 'category', 'eligibility', 'deadline', 'description']
          }
        },
        welcomeMessage: { type: 'STRING' }
      },
      required: ['roadmap', 'weeklyPlan', 'opportunities', 'welcomeMessage']
    };

    try {
      const result = await callGeminiStructured({
        systemInstruction:
          'You are PathOS, an Indian Career OS for Class 10 graduates. Generate a structured 4-stage roadmap (Stage 1: Class 11–12 Foundation, Stage 2: Entrance Exams & College, Stage 3: Skills & Portfolio Projects, Stage 4: Internships & First Job — 2 to 3 concrete milestones per stage), a 5-item Weekly Action Plan fitting their weekly hours, and 5 real/age-appropriate Indian Class 10/11 opportunities (Olympiads, INSPIRE/NTSE-style scholarships, youth hackathons, design/coding competitions).',
        prompt: `Build a complete Career OS for:
        - Student: ${p.name || 'Student'} (Just finished Class 10 in India)
        - Selected Career: ${career.title}
        - Recommended Stream: ${career.stream}
        - Math Comfort: ${p.mathComfort}
        - Weekly Available Hours: ${p.weeklyHours}
        - Interests: ${p.subjects.join(', ')}`,
        responseSchema: schema
      });

      const formattedRoadmap = (result.roadmap || []).map((stage) => ({
        ...stage,
        milestones: (stage.milestones || []).map((m) => ({ ...m, completed: false }))
      }));

      const formattedWeekly = (result.weeklyPlan || []).map((task) => ({
        ...task,
        completed: false
      }));

      const formattedOpps = (result.opportunities || []).map((opp) => ({
        ...opp,
        bookmarked: false
      }));

      setState((prev) => ({
        ...prev,
        view: 'dashboard',
        selectedCareer: career,
        roadmap: formattedRoadmap.length ? formattedRoadmap : DEMO_STATE.roadmap,
        weeklyPlan: formattedWeekly.length ? formattedWeekly : DEMO_STATE.weeklyPlan,
        opportunities: formattedOpps.length ? formattedOpps : DEMO_STATE.opportunities,
        planB: null,
        agentMessages: [
          {
            id: `msg-${Date.now()}`,
            role: 'agent',
            text:
              result.welcomeMessage ||
              `Welcome to your ${career.title} OS! I've mapped out your 4-stage roadmap and a ${p.weeklyHours} weekly action plan. Ask me anytime to adjust your schedule, add milestones, or explore a Plan B.`
          }
        ]
      }));
      setActiveTab('roadmap');
      triggerToast(`Career OS initialized for ${career.title}`);
    } catch {
      setState((prev) => ({
        ...prev,
        view: 'dashboard',
        selectedCareer: career,
        roadmap: DEMO_STATE.roadmap,
        weeklyPlan: DEMO_STATE.weeklyPlan,
        opportunities: DEMO_STATE.opportunities,
        planB: null,
        agentMessages: [
          {
            id: `msg-${Date.now()}`,
            role: 'agent',
            text: `Your ${career.title} Career OS is ready! Check off milestones as you progress, or ask me to customize your weekly plan.`
          }
        ]
      }));
      setActiveTab('roadmap');
      triggerToast(`Career OS ready for ${career.title}`);
    } finally {
      setIsGeneratingOS(false);
    }
  };

  // ==========================================================================
  // HANDLERS: DASHBOARD INTERACTIONS
  // ==========================================================================
  const toggleMilestone = (stageIndex, milestoneId) => {
    setState((prev) => {
      const updatedRoadmap = prev.roadmap.map((stage, idx) => {
        if (idx !== stageIndex) return stage;
        return {
          ...stage,
          milestones: stage.milestones.map((m) =>
            m.id === milestoneId ? { ...m, completed: !m.completed } : m
          )
        };
      });
      return { ...prev, roadmap: updatedRoadmap };
    });
  };

  const toggleWeeklyTask = (taskId) => {
    setState((prev) => ({
      ...prev,
      weeklyPlan: prev.weeklyPlan.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      )
    }));
  };

  const toggleBookmarkOpp = (oppId) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === oppId ? { ...o, bookmarked: !o.bookmarked } : o
      )
    }));
  };

  // ==========================================================================
  // HANDLER: EXPLORE ALTERNATIVE PATHWAY (PLAN B)
  // ==========================================================================
  const handleExplorePlanB = async () => {
    setIsGeneratingPlanB(true);
    const schema = {
      type: 'OBJECT',
      properties: {
        title: { type: 'STRING' },
        summary: { type: 'STRING' },
        whyItWorks: { type: 'STRING' },
        steps: { type: 'ARRAY', items: { type: 'STRING' } }
      },
      required: ['title', 'summary', 'whyItWorks', 'steps']
    };

    try {
      const result = await callGeminiStructured({
        systemInstruction:
          'You are PathOS, an Indian career advisor. Generate a smart, realistic "Plan B (Alternative Pathway)" for a Class 10 student that avoids hyper-competitive entrance exam burnout (e.g., skill-first portfolio route, alternate colleges, online IIT/global degrees, or early freelancing/apprenticeships).',
        prompt: `Create an Alternative Pathway (Plan B) for a Class 10 student targeting "${state.selectedCareer?.title}" (Stream: ${state.selectedCareer?.stream}, Math comfort: ${state.profile.mathComfort}).`,
        responseSchema: schema
      });

      setState((prev) => ({ ...prev, planB: result }));
      triggerToast('Alternative Pathway (Plan B) unlocked!');
    } catch {
      setState((prev) => ({
        ...prev,
        planB: {
          title: 'Skill-First Portfolio & Open-Access Degree Route',
          summary:
            'Skip the high-stress single-exam rat race by combining a flexible undergraduate degree with a killer public portfolio and real startup internships.',
          whyItWorks:
            'Modern tech and design teams hire based on proof of work—GitHub repos, Figma case studies, and hackathon wins—rather than just entrance exam ranks.',
          steps: [
            'Choose a manageable Class 11–12 stream to protect 6–8 hours/week for practical building.',
            'Complete free industry certifications (Google UX / CS50 / freeCodeCamp) during Class 11–12.',
            'Enroll in a flexible B.Sc / BCA / B.Des or IIT Madras BS Online program while freelancing.',
            'Ship 4 public case studies/projects and network directly with startup founders on LinkedIn.'
          ]
        }
      }));
      triggerToast('Alternative Pathway (Plan B) loaded!');
    } finally {
      setIsGeneratingPlanB(false);
    }
  };

  // ==========================================================================
  // HANDLER: AGENTIC AI SIDEBAR (BLOCK 8 — LIVE STATE MUTATIONS)
  // ==========================================================================
  const handleAgentSend = async (customText) => {
    const query = (customText ?? agentInput).trim();
    if (!query || isAgentThinking) return;

    setAgentInput('');
    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: query };
    setState((prev) => ({
      ...prev,
      agentMessages: [...prev.agentMessages, userMsg]
    }));
    setIsAgentThinking(true);

    const schema = {
      type: 'OBJECT',
      properties: {
        reply: { type: 'STRING' },
        action: {
          type: 'STRING',
          enum: ['UPDATE_WEEKLY_PLAN', 'ADD_MILESTONE', 'NONE']
        },
        updatedWeeklyPlan: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              id: { type: 'STRING' },
              day: { type: 'STRING' },
              title: { type: 'STRING' },
              description: { type: 'STRING' },
              duration: { type: 'STRING' }
            },
            required: ['id', 'day', 'title', 'description', 'duration']
          }
        },
        newMilestone: {
          type: 'OBJECT',
          properties: {
            stageIndex: { type: 'INTEGER' },
            title: { type: 'STRING' },
            description: { type: 'STRING' }
          },
          required: ['stageIndex', 'title', 'description']
        }
      },
      required: ['reply', 'action']
    };

    try {
      const result = await callGeminiStructured({
        systemInstruction: `You are the PathOS Personal AI Career Agent for a Class 10 student in India.
You are NOT a passive chatbot—you actively manage the student's Career OS dashboard.
Rules:
1. If the student mentions time constraints, exams, wanting a lighter/heavier schedule, or asking for a weekend/weekly task plan, set action = "UPDATE_WEEKLY_PLAN" and provide 3-5 realistic tasks in updatedWeeklyPlan matching their exact time budget.
2. If the student asks for a beginner project, a new skill goal, or a Plan B / alternate milestone to add to their roadmap, set action = "ADD_MILESTONE" and provide newMilestone (stageIndex 0 for Class 11-12, 1 for Exams/College, 2 for Projects, 3 for Internships).
3. Otherwise set action = "NONE".
4. Keep "reply" concise (2-3 sentences), encouraging, and explicitly mention what you updated on their dashboard.`,
        prompt: `Live Student Context:
- Name: ${state.profile.name || 'Student'}
- Chosen Career: ${state.selectedCareer?.title}
- Stream: ${state.selectedCareer?.stream}
- Current Readiness Score: ${readinessStats.percentage}% (${readinessStats.completedMilestones}/${readinessStats.totalMilestones} milestones done)
- Current Weekly Plan Tasks: ${state.weeklyPlan.map((w) => w.title).join('; ')}

Student's Message: "${query}"`,
        responseSchema: schema
      });

      setState((prev) => {
        let nextWeekly = prev.weeklyPlan;
        let nextRoadmap = prev.roadmap;
        let actionBadge = null;

        if (result.action === 'UPDATE_WEEKLY_PLAN' && result.updatedWeeklyPlan?.length) {
          nextWeekly = result.updatedWeeklyPlan.map((t, i) => ({
            ...t,
            id: t.id || `w-agent-${Date.now()}-${i}`,
            completed: false
          }));
          actionBadge = 'Updated Weekly Plan';
          setHighlightWeekly(true);
          setTimeout(() => setHighlightWeekly(false), 3000);
          setActiveTab('weekly');
          triggerToast('Agent updated your Weekly Action Plan!');
        } else if (result.action === 'ADD_MILESTONE' && result.newMilestone?.title) {
          const targetIdx = Math.min(
            Math.max(0, result.newMilestone.stageIndex ?? 0),
            prev.roadmap.length - 1
          );
          nextRoadmap = prev.roadmap.map((stage, idx) => {
            if (idx !== targetIdx) return stage;
            return {
              ...stage,
              milestones: [
                ...stage.milestones,
                {
                  id: `m-agent-${Date.now()}`,
                  title: result.newMilestone.title,
                  description: result.newMilestone.description,
                  completed: false,
                  addedByAgent: true
                }
              ]
            };
          });
          actionBadge = 'Added Roadmap Milestone';
          setActiveTab('roadmap');
          triggerToast('Agent added a new milestone to your Roadmap!');
        }

        return {
          ...prev,
          weeklyPlan: nextWeekly,
          roadmap: nextRoadmap,
          agentMessages: [
            ...prev.agentMessages,
            {
              id: `a-${Date.now()}`,
              role: 'agent',
              text: result.reply,
              actionBadge
            }
          ]
        };
      });
    } catch {
      // Smart deterministic fallback so quick-action chips always demonstrate agentic OS updates
      const lower = query.toLowerCase();
      if (lower.includes('hour') || lower.includes('exam') || lower.includes('busy') || lower.includes('week')) {
        const lightPlan = [
          {
            id: `w-fb-1-${Date.now()}`,
            day: 'Wednesday',
            title: 'Micro-Sprint: 1 Concept Deep Dive',
            description: `Watch one focused 25-minute breakdown on ${state.selectedCareer?.title || 'your target career'} fundamentals.`,
            duration: '45 mins',
            completed: false
          },
          {
            id: `w-fb-2-${Date.now()}`,
            day: 'Saturday',
            title: 'Low-Stress Mini Output',
            description: 'Create one small deliverable (a single screen sketch, 10 lines of code, or 1-page note) to keep your streak alive.',
            duration: '1.25 hrs',
            completed: false
          },
          {
            id: `w-fb-3-${Date.now()}`,
            day: 'Sunday',
            title: 'Weekly Reflection & Next Week Prep',
            description: 'Review your progress and bookmark 1 upcoming Class 11 opportunity.',
            duration: '1 hr',
            completed: false
          }
        ];

        setState((prev) => ({
          ...prev,
          weeklyPlan: lightPlan,
          agentMessages: [
            ...prev.agentMessages,
            {
              id: `a-fb-${Date.now()}`,
              role: 'agent',
              text: "Got it—I've trimmed your Weekly Action Plan down to a focused 3-hour schedule so you don't burn out. Check the Weekly Plan tab to see your updated tasks!",
              actionBadge: 'Updated Weekly Plan'
            }
          ]
        }));
        setActiveTab('weekly');
        setHighlightWeekly(true);
        setTimeout(() => setHighlightWeekly(false), 3000);
        triggerToast('Agent updated your Weekly Action Plan!');
      } else {
        const isPlanB = lower.includes('plan b') || lower.includes('exam');
        const newMs = isPlanB
          ? {
              id: `m-fb-${Date.now()}`,
              title: 'Build a No-Exam Portfolio Track (Plan B)',
              description: 'Publish 2 real-world mini projects online and apply to portfolio-based B.Des / skill-first programs.',
              completed: false,
              addedByAgent: true
            }
          : {
              id: `m-fb-${Date.now()}`,
              title: 'Weekend Starter Project: Student Life Helper',
              description: `Design or prototype a simple 1-screen solution for Class 10/11 students (e.g., exam countdown or habit tracker) aligned with ${state.selectedCareer?.title || 'your path'}.`,
              completed: false,
              addedByAgent: true
            };

        setState((prev) => ({
          ...prev,
          roadmap: prev.roadmap.map((s, idx) =>
            idx === (isPlanB ? 1 : 2)
              ? { ...s, milestones: [...s.milestones, newMs] }
              : s
          ),
          agentMessages: [
            ...prev.agentMessages,
            {
              id: `a-fb-${Date.now()}`,
              role: 'agent',
              text: `Done! I've added "${newMs.title}" directly into your Visual Roadmap so you can track it toward your Readiness Score.`,
              actionBadge: 'Added Roadmap Milestone'
            }
          ]
        }));
        setActiveTab('roadmap');
        triggerToast('Agent added a new milestone to your Roadmap!');
      }
    } finally {
      setIsAgentThinking(false);
    }
  };

  // Filtered opportunities
  const visibleOpportunities = useMemo(() => {
    if (oppFilter === 'bookmarked') {
      return state.opportunities.filter((o) => o.bookmarked);
    }
    return state.opportunities;
  }, [state.opportunities, oppFilter]);

  // ==========================================================================
  // RENDER
  // ==========================================================================
  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col selection:bg-[#FACC15] selection:text-[#0B0F19]">
      {/* Load Montserrat & Inter Typography */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@600;700;800&display=swap');
        body { font-family: 'Inter', sans-serif; background-color: #0B0F19; }
        h1, h2, h3, h4, .font-heading { font-family: 'Montserrat', sans-serif; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0B0F19; }
        ::-webkit-scrollbar-thumb { background: #1E293B; border-radius: 9999px; }
        ::-webkit-scrollbar-thumb:hover { background: #334155; }
      `}</style>

      {/* GOLD TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-[#FACC15] text-[#0B0F19] px-5 py-3 rounded-full shadow-2xl shadow-yellow-500/20 font-semibold text-sm animate-bounce">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* TOP HEADER BAR */}
      <header className="sticky top-0 z-30 bg-[#0B0F19]/90 backdrop-blur-md border-b border-[#1E293B]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FACC15] text-[#0B0F19] flex items-center justify-center shadow-lg shadow-yellow-500/15">
              <Compass className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-lg tracking-tight text-white">
                  Path<span className="text-[#FACC15]">OS</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-[#131A2A] border border-[#1E293B] text-[#FACC15]">
                  Class 10 Edition
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Personal AI Career Companion
              </p>
            </div>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleLoadDemo}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[#131A2A] hover:bg-[#1E293B] text-[#FACC15] border border-[#FACC15]/30 transition cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              <span className="hidden md:inline">Load Demo Student (Aarav)</span>
              <span className="md:hidden">Demo (Aarav)</span>
            </button>

            <button
              onClick={handleRestartDiscovery}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium bg-[#131A2A] hover:bg-[#1E293B] text-slate-300 border border-[#1E293B] transition cursor-pointer"
              title="Restart Career Discovery"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">Restart Discovery</span>
            </button>

            {state.view === 'dashboard' && (
              <button
                onClick={() => setMobileAgentOpen(true)}
                className="lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-[#FACC15] text-[#0B0F19] cursor-pointer"
              >
                <Bot className="w-4 h-4" />
                <span>AI Agent</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* VIEW 1: INTERACTIVE CAREER DISCOVERY (BLOCK 1)                       */}
      {/* ==================================================================== */}
      {state.view === 'discovery' && (
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 sm:py-12">
          <div className="w-full max-w-2xl">
            {/* Hero Intro */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#131A2A] border border-[#1E293B] text-xs font-medium text-[#FACC15] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Step 1 of Your Career OS • Post-Class 10 Discovery</span>
              </div>
              <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                Finished Class 10? Let’s map your future.
              </h1>
              <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
                No confusing portals or generic advice. Answer 5 quick questions and PathOS will recommend your ideal Class 11–12 stream, career roadmap, and weekly action plan.
              </p>
            </div>

            {/* Quiz Card */}
            <div className="bg-[#131A2A] border border-[#1E293B] rounded-2xl p-6 sm:p-8 shadow-2xl">
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2">
                  <span>Question {quizStep} of 5</span>
                  <span className="text-[#FACC15]">{quizStep * 20}% Complete</span>
                </div>
                <div className="w-full h-2 bg-[#0B0F19] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#FACC15] transition-all duration-300 rounded-full"
                    style={{ width: `${quizStep * 20}%` }}
                  />
                </div>
              </div>

              {/* Step 1: Name & Favorite Subjects */}
              {quizStep === 1 && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      First, what should PathOS call you? (Optional)
                    </label>
                    <input
                      type="text"
                      value={state.profile.name}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          profile: { ...prev.profile, name: e.target.value }
                        }))
                      }
                      placeholder="e.g., Aarav, Diya, Rohan..."
                      className="w-full bg-[#0B0F19] border border-[#1E293B] focus:border-[#FACC15] rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none transition"
                    />
                  </div>

                  <div>
                    <h2 className="font-heading text-lg sm:text-xl font-bold text-white mb-1">
                      Which subjects or activities genuinely interest you?
                    </h2>
                    <p className="text-xs text-slate-400 mb-4">Pick at least 1 (multi-select)</p>
                    <div className="flex flex-wrap gap-2.5">
                      {SUBJECT_OPTIONS.map((subj) => {
                        const selected = state.profile.subjects.includes(subj);
                        return (
                          <button
                            key={subj}
                            type="button"
                            onClick={() => toggleSubject(subj)}
                            className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition cursor-pointer ${
                              selected
                                ? 'bg-[#FACC15] text-[#0B0F19] border-[#FACC15] font-bold shadow-md shadow-yellow-500/10'
                                : 'bg-[#0B0F19] text-slate-300 border-[#1E293B] hover:border-slate-600'
                            }`}
                          >
                            {selected && <Check className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" />}
                            {subj}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Problem-Solving Style */}
              {quizStep === 2 && (
                <div>
                  <h2 className="font-heading text-lg sm:text-xl font-bold text-white mb-1">
                    How do you naturally like to solve problems?
                  </h2>
                  <p className="text-xs text-slate-400 mb-5">Choose the style that feels most like you.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {PROBLEM_STYLES.map((item) => {
                      const Icon = item.icon;
                      const selected = state.profile.problemStyle === item.title;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              profile: { ...prev.profile, problemStyle: item.title }
                            }))
                          }
                          className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                            selected
                              ? 'bg-[#FACC15]/10 border-[#FACC15] ring-1 ring-[#FACC15]'
                              : 'bg-[#0B0F19] border-[#1E293B] hover:border-slate-600'
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${
                              selected ? 'bg-[#FACC15] text-[#0B0F19]' : 'bg-[#131A2A] text-[#FACC15]'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="font-heading font-bold text-sm text-white mb-1">{item.title}</div>
                          <div className="text-xs text-slate-400 leading-relaxed">{item.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 3: Math & Science Comfort */}
              {quizStep === 3 && (
                <div>
                  <h2 className="font-heading text-lg sm:text-xl font-bold text-white mb-1">
                    Be honest—how comfortable are you with Math & Science?
                  </h2>
                  <p className="text-xs text-slate-400 mb-5">
                    This helps PathOS recommend the right Class 11–12 stream without trapping you in burnout.
                  </p>
                  <div className="space-y-3">
                    {MATH_COMFORT.map((opt) => {
                      const selected = state.profile.mathComfort === opt.label;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              profile: { ...prev.profile, mathComfort: opt.label }
                            }))
                          }
                          className={`w-full text-left p-4 rounded-xl border flex items-center justify-between transition cursor-pointer ${
                            selected
                              ? 'bg-[#FACC15]/10 border-[#FACC15]'
                              : 'bg-[#0B0F19] border-[#1E293B] hover:border-slate-600'
                          }`}
                        >
                          <div>
                            <div className="font-heading font-bold text-sm text-white">{opt.label}</div>
                            <div className="text-xs text-slate-400 mt-0.5">{opt.desc}</div>
                          </div>
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              selected ? 'border-[#FACC15] bg-[#FACC15]' : 'border-slate-600'
                            }`}
                          >
                            {selected && <Check className="w-3 h-3 text-[#0B0F19] stroke-[3]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 4: Weekly Hours */}
              {quizStep === 4 && (
                <div>
                  <h2 className="font-heading text-lg sm:text-xl font-bold text-white mb-1">
                    How much time can you give career exploration each week?
                  </h2>
                  <p className="text-xs text-slate-400 mb-5">
                    Your AI Agent uses this to size your Weekly Action Plan realistically.
                  </p>
                  <div className="space-y-3">
                    {WEEKLY_HOURS.map((opt) => {
                      const selected = state.profile.weeklyHours === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              profile: { ...prev.profile, weeklyHours: opt.id }
                            }))
                          }
                          className={`w-full text-left p-4 rounded-xl border flex items-center justify-between transition cursor-pointer ${
                            selected
                              ? 'bg-[#FACC15]/10 border-[#FACC15]'
                              : 'bg-[#0B0F19] border-[#1E293B] hover:border-slate-600'
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            <Clock className={`w-5 h-5 ${selected ? 'text-[#FACC15]' : 'text-slate-400'}`} />
                            <div>
                              <div className="font-heading font-bold text-sm text-white">{opt.label}</div>
                              <div className="text-xs text-slate-400 mt-0.5">{opt.desc}</div>
                            </div>
                          </div>
                          <div
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                              selected ? 'border-[#FACC15] bg-[#FACC15]' : 'border-slate-600'
                            }`}
                          >
                            {selected && <Check className="w-3 h-3 text-[#0B0F19] stroke-[3]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 5: Dream Impact */}
              {quizStep === 5 && (
                <div>
                  <h2 className="font-heading text-lg sm:text-xl font-bold text-white mb-1">
                    What kind of future impact or lifestyle excites you most?
                  </h2>
                  <p className="text-xs text-slate-400 mb-4">Pick one below or write your own vision.</p>
                  <div className="space-y-2.5 mb-4">
                    {DREAM_IMPACTS.map((impact) => {
                      const selected = state.profile.dreamImpact === impact;
                      return (
                        <button
                          key={impact}
                          type="button"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              profile: { ...prev.profile, dreamImpact: impact }
                            }))
                          }
                          className={`w-full text-left px-4 py-3 rounded-xl text-sm border transition cursor-pointer ${
                            selected
                              ? 'bg-[#FACC15]/10 border-[#FACC15] text-white font-semibold'
                              : 'bg-[#0B0F19] border-[#1E293B] text-slate-300 hover:border-slate-600'
                          }`}
                        >
                          {impact}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    type="text"
                    value={state.profile.dreamImpact}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        profile: { ...prev.profile, dreamImpact: e.target.value }
                      }))
                    }
                    placeholder="Or type your own dream goal..."
                    className="w-full bg-[#0B0F19] border border-[#1E293B] focus:border-[#FACC15] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none"
                  />
                </div>
              )}

              {/* Navigation Footer */}
              <div className="mt-8 pt-5 border-t border-[#1E293B] flex items-center justify-between">
                <button
                  type="button"
                  disabled={quizStep === 1}
                  onClick={() => setQuizStep((s) => Math.max(1, s - 1))}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-300 hover:bg-[#0B0F19] disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>

                {quizStep < 5 ? (
                  <button
                    type="button"
                    disabled={!canAdvanceStep()}
                    onClick={() => setQuizStep((s) => s + 1)}
                    className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-bold bg-[#FACC15] hover:bg-yellow-300 text-[#0B0F19] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                  >
                    Next Step
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!canAdvanceStep() || isGeneratingRecs}
                    onClick={handleGenerateRecommendations}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold bg-[#FACC15] hover:bg-yellow-300 text-[#0B0F19] disabled:opacity-50 transition shadow-lg shadow-yellow-500/20 cursor-pointer"
                  >
                    {isGeneratingRecs ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analyzing Your Profile...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Discover My Career Paths
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW 1B: TAILORED CAREER RECOMMENDATIONS                             */}
      {/* ==================================================================== */}
      {state.view === 'recommendations' && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#131A2A] border border-[#1E293B] text-xs font-semibold text-[#FACC15] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Career Match Complete for {state.profile.name || 'You'}</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-white mb-3">
              Your Top 3 Post-Class 10 Career Paths
            </h1>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
              Each path includes the exact Class 11–12 stream strategy matched to your comfort with Math and your interests. Select one to launch your live Career OS.
            </p>
          </div>

          {isGeneratingOS ? (
            <div className="bg-[#131A2A] border border-[#1E293B] rounded-2xl p-12 text-center max-w-lg mx-auto">
              <Loader2 className="w-10 h-10 text-[#FACC15] animate-spin mx-auto mb-4" />
              <h3 className="font-heading text-lg font-bold text-white mb-2">
                Building Your Personal Career OS...
              </h3>
              <p className="text-sm text-slate-400">
                Generating your 4-stage roadmap, {state.profile.weeklyHours} weekly action plan, and matching Class 10/11 opportunities.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {state.recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-[#131A2A] border border-[#1E293B] hover:border-[#FACC15]/60 rounded-2xl p-6 flex flex-col justify-between transition shadow-xl"
                >
                  <div>
                    {/* Top Badges */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-2.5 py-1 rounded-lg bg-[#FACC15]/15 text-[#FACC15] font-heading font-bold text-xs">
                        {rec.matchPercentage}% Match
                      </span>
                      {rec.isEmerging && (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-semibold">
                          Emerging Career
                        </span>
                      )}
                    </div>

                    <h2 className="font-heading text-xl font-bold text-white mb-2">{rec.title}</h2>

                    {/* Stream Pill */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B0F19] border border-[#1E293B] text-xs font-semibold text-slate-200 mb-4">
                      <GraduationCap className="w-4 h-4 text-[#FACC15] shrink-0" />
                      <span>Stream: {rec.stream}</span>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed mb-5">{rec.tagline}</p>

                    {/* Why it fits */}
                    <div className="mb-5">
                      <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-2.5">
                        Why this fits you
                      </div>
                      <ul className="space-y-2">
                        {(rec.whyItFits || []).map((reason, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Key Skills */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {(rec.keySkills || []).map((skill, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-[#0B0F19] border border-[#1E293B] text-[11px] text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleSelectCareer(rec)}
                    className="w-full py-3 px-4 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-[#0B0F19] font-heading font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <span>Select This Path</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW 2: MAIN CAREER OS DASHBOARD + PERSISTENT AI AGENT SIDEBAR       */}
      {/* ==================================================================== */}
      {state.view === 'dashboard' && (
        <div className="flex-1 flex max-w-[1600px] w-full mx-auto relative">
          {/* LEFT / MAIN WORKSPACE */}
          <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 overflow-y-auto">
            {/* TOP OVERVIEW BANNER */}
            <section className="bg-[#131A2A] border border-[#1E293B] rounded-2xl p-5 sm:p-6 mb-6 shadow-xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#FACC15]/15 text-[#FACC15] text-xs font-bold">
                      {state.profile.name || 'Student'}’s Career OS
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#0B0F19] border border-[#1E293B] text-xs font-medium text-slate-300">
                      <GraduationCap className="w-3.5 h-3.5 text-[#FACC15]" />
                      {state.selectedCareer?.stream}
                    </span>
                  </div>
                  <h1 className="font-heading text-xl sm:text-2xl font-extrabold text-white">
                    {state.selectedCareer?.title}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
                    {state.selectedCareer?.tagline}
                  </p>
                </div>

                {/* Live Career Readiness Score */}
                <div className="bg-[#0B0F19] border border-[#1E293B] rounded-xl p-4 min-w-[230px]">
                  <div className="flex items-center justify-between text-xs font-semibold mb-2">
                    <span className="text-slate-400">Career Readiness Score</span>
                    <span className="font-heading text-base font-extrabold text-[#FACC15]">
                      {readinessStats.percentage}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-[#131A2A] rounded-full overflow-hidden mb-2">
                    <div
                      className="h-full bg-[#FACC15] transition-all duration-500 rounded-full"
                      style={{ width: `${readinessStats.percentage}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>
                      {readinessStats.completedMilestones}/{readinessStats.totalMilestones} Milestones
                    </span>
                    <span>
                      {readinessStats.completedWeekly}/{readinessStats.totalWeekly} Weekly Tasks
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* DASHBOARD NAVIGATION TABS */}
            <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-[#1E293B] pb-3">
              <button
                onClick={() => setActiveTab('roadmap')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  activeTab === 'roadmap'
                    ? 'bg-[#FACC15] text-[#0B0F19]'
                    : 'bg-[#131A2A] text-slate-300 hover:bg-[#1E293B]'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Visual Roadmap</span>
              </button>

              <button
                onClick={() => setActiveTab('weekly')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  activeTab === 'weekly'
                    ? 'bg-[#FACC15] text-[#0B0F19]'
                    : 'bg-[#131A2A] text-slate-300 hover:bg-[#1E293B]'
                } ${highlightWeekly ? 'ring-2 ring-[#FACC15] ring-offset-2 ring-offset-[#0B0F19]' : ''}`}
              >
                <Calendar className="w-4 h-4" />
                <span>Weekly Action Plan</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-md font-bold ${
                    activeTab === 'weekly' ? 'bg-[#0B0F19]/20 text-[#0B0F19]' : 'bg-[#0B0F19] text-[#FACC15]'
                  }`}
                >
                  {readinessStats.completedWeekly}/{readinessStats.totalWeekly}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('opportunities')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  activeTab === 'opportunities'
                    ? 'bg-[#FACC15] text-[#0B0F19]'
                    : 'bg-[#131A2A] text-slate-300 hover:bg-[#1E293B]'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>Opportunities Radar</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-md font-bold ${
                    activeTab === 'opportunities'
                      ? 'bg-[#0B0F19]/20 text-[#0B0F19]'
                      : 'bg-[#0B0F19] text-slate-300'
                  }`}
                >
                  {state.opportunities.length}
                </span>
              </button>
            </div>

            {/* ============================================================== */}
            {/* TAB 1: VISUAL ROADMAP (BLOCK 2)                                */}
            {/* ============================================================== */}
            {activeTab === 'roadmap' && (
              <div className="space-y-6">
                {/* Action Row for Plan B */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#131A2A]/70 border border-[#1E293B] rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <GitBranch className="w-5 h-5 text-[#FACC15] shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-white">Want a backup route without exam stress?</div>
                      <div className="text-xs text-slate-400">
                        Explore a non-traditional, portfolio-first alternative pathway tailored to your goal.
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={handleExplorePlanB}
                    disabled={isGeneratingPlanB}
                    className="shrink-0 flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#0B0F19] hover:bg-[#1E293B] text-[#FACC15] border border-[#FACC15]/40 transition cursor-pointer"
                  >
                    {isGeneratingPlanB ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Generating Plan B...
                      </>
                    ) : (
                      <>
                        <Lightbulb className="w-3.5 h-3.5" />
                        Explore Alternative Pathway (Plan B)
                      </>
                    )}
                  </button>
                </div>

                {/* Plan B Card (If Generated) */}
                {state.planB && (
                  <div className="bg-gradient-to-br from-[#131A2A] to-[#1A2235] border border-[#FACC15]/40 rounded-2xl p-5 sm:p-6 shadow-xl">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <span className="inline-block text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full bg-[#FACC15] text-[#0B0F19] mb-2">
                          Alternative Pathway • Plan B
                        </span>
                        <h3 className="font-heading text-lg font-bold text-white">{state.planB.title}</h3>
                      </div>
                      <button
                        onClick={() => setState((p) => ({ ...p, planB: null }))}
                        className="text-slate-400 hover:text-white p-1 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-sm text-slate-300 mb-3">{state.planB.summary}</p>
                    <p className="text-xs text-[#FACC15] bg-[#0B0F19]/60 border border-[#1E293B] rounded-lg p-3 mb-4">
                      <strong>Why it works:</strong> {state.planB.whyItWorks}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(state.planB.steps || []).map((step, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2.5 bg-[#0B0F19] border border-[#1E293B] rounded-xl p-3 text-xs text-slate-200"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#FACC15]/15 text-[#FACC15] font-bold flex items-center justify-center shrink-0">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4-Stage Interactive Timeline */}
                <div className="relative space-y-6">
                  {state.roadmap.map((stage, stageIdx) => {
                    const doneCount = (stage.milestones || []).filter((m) => m.completed).length;
                    const totalCount = (stage.milestones || []).length;
                    const isStageDone = totalCount > 0 && doneCount === totalCount;

                    return (
                      <div
                        key={stage.stageNumber || stageIdx}
                        className="bg-[#131A2A] border border-[#1E293B] rounded-2xl p-5 sm:p-6"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`w-10 h-10 rounded-xl font-heading font-extrabold text-sm flex items-center justify-center shrink-0 ${
                                isStageDone
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                  : 'bg-[#FACC15] text-[#0B0F19]'
                              }`}
                            >
                              {isStageDone ? <Check className="w-5 h-5" /> : `0${stage.stageNumber || stageIdx + 1}`}
                            </div>
                            <div>
                              <h3 className="font-heading text-base sm:text-lg font-bold text-white">
                                {stage.title}
                              </h3>
                              <p className="text-xs text-slate-400">{stage.subtitle}</p>
                            </div>
                          </div>
                          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#0B0F19] border border-[#1E293B] text-slate-300">
                            {doneCount} / {totalCount} Completed
                          </span>
                        </div>

                        <div className="space-y-3">
                          {(stage.milestones || []).map((ms) => (
                            <div
                              key={ms.id}
                              onClick={() => toggleMilestone(stageIdx, ms.id)}
                              className={`group flex items-start gap-3.5 p-4 rounded-xl border transition cursor-pointer ${
                                ms.completed
                                  ? 'bg-[#0B0F19]/60 border-emerald-500/30'
                                  : 'bg-[#0B0F19] border-[#1E293B] hover:border-[#FACC15]/50'
                              }`}
                            >
                              <button
                                type="button"
                                className="mt-0.5 shrink-0 text-slate-400 group-hover:text-[#FACC15]"
                              >
                                {ms.completed ? (
                                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                ) : (
                                  <Circle className="w-5 h-5" />
                                )}
                              </button>
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span
                                    className={`text-sm font-semibold ${
                                      ms.completed ? 'line-through text-slate-400' : 'text-white'
                                    }`}
                                  >
                                    {ms.title}
                                  </span>
                                  {ms.addedByAgent && (
                                    <span className="px-2 py-0.5 rounded bg-[#FACC15]/15 text-[#FACC15] text-[10px] font-bold">
                                      Added by AI Agent
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                                  {ms.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 2: WEEKLY ACTION PLAN (BLOCK 8)                            */}
            {/* ============================================================== */}
            {activeTab === 'weekly' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div>
                    <h2 className="font-heading text-lg font-bold text-white">
                      Your 7-Day Career Action Plan
                    </h2>
                    <p className="text-xs text-slate-400">
                      Tailored to your schedule. Need fewer hours this week? Tell your AI Career Agent on the right.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#131A2A] border border-[#1E293B] text-xs font-semibold text-[#FACC15]">
                    <Clock className="w-3.5 h-3.5" />
                    Target: {state.profile.weeklyHours}
                  </span>
                </div>

                {state.weeklyPlan.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => toggleWeeklyTask(task.id)}
                    className={`flex items-start gap-4 p-4 sm:p-5 rounded-2xl border transition cursor-pointer ${
                      task.completed
                        ? 'bg-[#131A2A]/50 border-emerald-500/30'
                        : 'bg-[#131A2A] border-[#1E293B] hover:border-[#FACC15]/50'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                          {task.day}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#0B0F19] border border-[#1E293B] text-[11px] font-medium text-slate-300">
                          {task.duration}
                        </span>
                      </div>
                      <h3
                        className={`font-heading text-sm sm:text-base font-bold ${
                          task.completed ? 'line-through text-slate-400' : 'text-white'
                        }`}
                      >
                        {task.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                        {task.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB 3: OPPORTUNITIES RADAR (BLOCK 5)                           */}
            {/* ============================================================== */}
            {activeTab === 'opportunities' && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div>
                    <h2 className="font-heading text-lg font-bold text-white">
                      Class 10 & 11 Opportunities Radar
                    </h2>
                    <p className="text-xs text-slate-400">
                      Age-appropriate Olympiads, scholarships, youth hackathons, and design challenges matched to your path.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#131A2A] p-1 rounded-xl border border-[#1E293B]">
                    <button
                      onClick={() => setOppFilter('all')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                        oppFilter === 'all' ? 'bg-[#FACC15] text-[#0B0F19]' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      All ({state.opportunities.length})
                    </button>
                    <button
                      onClick={() => setOppFilter('bookmarked')}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                        oppFilter === 'bookmarked'
                          ? 'bg-[#FACC15] text-[#0B0F19]'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Filter className="w-3 h-3" />
                      Tracked ({state.opportunities.filter((o) => o.bookmarked).length})
                    </button>
                  </div>
                </div>

                {visibleOpportunities.length === 0 ? (
                  <div className="bg-[#131A2A] border border-[#1E293B] rounded-2xl p-10 text-center">
                    <Bookmark className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                    <p className="text-sm text-slate-400">
                      No tracked opportunities yet. Bookmark any card to keep deadlines on your radar.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {visibleOpportunities.map((opp) => (
                      <div
                        key={opp.id}
                        className="bg-[#131A2A] border border-[#1E293B] hover:border-[#FACC15]/40 rounded-2xl p-5 flex flex-col justify-between transition"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <span className="px-2.5 py-1 rounded-md bg-[#FACC15]/15 text-[#FACC15] text-[11px] font-bold">
                              {opp.category}
                            </span>
                            <button
                              onClick={() => toggleBookmarkOpp(opp.id)}
                              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                                opp.bookmarked
                                  ? 'bg-[#FACC15] text-[#0B0F19] border-[#FACC15]'
                                  : 'bg-[#0B0F19] text-slate-300 border-[#1E293B] hover:border-slate-500'
                              }`}
                            >
                              <Bookmark className="w-3.5 h-3.5" />
                              <span>{opp.bookmarked ? 'Tracked' : 'Track'}</span>
                            </button>
                          </div>

                          <h3 className="font-heading text-base font-bold text-white mb-2">
                            {opp.title}
                          </h3>
                          <p className="text-xs text-slate-300 leading-relaxed mb-4">
                            {opp.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#1E293B] flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3.5 h-3.5 text-[#FACC15]" />
                            {opp.eligibility}
                          </span>
                          <span className="flex items-center gap-1 font-semibold text-slate-200">
                            <Calendar className="w-3.5 h-3.5 text-[#FACC15]" />
                            {opp.deadline}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </main>

          {/* ================================================================ */}
          {/* PERSISTENT RIGHT-SIDE AI CAREER AGENT SIDEBAR (BLOCK 8)          */}
          {/* ================================================================ */}
          <aside
            className={`fixed inset-y-0 right-0 z-40 w-full sm:w-96 lg:static lg:w-[380px] xl:w-[410px] bg-[#0F1524] border-l border-[#1E293B] flex flex-col transition-transform duration-300 ${
              mobileAgentOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
            }`}
          >
            {/* Agent Header */}
            <div className="p-4 border-b border-[#1E293B] flex items-center justify-between bg-[#131A2A]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FACC15]/15 border border-[#FACC15]/40 text-[#FACC15] flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-heading text-sm font-bold text-white flex items-center gap-1.5">
                    <span>PathOS AI Agent</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    Live-synced • {readinessStats.percentage}% Ready
                  </p>
                </div>
              </div>

              <button
                onClick={() => setMobileAgentOpen(false)}
                className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-[#0B0F19] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Agent Chat Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {state.agentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#FACC15] text-[#0B0F19] font-medium rounded-br-sm'
                        : 'bg-[#131A2A] border border-[#1E293B] text-slate-200 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                    {msg.actionBadge && (
                      <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FACC15]/15 border border-[#FACC15]/30 text-[#FACC15] text-[11px] font-bold">
                        <Sparkles className="w-3 h-3" />
                        <span>OS Action: {msg.actionBadge}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isAgentThinking && (
                <div className="flex items-start">
                  <div className="bg-[#131A2A] border border-[#1E293B] rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-2 text-xs text-slate-400">
                    <Loader2 className="w-4 h-4 text-[#FACC15] animate-spin" />
                    <span>Updating your Career OS...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick-Action Chips & Input */}
            <div className="p-4 border-t border-[#1E293B] bg-[#131A2A]/80">
              <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-2">
                Quick Agent Actions
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {AGENT_QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    disabled={isAgentThinking}
                    onClick={() => handleAgentSend(chip)}
                    className="text-left text-[11px] font-medium px-2.5 py-1.5 rounded-lg bg-[#0B0F19] hover:bg-[#1E293B] text-slate-300 hover:text-[#FACC15] border border-[#1E293B] transition cursor-pointer disabled:opacity-40"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAgentSend();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={agentInput}
                  onChange={(e) => setAgentInput(e.target.value)}
                  placeholder="Ask Agent to adjust plan or add goal..."
                  className="flex-1 bg-[#0B0F19] border border-[#1E293B] focus:border-[#FACC15] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 outline-none"
                />
                <button
                  type="submit"
                  disabled={!agentInput.trim() || isAgentThinking}
                  className="p-2.5 rounded-xl bg-[#FACC15] hover:bg-yellow-300 text-[#0B0F19] disabled:opacity-40 transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}