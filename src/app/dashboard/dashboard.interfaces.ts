export interface Workout {
  id: string;
  name: string;
  date: Date;
  duration: number;
  exercises: Exercise[];
}

export interface Exercise {
  id: string;
  name: string;
  sets: Set[];
  muscleGroup: string;
}

export interface Set {
  reps: number;
  weight: number;
}

export interface WeeklyStats {
  totalWorkouts: number;
  totalTime: number;
  avgWorkoutTime: number;
  strongestLift: { exercise: string; weight: number };
}
