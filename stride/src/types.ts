export type RunType = 'Easy' | 'Long' | 'Intervals' | 'Tempo' | 'Recovery' | 'Trail' | 'Race' | 'Warmup' | 'Cooldown';

export interface WorkoutStep {
  id: string;
  type: RunType;
  distance: number; // miles
  pace?: string; // e.g. "7:30"
  notes?: string;
  isIntervalSet?: boolean;
  reps?: number;
  recoveryDistance?: number;
}

export interface Workout {
  id: string;
  title: string;
  date: string;
  steps: WorkoutStep[];
  totalDistance: number;
}
