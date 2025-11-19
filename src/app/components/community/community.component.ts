import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-community',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="community-container">
      <h2>
        <img src="/icons/users.svg" alt="Comunidade" class="icon icon-24 icon-dark-invert" />
        Comunidade Fitness
      </h2>
      <p class="subtitle">Conecte-se com outros praticantes, acompanhe treinos e compare seu progresso!</p>

      <!-- Barra de busca -->
      <div class="search-section">
        <input 
          [(ngModel)]="searchTerm" 
          (input)="searchUsers()"
          placeholder="Buscar usuários na comunidade..."
          class="search-input"
        />
      </div>

      <!-- Loading -->
      <div *ngIf="loading" class="loading">
        🔄 Carregando comunidade...
      </div>

      <!-- Erro -->
      <div *ngIf="error" class="error">
        ❌ {{ error }}
      </div>

      <!-- Lista de usuários da comunidade -->
      <div *ngIf="!loading && !error" class="community-grid">
        <div *ngFor="let user of communityUsers" class="user-card">
          <div class="user-header">
            <div class="avatar">
              <img *ngIf="user.avatar" [src]="user.avatar" [alt]="user.name" />
              <div *ngIf="!user.avatar" class="avatar-placeholder">
                {{ user.name.charAt(0).toUpperCase() }}
              </div>
            </div>
            <div class="user-info">
              <h3>{{ user.name }}</h3>
              <p *ngIf="user.bio" class="bio">{{ user.bio }}</p>
              <p class="join-date">Membro desde {{ user.createdAt | date:'MMM yyyy' }}</p>
            </div>
          </div>

          <div class="user-stats">
            <div class="stat">
              <span class="stat-number">{{ user._count?.workoutSessions || 0 }}</span>
              <span class="stat-label">Treinos</span>
            </div>
            <div class="stat">
              <span class="stat-number">{{ user._count?.followers || 0 }}</span>
              <span class="stat-label">Seguidores</span>
            </div>
            <div class="stat">
              <span class="stat-number">{{ user._count?.following || 0 }}</span>
              <span class="stat-label">Seguindo</span>
            </div>
          </div>

          <div class="user-actions">
            <button 
              class="btn-follow"
              (click)="toggleFollow(user)"
              [disabled]="followLoading"
            >
              {{ isFollowing(user.id) ? '✅ Seguindo' : '➕ Seguir' }}
            </button>
            <button 
              class="btn-compare"
              (click)="viewProfile(user)"
            >
              👁️ Ver Perfil
            </button>
            <button 
              class="btn-compare"
              (click)="compareWithUser(user)"
            >
              📊 Comparar
            </button>
          </div>
        </div>
      </div>

      <!-- Seção de feed da comunidade -->
      <div class="feed-section" *ngIf="!loading">
        <h3>🔥 Feed da Comunidade</h3>
        <div *ngFor="let workout of communityFeed" class="workout-post">
          <div class="post-header">
            <div class="user-info">
              <div class="avatar-small">
                {{ workout.user?.name?.charAt(0).toUpperCase() }}
              </div>
              <div>
                <strong>{{ workout.user?.name }}</strong>
                <span class="workout-name">completou: {{ workout.workoutTemplate?.name }}</span>
                <div class="post-date">{{ workout.date | date:'dd/MM/yyyy HH:mm' }}</div>
              </div>
            </div>
          </div>

          <div class="workout-details">
            <div class="workout-stats">
              <span class="stat">⏱️ {{ workout.duration }}min</span>
              <span class="stat">💪 {{ workout.exerciseLogs?.length || 0 }} exercícios</span>
              <span class="stat">🎯 {{ workout.workoutTemplate?.difficulty }}</span>
            </div>
            <p *ngIf="workout.notes" class="workout-notes">{{ workout.notes }}</p>
          </div>

          <div class="post-actions">
            <button 
              class="btn-comment"
              (click)="toggleComments(workout.id)"
            >
              💬 {{ workout._count?.comments || 0 }} comentários
            </button>
            <button 
              class="btn-compare"
              (click)="compareWorkout(workout)"
            >
              📊 Comparar desempenho
            </button>
          <!-- Seção de comentários -->
          <div *ngIf="showComments[workout.id]" class="comments-section">
            <div class="add-comment">
              <input 
                [(ngModel)]="newComment[workout.id]"
                placeholder="Adicione um comentário motivacional..."
                class="comment-input"
              />
              <button 
                (click)="addComment(workout.id)"
                class="btn-send"
                [disabled]="!(newComment[workout.id] || '').trim()"
              >
                Enviar
              </button>
            </div>
            
            <div *ngFor="let comment of workoutComments[workout.id]" class="comment">
              <div class="comment-user">{{ (comment.user || {}).name || '' }}</div>
              <div class="comment-content">{{ comment.content }}</div>
              <div class="comment-date">{{ comment.createdAt | date:'dd/MM HH:mm' }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .community-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .subtitle {
      color: #666;
      margin-bottom: 20px;
    }

    .search-section {
      margin-bottom: 20px;
    }

    .search-input {
      width: 100%;
      max-width: 400px;
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 8px;
      font-size: 16px;
    }

    .community-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }

    .user-card {
      border: 1px solid #ddd;
      border-radius: 12px;
      padding: 20px;
      background: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      transition: transform 0.2s;
    }

    .user-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }

    .user-header {
      display: flex;
      align-items: center;
      margin-bottom: 15px;
    }

    .avatar {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      margin-right: 15px;
      overflow: hidden;
    }

    .avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .avatar-placeholder {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 18px;
    }

    .user-info h3 {
      margin: 0 0 5px 0;
      color: #333;
    }

    .bio {
      color: #666;
      font-size: 14px;
      margin: 5px 0;
    }

    .join-date {
      color: #999;
      font-size: 12px;
      margin: 0;
    }

    .user-stats {
      display: flex;
      justify-content: space-around;
      margin: 15px 0;
      padding: 15px;
      background: #f8f9fa;
      border-radius: 8px;
    }

    .stat {
      text-align: center;
    }

    .stat-number {
      display: block;
      font-size: 20px;
      font-weight: bold;
      color: #007bff;
    }

    .stat-label {
      font-size: 12px;
      color: #666;
    }

    .user-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .btn-follow, .btn-compare, .btn-comment, .btn-send {
      padding: 8px 16px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s;
    }

    .btn-follow {
      background: #28a745;
      color: white;
    }

    .btn-follow:hover {
      background: #218838;
    }

    .btn-compare {
      background: #007bff;
      color: white;
    }

    .btn-compare:hover {
      background: #0056b3;
    }

    .feed-section {
      margin-top: 40px;
    }

    .workout-post {
      border: 1px solid #ddd;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 20px;
      background: white;
    }

    .post-header {
      display: flex;
      align-items: center;
      margin-bottom: 15px;
    }

    .avatar-small {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      margin-right: 12px;
    }

    .workout-name {
      color: #666;
      margin-left: 8px;
    }

    .post-date {
      font-size: 12px;
      color: #999;
    }

    .workout-stats {
      display: flex;
      gap: 15px;
      margin: 10px 0;
    }

    .workout-stats .stat {
      background: #f8f9fa;
      padding: 5px 10px;
      border-radius: 15px;
      font-size: 14px;
    }

    .workout-notes {
      font-style: italic;
      color: #666;
      margin: 10px 0;
    }

    .post-actions {
      display: flex;
      gap: 10px;
      margin-top: 15px;
    }

    .btn-comment {
      background: #6c757d;
      color: white;
    }

    .comments-section {
      margin-top: 15px;
      padding-top: 15px;
      border-top: 1px solid #eee;
    }

    .add-comment {
      display: flex;
      gap: 10px;
      margin-bottom: 15px;
    }

    .comment-input {
      flex: 1;
      padding: 8px 12px;
      border: 1px solid #ddd;
      border-radius: 20px;
    }

    .btn-send {
      background: #28a745;
      color: white;
      border-radius: 20px;
    }

    .comment {
      margin-bottom: 10px;
      padding: 10px;
      background: #f8f9fa;
      border-radius: 8px;
    }

    .comment-user {
      font-weight: bold;
      font-size: 14px;
      color: #007bff;
    }

    .comment-content {
      margin: 5px 0;
    }

    .comment-date {
      font-size: 12px;
      color: #999;
    }

    .loading, .error {
      text-align: center;
      padding: 20px;
      font-size: 16px;
    }

    .error {
      color: #d63384;
      background: #ffe6e6;
      border-radius: 8px;
    }
  `]
})
export class CommunityComponent implements OnInit {
  communityUsers: any[] = [];
  communityFeed: any[] = [];
  followingList: number[] = [];
  searchTerm = '';
  loading = false;
  followLoading = false;
  error: string | null = null;
  
  // Estados para comentários
  showComments: { [key: number]: boolean } = {};
  newComment: { [key: number]: string } = {};
  workoutComments: { [key: number]: any[] } = {};

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadCommunityData();
  }

  loadCommunityData() {
    this.loading = true;
    this.error = null;

    // Carregar usuários da comunidade
    this.apiService.getCommunityUsers().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.communityUsers = response.data;
        }
      },
      error: (err) => {
        this.error = 'Erro ao carregar usuários da comunidade';
        console.error(err);
      }
    });

    // Carregar feed da comunidade
    this.apiService.getCommunityFeed().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.communityFeed = response.data;
        }
      },
      error: (err) => {
        this.error = 'Erro ao carregar feed da comunidade';
        console.error(err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  searchUsers() {
    if (this.searchTerm.trim()) {
      this.loading = true;
      this.apiService.searchCommunityUsers(this.searchTerm).subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.communityUsers = response.data;
          }
        },
        error: (err) => {
          this.error = 'Erro na busca';
          console.error(err);
        },
        complete: () => {
          this.loading = false;
        }
      });
    } else {
      this.loadCommunityData();
    }
  }

  toggleFollow(user: any) {
    this.followLoading = true;
    
    if (this.isFollowing(user.id)) {
      this.apiService.unfollowUser(1, user.id).subscribe({
        next: (response) => {
          if (response.success) {
            this.followingList = this.followingList.filter(id => id !== user.id);
          }
        },
        error: (err) => console.error('Erro ao parar de seguir:', err),
        complete: () => this.followLoading = false
      });
    } else {
      this.apiService.followUser(1, user.id).subscribe({
        next: (response) => {
          if (response.success) {
            this.followingList.push(user.id);
          }
        },
        error: (err) => console.error('Erro ao seguir:', err),
        complete: () => this.followLoading = false
      });
    }
  }

  isFollowing(userId: number): boolean {
    return this.followingList.includes(userId);
  }

  viewProfile(user: any) {
    // Implementar navegação para perfil do usuário
    console.log('Ver perfil de:', user.name);
  }

  compareWithUser(user: any) {
    // Implementar comparativo de exercícios
    console.log('Comparar com:', user.name);
  }

  toggleComments(workoutId: number) {
    this.showComments[workoutId] = !this.showComments[workoutId];
    
    if (this.showComments[workoutId] && !this.workoutComments[workoutId]) {
      this.loadComments(workoutId);
    }
  }

  loadComments(workoutId: number) {
    this.apiService.getWorkoutComments(workoutId).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.workoutComments[workoutId] = response.data;
        }
      },
      error: (err) => console.error('Erro ao carregar comentários:', err)
    });
  }

  addComment(workoutId: number) {
    const content = this.newComment[workoutId]?.trim();
    if (!content) return;

    this.apiService.addWorkoutComment(1, workoutId, content).subscribe({
      next: (response) => {
        if (response.success) {
          this.loadComments(workoutId);
          this.newComment[workoutId] = '';
        }
      },
      error: (err) => console.error('Erro ao adicionar comentário:', err)
    });
  }

  compareWorkout(workout: any) {
    // Implementar comparativo específico do treino
    console.log('Comparar treino:', workout);
  }
}
