/**
 * Arquivo unificado para interfaces relacionadas a treinos
 * Este arquivo centraliza as definições de interfaces para evitar duplicação
 */

// Interface para um conjunto (série) de exercício
export interface Set {
  reps: number;
  weight: number;
}

// Interface para um exercício
export interface Exercise {
  id?: string;         // ID único do exercício (usado no dashboard)
  name: string;        // Nome do exercício
  muscleGroup?: string; // Grupo muscular trabalhado (usado no dashboard)
  sets: Set[] | number; // Pode ser um array de Set (dashboard) ou número de séries (API)
  reps?: string | number; // Pode ser uma string (API) ou número (dashboard)
  weight?: number;     // Peso utilizado (opcional)
}

// Interface para um treino
export interface Workout {
  id: string | number; // ID pode ser string (dashboard) ou number (API)
  name: string;        // Nome do treino
  date?: Date;         // Data do treino (usado no dashboard)
  duration?: number;   // Duração em minutos
  exercises: Exercise[]; // Lista de exercícios
  
  // Campos específicos da API
  userId?: number;     // ID do usuário (usado na API)
  description?: string; // Descrição do treino (usado na API)
  difficulty?: string;  // Nível de dificuldade (usado na API)
}

// Interface para estatísticas semanais
export interface WeeklyStats {
  totalWorkouts: number;
  totalTime: number;
  avgWorkoutTime: number;
  strongestLift: { exercise: string; weight: number };
}