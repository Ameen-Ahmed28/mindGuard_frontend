/**
 * Constants for the Mental Health Monitoring System frontend.
 */

// PHQ-9 Questions
export const PHQ9_QUESTIONS = [
  {
    id: 1,
    question: "Over the last 2 weeks, how often have you been bothered by any of the following problems? Little interest or pleasure in doing things",
  },
  {
    id: 2,
    question: "Feeling down, depressed, or hopeless",
  },
  {
    id: 3,
    question: "Trouble falling or staying asleep, or sleeping too much",
  },
  {
    id: 4,
    question: "Feeling tired or having little energy",
  },
  {
    id: 5,
    question: "Poor appetite or overeating",
  },
  {
    id: 6,
    question: "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
  },
  {
    id: 7,
    question: "Trouble concentrating on things, such as reading the newspaper or watching television",
  },
  {
    id: 8,
    question: "Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual",
  },
  {
    id: 9,
    question: "Thoughts that you would be better off dead or of hurting yourself in some way",
  },
];

// Response options for PHQ-9
export const RESPONSE_OPTIONS = [
  { value: 0, label: "Not at all" },
  { value: 1, label: "Several days" },
  { value: 2, label: "More than half the days" },
  { value: 3, label: "Nearly every day" },
];

// Severity levels
export const SEVERITY_LEVELS = {
  minimal: {
    label: "Minimal",
    color: "success",
    range: "0-4",
    description: "Minimal or no depressive symptoms",
  },
  mild: {
    label: "Mild",
    color: "primary",
    range: "5-9",
    description: "Mild depressive symptoms",
  },
  moderate: {
    label: "Moderate",
    color: "warning",
    range: "10-14",
    description: "Moderate depressive symptoms",
  },
  moderately_severe: {
    label: "Moderately Severe",
    color: "secondary",
    range: "15-19",
    description: "Moderately severe depressive symptoms",
  },
  severe: {
    label: "Severe",
    color: "error",
    range: "20-27",
    description: "Severe depressive symptoms",
  },
};

// Risk levels
export const RISK_LEVELS = {
  low: {
    label: "Low",
    color: "success",
    description: "Continue regular self-care practices",
  },
  moderate: {
    label: "Moderate",
    color: "warning",
    description: "Consider speaking with a mental health professional",
  },
  high: {
    label: "High",
    color: "error",
    description: "Please reach out to a mental health professional",
  },
};

// Trend types
export const TREND_TYPES = {
  first_assessment: {
    label: "First Assessment",
    icon: "PlusCircle",
    color: "primary",
  },
  significant_improvement: {
    label: "Significant Improvement",
    icon: "TrendingDown",
    color: "success",
  },
  mild_improvement: {
    label: "Improvement",
    icon: "TrendingDown",
    color: "success",
  },
  no_change: {
    label: "No Change",
    icon: "Minus",
    color: "gray",
  },
  worsening: {
    label: "Worsening",
    icon: "TrendingUp",
    color: "warning",
  },
};

// Crisis helpline
export const CRISIS_HELPLINE = {
  name: "KIRAN Mental Health Helpline",
  number: "1800-599-0019",
  message: "If you are in India, contact KIRAN Mental Health Helpline: 1800-599-0019",
};

// Voice recording paragraph
export const VOICE_RECORDING_PARAGRAPH = `I am taking a moment to check in with myself today. It is important to acknowledge how I am feeling, whatever those feelings may be. Each day brings new opportunities for growth and self-care. I am taking this step towards better understanding my mental health and well-being.`;

// Voice recording settings
export const VOICE_RECORDING = {
  maxDuration: 15,
  minDuration: 3,
};

// Navigation items
export const NAV_ITEMS = [
  { path: "/", label: "Home", icon: "Home" },
  { path: "/register", label: "Get Started", icon: "UserPlus" },
  { path: "/history", label: "History", icon: "History" },
  { path: "/privacy", label: "Privacy", icon: "Shield" },
];

// Disclaimer text
export const DISCLAIMER = `This tool is for screening purposes only and is not a clinical diagnosis. 
If you are experiencing a mental health emergency, please contact emergency services or a crisis helpline immediately.`;

// Privacy notice
export const PRIVACY_NOTICE = {
  title: "Your Privacy Matters",
  points: [
    "Your responses are stored securely and are only used to provide personalized feedback",
    "Audio recordings are processed in real-time and are NOT stored",
    "Only emotion labels and confidence scores are saved from voice analysis",
    "You can request deletion of your data at any time",
    "Your information is never shared with third parties",
  ],
};
