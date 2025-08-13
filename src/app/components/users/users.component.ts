import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  loading: boolean = false; // Propriedade para controlar o estado de carregamento
  error: string | null = null; // Propriedade para armazenar mensagens de erro

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.getUsers();
  }

  getUsers() {
    this.loading = true;
    this.apiService.getUsers().subscribe({
      next: (response) => {
        // AQUI ESTÁ A MUDANÇA: Verifica se response.data existe antes de atribuir
        if (response.data) {
          this.users = response.data; // Agora TypeScript sabe que response.data é User[]
          console.log('Usuários carregados:', this.users);
        } else {
          // Lida com o cenário onde data é undefined (se o success for true, mas sem dados, por ex.)
          this.error = response.message || 'Dados de usuários não encontrados na resposta.';
          console.warn(this.error, response);
          this.users = []; // Garante que 'users' é um array vazio se não houver dados
        }
      },
      error: (err) => {
        this.error = 'Erro ao carregar usuários: ' + (err.message || 'Erro desconhecido.');
        console.error('Erro ao buscar usuários:', err);
        this.users = []; // Limpa os usuários em caso de erro
      },
      complete: () => {
        this.loading = false; // Finaliza o carregamento, independentemente do sucesso ou erro
        console.log('Busca de usuários concluída.');
      }
    });
  }
}
