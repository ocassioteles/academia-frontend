export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  weight?: number;
}

export interface Workout {
  id: number;
  userId: number;
  name: string;
  description?: string;
  duration?: number;
  difficulty?: string;
  exercises: Exercise[];
}
