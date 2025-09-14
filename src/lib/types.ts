export interface UserProfile {
  name: string;
  age: number;
  email?: string;
  heightCm?: number;
  weightKg?: number;
  country?: string;
  lifestyle: {
    dietType: 'omnivore' | 'vegetarian' | 'vegan' | 'other';
    activityLevel: 'sedentary' | 'light' | 'moderate' | 'active';
    sleepHours: number;
  };
  cycle: {
    lastPeriodStartISO?: string;
    cycleLengthDays?: number;
    avgDurationDays?: number;
  };
  goals: string[];
}

export interface SymptomQueryResult {
  causes: string[];
  severity: 'mild' | 'moderate' | 'severe';
  redFlags: string[];
  precautions: string[];
  remedies: string[];
  whenToSeekCare: string[];
}

export interface SymptomQuery {
  id: string;
  text: string;
  timestampISO: string;
  result: SymptomQueryResult;
}

export interface TriageResult {
  id: string;
  area: string;
  score: number;
  level: 'mild' | 'moderate' | 'severe';
  suggestions: string[];
  timestampISO: string;
}

export interface YogaSession {
  id: string;
  pose: string;
  bestAccuracy: number;
  totalHoldSec: number;
  dateISO: string;
}

export interface Reminders {
  water: {
    enabled: boolean;
    targetMl: number;
  };
  sleep: {
    enabled: boolean;
    bedtime: string; // "HH:mm"
  };
}

export interface DailyTipsSeen {
  [dateISO: string]: boolean;
}

// Content JSON types
export interface Condition {
  id: string;
  name: string;
  brief: string;
  causes: string[];
  precautions: string[];
  lifestyleTips: string[];
  homeRemedies: string[];
  redFlags: string[];
  assessmentQuestions?: { id: string, text: string }[];
}

export interface YogaPose {
  id: string;
  name: string;
  steps: string[];
  benefits: string[];
  contraindications: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  media: string;
}

export interface HomeRemedies {
  [symptom: string]: string[];
}

export interface EmergencyContact {
  country: string;
  emergencyNumber: string;
  helplines: {
    name: string;
    phone: string;
  }[];
}
