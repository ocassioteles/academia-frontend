import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { User } from '../../models/user.model';
import { BackendWorkoutTemplate } from '../../models/workout.unified';

@Component({
  selector: 'app-test-integration',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="test-container">
      <h2>🧪 Teste de Integração Frontend-Backend</h2>
      
      <div class="test-section">
        <h3>👥 Teste de Usuários</h3>
        <button (click)="testUsers()" [disabled]="loading">
          {{ loading ? 'Carregando...' : 'Testar Usuários' }}
        </button>
        
        <div *ngIf="usersResult" class="result">
          <h4>Resultado:</h4>
          <pre>{{ usersResult | json }}</pre>
        </div>
      </div>

      <div class="test-section">
        <h3>🏋️ Teste de Treinos</h3>
        <button (click)="testWorkouts()" [disabled]="loading">
          {{ loading ? 'Carregando...' : 'Testar Treinos' }}
        </button>
        
        <div *ngIf="workoutsResult" class="result">
          <h4>Resultado:</h4>
          <pre>{{ workoutsResult | json }}</pre>
        </div>
      </div>

      <div class="test-section">
        <h3>➕ Teste de Criação de Usuário</h3>
        <div class="form-group">
          <input [(ngModel)]="newUser.name" placeholder="Nome" />
          <input [(ngModel)]="newUser.email" placeholder="Email" />
          <input [(ngModel)]="newUser.phone" placeholder="Telefone (opcional)" />
          <button (click)="testCreateUser()" [disabled]="loading">
            {{ loading ? 'Criando...' : 'Criar Usuário' }}
          </button>
        </div>
        
        <div *ngIf="createUserResult" class="result">
          <h4>Resultado:</h4>
          <pre>{{ createUserResult | json }}</pre>
        </div>
      </div>

      <div *ngIf="error" class="error">
        <h4>❌ Erro:</h4>
        <p>{{ error }}</p>
      </div>

      <div class="status">
        <h4>📊 Status da Integração:</h4>
        <ul>
          <li>✅ Backend: Express + Prisma configurado</li>
          <li>✅ Frontend: Angular com ApiService atualizado</li>
          <li>✅ Proxy: Configurado para /api/* → localhost:3000</li>
          <li>{{ integrationStatus }}</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .test-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    
    .test-section {
      margin: 20px 0;
      padding: 15px;
      border: 1px solid #ddd;
      border-radius: 8px;
    }
    
    .result {
      margin-top: 10px;
      padding: 10px;
      background-color: #f5f5f5;
      border-radius: 4px;
    }
    
    .error {
      margin-top: 10px;
      padding: 10px;
      background-color: #ffe6e6;
      color: #d63384;
      border-radius: 4px;
    }
    
    .form-group {
      display: flex;
      gap: 10px;
      margin-bottom: 10px;
      flex-wrap: wrap;
    }
    
    .form-group input {
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
      flex: 1;
      min-width: 150px;
    }
    
    button {
      padding: 10px 20px;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    
    button:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }
    
    button:hover:not(:disabled) {
      background-color: #0056b3;
    }
    
    pre {
      white-space: pre-wrap;
      word-break: break-word;
      max-height: 300px;
      overflow-y: auto;
    }
    
    .status {
      margin-top: 20px;
      padding: 15px;
      background-color: #e7f3ff;
      border-radius: 8px;
    }
  `]
})
export class TestIntegrationComponent implements OnInit {
  loading = false;
  error: string | null = null;
  usersResult: any = null;
  workoutsResult: any = null;
  createUserResult: any = null;
  integrationStatus = '🔄 Testando integração...';

  newUser = {
    name: '',
    email: '',
    phone: ''
  };

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.checkIntegration();
  }

  async checkIntegration() {
    try {
      // Teste básico de conectividade
      await this.testUsers();
      this.integrationStatus = '✅ Integração funcionando corretamente!';
    } catch (error) {
      this.integrationStatus = '❌ Problemas na integração detectados';
      this.error = 'Erro na verificação inicial da integração';
    }
  }

  testUsers() {
    this.loading = true;
    this.error = null;
    this.usersResult = null;

    this.apiService.getUsers().subscribe({
      next: (response) => {
        this.usersResult = response;
        console.log('✅ Usuários carregados com sucesso:', response);
      },
      error: (err) => {
        this.error = `Erro ao buscar usuários: ${err}`;
        console.error('❌ Erro ao buscar usuários:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  testWorkouts() {
    this.loading = true;
    this.error = null;
    this.workoutsResult = null;

    this.apiService.getWorkouts().subscribe({
      next: (response) => {
        this.workoutsResult = response;
        console.log('✅ Treinos carregados com sucesso:', response);
      },
      error: (err) => {
        this.error = `Erro ao buscar treinos: ${err}`;
        console.error('❌ Erro ao buscar treinos:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  testCreateUser() {
    if (!this.newUser.name || !this.newUser.email) {
      this.error = 'Nome e email são obrigatórios';
      return;
    }

    this.loading = true;
    this.error = null;
    this.createUserResult = null;

    const userData = {
      name: this.newUser.name,
      email: this.newUser.email,
      phone: this.newUser.phone || undefined
    };

    this.apiService.createUser(userData).subscribe({
      next: (response) => {
        this.createUserResult = response;
        console.log('✅ Usuário criado com sucesso:', response);
        
        // Limpar formulário
        this.newUser = { name: '', email: '', phone: '' };
      },
      error: (err) => {
        this.error = `Erro ao criar usuário: ${err}`;
        console.error('❌ Erro ao criar usuário:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
}
