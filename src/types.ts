export type Guide = {
  id: number;
  title: string;
  desc: string;
  tags: string[];
  img: string;
}

export type GuideInfo = {
  guideID: number;
  text: string[];
}

export type Status = 'planned' | 'completed';

export type Priority = 'high' | 'medium' | 'low';

export type RiskLevel = 'low' | 'medium' | 'high';

export type FishSpecies = 'perch' | 'pike' | 'walleye' | 'bream' | 'carp' | 'roach' | 'other';

export type IceThickness = {
  location: string;
  thickness: number; // in cm
  date: Date;
  notes?: string;
}

export type FishingLocation = {
  id: number;
  latitude: number;
  longitude: number;
  name: string;
  type: 'fishing_hole' | 'catch_location' | 'danger_zone' | 'shelter' | 'safe_path' | 'crack';
  iceThickness?: number;
  catches?: Catch[];
  notes?: string;
  photos?: string[];
  date: Date;
}

export type Catch = {
  id: number;
  species: FishSpecies;
  size?: number; // in cm
  weight?: number; // in kg
  time: Date;
  location: string;
  bait?: string;
  technique?: string;
}

export const backColorPriority: Record<string, string> = {
  'low': 'rgba(24, 120, 50, 1)',
  'medium': 'rgba(166, 128, 37, 1)',
  'high': 'rgba(163, 42, 42, 1)',
}

export const backColorStatus: Record<string, string> = {
  'planned': 'rgba(0, 82, 138, 1)',
  'completed': 'rgba(24, 120, 50, 1)',
}

export type SafetyChecklistItem = {
  id: string;
  title: string;
  checked: boolean;
  required: boolean;
}

export type FishingTrip = {
  id: number;
  title: string;
  description: string;
  status: Status;
  location: string;
  startDate: Date;
  endDate: Date;
  riskLevel: RiskLevel;
  weather?: {
    temperature: number;
    windSpeed: number;
    conditions: string;
  };
  iceThickness?: number; // in cm
  safetyChecklist: SafetyChecklistItem[];
  catches: Catch[];
  notes?: string;
  photos?: string[];
  techniques?: string[];
  gear?: string[];
}

export type MyCatch = {
  id: number;
  species: string;
  weight?: number; // in kg or g
  length?: number; // in cm
  quantity: number;
  description: string;
  photos?: string[]; // array of photo URIs
}

export type StatusTask = 'to do' | 'done';

export type Task = {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  status: StatusTask;
}
