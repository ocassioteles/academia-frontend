import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { User, ApiResponse } from '../models/user.model';
import { Workout, Exercise } from '../models/workout.unified';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = '/api';
  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) { }

  // Método privado para tratamento de erros
  private handleError(error: any): Observable<never> {
    console.error('Erro na API:', error);
    let errorMessage = 'Erro desconhecido';
    
    if (error.error instanceof ErrorEvent) {
      // Erro do lado do cliente
      errorMessage = `Erro: ${error.error.message}`;
    } else {
      // Erro do lado do servidor
      errorMessage = `Código: ${error.status}\nMensagem: ${error.message}`;
    }
    
    return throwError(() => errorMessage);
  }


  // === USUÁRIOS ===
  
  // Buscar todos os usuários
  getUsers(): Observable<ApiResponse<User[]>> {
    console.log('ApiService: Buscando usuários da API real.');
    return this.http.get<ApiResponse<User[]>>(`${this.baseUrl}/users`)
      .pipe(catchError(this.handleError));
  }

  // Buscar usuário por ID
  getUserById(id: number): Observable<ApiResponse<User>> {
    console.log(`ApiService: Buscando usuário ID ${id} da API real.`);
    return this.http.get<ApiResponse<User>>(`${this.baseUrl}/users/${id}`)
      .pipe(catchError(this.handleError));
  }

  // Criar novo usuário
  createUser(user: Omit<User, 'id'>): Observable<ApiResponse<User>> {
    console.log('ApiService: Criando novo usuário na API real.');
    return this.http.post<ApiResponse<User>>(`${this.baseUrl}/users`, user, this.httpOptions)
      .pipe(catchError(this.handleError));
  }

  // Atualizar usuário
  updateUser(id: number, user: Partial<User>): Observable<ApiResponse<User>> {
    console.log(`ApiService: Atualizando usuário ID ${id} na API real.`);
    return this.http.put<ApiResponse<User>>(`${this.baseUrl}/users/${id}`, user, this.httpOptions)
      .pipe(catchError(this.handleError));
  }

  // Deletar usuário
  deleteUser(id: number): Observable<ApiResponse<any>> {
    console.log(`ApiService: Deletando usuário ID ${id} da API real.`);
    return this.http.delete<ApiResponse<any>>(`${this.baseUrl}/users/${id}`)
      .pipe(catchError(this.handleError));
  }

  // === TREINOS ===
  
  // Buscar todos os treinos
  getWorkouts(): Observable<ApiResponse<Workout[]>> {
    console.log('ApiService: Buscando treinos da API real.');
    return this.http.get<ApiResponse<Workout[]>>(`${this.baseUrl}/workouts`)
      .pipe(catchError(this.handleError));
  }

  // Buscar treino por ID
  getWorkoutById(id: number): Observable<ApiResponse<Workout>> {
    console.log(`ApiService: Buscando treino ID ${id} da API real.`);
    return this.http.get<ApiResponse<any>>(`${this.baseUrl}/workouts/${id}`)
      .pipe(catchError(this.handleError));
  }

  // Buscar treinos por usuário
  getWorkoutsByUserId(userId: number): Observable<ApiResponse<any[]>> {
    console.log(`ApiService: Buscando treinos do usuário ID ${userId} da API real.`);
    return this.http.get<ApiResponse<any[]>>(`${this.baseUrl}/workouts/user/${userId}`)
      .pipe(catchError(this.handleError));
  }

  // Criar novo treino
  createWorkout(workout: any): Observable<ApiResponse<any>> {
    console.log('ApiService: Criando novo treino na API real.');
    return this.http.post<ApiResponse<any>>(`${this.baseUrl}/workouts`, workout, this.httpOptions)
      .pipe(catchError(this.handleError));
  }

  // Atualizar treino
  updateWorkout(id: number, workout: Partial<any>): Observable<ApiResponse<any>> {
    console.log(`ApiService: Atualizando treino ID ${id} na API real.`);
    return this.http.put<ApiResponse<any>>(`${this.baseUrl}/workouts/${id}`, workout, this.httpOptions)
      .pipe(catchError(this.handleError));
  }

  // Deletar treino
  deleteWorkout(id: number): Observable<ApiResponse<any>> {
    console.log(`ApiService: Deletando treino ID ${id} da API real.`);
    return this.http.delete<ApiResponse<any>>(`${this.baseUrl}/workouts/${id}`)
      .pipe(catchError(this.handleError));
  }

  // === MÉTODOS PARA COMUNIDADE ===
  getCommunityUsers(page = 1, limit = 20): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.baseUrl}/community/users?page=${page}&limit=${limit}`).pipe(
      catchError(this.handleError)
    );
  }

  searchCommunityUsers(search: string, page = 1, limit = 20): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.baseUrl}/community/users?search=${search}&page=${page}&limit=${limit}`).pipe(
      catchError(this.handleError)
    );
  }

  followUser(followerId: number, followingId: number): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.baseUrl}/community/follow`, {
      followerId,
      followingId
    }).pipe(
      catchError(this.handleError)
    );
  }

  unfollowUser(followerId: number, followingId: number): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.baseUrl}/community/unfollow`, {
      body: { followerId, followingId }
    }).pipe(
      catchError(this.handleError)
    );
  }

  getFollowers(userId: number): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.baseUrl}/community/followers/${userId}`).pipe(
      catchError(this.handleError)
    );
  }

  getFollowing(userId: number): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.baseUrl}/community/following/${userId}`).pipe(
      catchError(this.handleError)
    );
  }

  getCommunityFeed(page = 1, limit = 10): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.baseUrl}/community/feed?page=${page}&limit=${limit}`).pipe(
      catchError(this.handleError)
    );
  }

  addWorkoutComment(userId: number, workoutSessionId: number, content: string): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.baseUrl}/community/comments`, {
      userId,
      workoutSessionId,
      content
    }).pipe(
      catchError(this.handleError)
    );
  }

  getWorkoutComments(workoutSessionId: number): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.baseUrl}/community/comments/${workoutSessionId}`).pipe(
      catchError(this.handleError)
    );
  }

  compareExercisePerformance(userId1: number, userId2: number, exerciseTemplateId: number): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.baseUrl}/community/compare?user1=${userId1}&user2=${userId2}&exercise=${exerciseTemplateId}`).pipe(
      catchError(this.handleError)
    );
  }
}
