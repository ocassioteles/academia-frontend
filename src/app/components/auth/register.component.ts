import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-container">
      <h2>Registrar</h2>

      <form (ngSubmit)="onSubmit()" #f="ngForm">
        <label>Nome</label>
        <input name="name" type="text" [(ngModel)]="name" required />

        <label>Email</label>
        <input name="email" type="email" [(ngModel)]="email" required />

        <label>Senha</label>
        <input name="password" type="password" [(ngModel)]="password" required minlength="6" />

        <button type="submit" [disabled]="loading">{{ loading ? 'Registrando...' : 'Criar conta' }}</button>
        <div *ngIf="error" class="error">{{ error }}</div>
      </form>

      <p>Já tem conta? <a (click)="gotoLogin()">Entrar</a></p>
    </div>
  `,
  styles: [`
    .auth-container { max-width: 380px; margin: 40px auto; display: flex; flex-direction: column; gap: 12px; }
    form { display: flex; flex-direction: column; gap: 8px; }
    input { padding: 8px; }
    button { padding: 10px; cursor: pointer; }
    .error { color: #c0392b; margin-top: 8px; }
  `]
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    this.loading = true;
    this.error = '';
    this.auth.register(this.name, this.email, this.password).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/home']);
      },
      error: (err: any) => {
        this.loading = false;
        console.error('Erro ao registrar:', err);
        // Mostra mensagem vinda do backend se existir (ex.: 409 Email já registrado)
        this.error = (err?.error?.message || err?.message || 'Falha ao registrar');
      },
    });
  }

  gotoLogin() { this.router.navigate(['/login']); }
}
