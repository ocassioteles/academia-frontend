import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { User, ApiResponse } from '../models/user.model';
import { Workout, Exercise } from '../models/workout.unified';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = '/api';

  constructor(private http: HttpClient) { }

  // --- Mock Data ---
  private mockUsers: User[] = [
    {
      id: 1,
      name: 'Alice Mock',
      email: 'alice@mock.com',
      phone: '11987654321',
      createdAt: new Date().toISOString() // Exemplo de data de criação
    },
    {
      id: 2,
      name: 'Bob Mock',
      email: 'bob@mock.com',
      phone: '21912345678',
      createdAt: new Date().toISOString()
    },
    {
      id: 3,
      name: 'Charlie Mock',
      email: 'charlie@mock.com',
      phone: '31998765432',
      createdAt: new Date().toISOString()
    },
  ];

  private mockWorkouts: Workout[] = [
    {
      id: 101,
      userId: 1, // Associado à Alice Mock
      name: 'Treino de Força Superior',
      description: 'Rotina focada em peito, costas e braços.',
      duration: 60,
      difficulty: 'Moderado',
      exercises: [
        { name: 'Supino Reto', sets: 3, reps: '8-12', weight: 50 },
        { name: 'Remada Curvada', sets: 3, reps: '8-12', weight: 40 },
        { name: 'Desenvolvimento Ombro', sets: 3, reps: '10-15', weight: 20 }
      ]
    },
    {
      id: 102,
      userId: 1, // Associado à Alice Mock
      name: 'Cardio Intenso',
      description: 'Sessão de cardio de alta intensidade.',
      duration: 30,
      difficulty: 'Difícil',
      exercises: [
        { name: 'Corrida', sets: 1, reps: '20 minutos', weight: undefined },
        { name: 'Corda', sets: 5, reps: '1 minuto', weight: undefined }
      ]
    },
    {
      id: 103,
      userId: 2, // Associado ao Bob Mock
      name: 'Yoga para Iniciantes',
      description: 'Série de posturas básicas de yoga para flexibilidade.',
      duration: 45,
      difficulty: 'Fácil',
      exercises: [
        { name: 'Saudação ao Sol', sets: 5, reps: 'completa', weight: undefined },
        { name: 'Cachorro Olhando Para Baixo', sets: 3, reps: '30 segundos', weight: undefined }
      ]
    },
  ];
  // --- End Mock Data ---


  // Users
  getUsers(): Observable<ApiResponse<User[]>> {
    console.log('ApiService: Retornando usuários mockados.');
    // Retorna um Observable que emite um objeto ApiResponse contendo o array de usuários mockados
    return of({ success: true, data: this.mockUsers, total: this.mockUsers.length });
  }

  getUserById(id: number): Observable<ApiResponse<User>> {
    console.log(`ApiService: Retornando usuário mockado com ID ${id}.`);
    const user = this.mockUsers.find(u => u.id === id);
    if (user) {
      return of({ success: true, data: user });
    }
    return of({ success: false, data: undefined, message: 'User mockado não encontrado.' });
  }

  // Workouts
  getWorkouts(): Observable<ApiResponse<Workout[]>> {
    console.log('ApiService: Retornando treinos mockados.');
    return of({ success: true, data: this.mockWorkouts, total: this.mockWorkouts.length });
  }

  getWorkoutsByUserId(userId: number): Observable<ApiResponse<Workout[]>> {
    console.log(`ApiService: Retornando treinos mockados para o usuário ID ${userId}.`);
    const userWorkouts = this.mockWorkouts.filter(w => w.userId === userId);
    return of({ success: true, data: userWorkouts, total: userWorkouts.length });
  }
}
