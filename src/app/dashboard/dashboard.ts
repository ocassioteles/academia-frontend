import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Workout, WeeklyStats } from '../models/workout.unified';
import { MOCK_RECENT_WORKOUTS, MOCK_WEEKLY_STATS } from './dashboard.mock';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  userName = 'Usuário';
  currentDate = new Date();
  motivationalQuote = 'O corpo alcança o que a mente acredita.';

  weeklyStats: WeeklyStats = MOCK_WEEKLY_STATS;
  recentWorkouts: Workout[] = MOCK_RECENT_WORKOUTS;

  ngOnInit() {
    console.log('Dashboard iniciado');
  }

  startNewWorkout() {
    console.log('Iniciando novo treino...');
  }

  viewHistory() {
    console.log('Visualizando histórico...');
  }

  viewProgress() {
    console.log('Visualizando progresso...');
  }

  viewAllWorkouts() {
    console.log('Visualizando todos os treinos...');
  }

  viewWorkout(workoutId: string | number) {
    console.log(`Visualizando treino ${workoutId}...`);
  }

  repeatWorkout(workoutId: string | number) {
    console.log(`Repetindo treino ${workoutId}...`);
  }
}
