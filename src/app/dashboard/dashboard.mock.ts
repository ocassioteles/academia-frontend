import { Workout, WeeklyStats, Exercise, Set } from '../models/workout.unified';

export const MOCK_WEEKLY_STATS: WeeklyStats = {
  totalWorkouts: 4,
  totalTime: 240,
  avgWorkoutTime: 60,
  strongestLift: { exercise: 'Agachamento', weight: 120 }
};

export const MOCK_RECENT_WORKOUTS: Workout[] = [
  {
    id: 'w1',
    name: 'Treino A - Superior',
    date: new Date(2023, 9, 15), // 15 de outubro de 2023
    duration: 65,
    exercises: [
      {
        id: 'ex1',
        name: 'Supino Reto',
        muscleGroup: 'Peito',
        sets: [
          { reps: 12, weight: 60 },
          { reps: 10, weight: 70 },
          { reps: 8, weight: 80 }
        ]
      },
      {
        id: 'ex2',
        name: 'Puxada Frontal',
        muscleGroup: 'Costas',
        sets: [
          { reps: 12, weight: 50 },
          { reps: 10, weight: 60 },
          { reps: 8, weight: 70 }
        ]
      },
      {
        id: 'ex3',
        name: 'Desenvolvimento',
        muscleGroup: 'Ombros',
        sets: [
          { reps: 12, weight: 30 },
          { reps: 10, weight: 35 },
          { reps: 8, weight: 40 }
        ]
      }
    ]
  },
  {
    id: 'w2',
    name: 'Treino B - Inferior',
    date: new Date(2023, 9, 17), // 17 de outubro de 2023
    duration: 55,
    exercises: [
      {
        id: 'ex4',
        name: 'Agachamento',
        muscleGroup: 'Quadríceps',
        sets: [
          { reps: 12, weight: 100 },
          { reps: 10, weight: 110 },
          { reps: 8, weight: 120 }
        ]
      },
      {
        id: 'ex5',
        name: 'Leg Press',
        muscleGroup: 'Quadríceps',
        sets: [
          { reps: 15, weight: 150 },
          { reps: 12, weight: 180 },
          { reps: 10, weight: 200 }
        ]
      },
      {
        id: 'ex6',
        name: 'Stiff',
        muscleGroup: 'Posterior de Coxa',
        sets: [
          { reps: 12, weight: 60 },
          { reps: 10, weight: 70 },
          { reps: 8, weight: 80 }
        ]
      }
    ]
  },
  {
    id: 'w3',
    name: 'Treino C - Cardio',
    date: new Date(2023, 9, 19), // 19 de outubro de 2023
    duration: 40,
    exercises: [
      {
        id: 'ex7',
        name: 'Esteira',
        muscleGroup: 'Cardio',
        sets: [
          { reps: 1, weight: 0 } // Representa 20 minutos de corrida
        ]
      },
      {
        id: 'ex8',
        name: 'Bicicleta',
        muscleGroup: 'Cardio',
        sets: [
          { reps: 1, weight: 0 } // Representa 15 minutos de pedalada
        ]
      },
      {
        id: 'ex9',
        name: 'Pular Corda',
        muscleGroup: 'Cardio',
        sets: [
          { reps: 3, weight: 0 } // Representa 3 séries de 1 minuto
        ]
      }
    ]
  }
];
