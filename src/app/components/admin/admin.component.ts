import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-container">
      <h1>Painel Administrativo</h1>

      <div class="admin-tabs">
        <button 
          *ngFor="let tab of tabs" 
          [class.active]="activeTab === tab"
          (click)="activeTab = tab"
          class="tab-button"
        >
          {{ tab }}
        </button>
      </div>

      <div class="admin-content">
        <!-- Aba: Usuários -->
        <div *ngIf="activeTab === 'Usuários'" class="tab-content">
          <h2>Gerenciamento de Usuários</h2>
          <div class="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Email</th>
                  <th>Perfil</th>
                  <th>Data de Cadastro</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let user of users">
                  <td>{{ user.id }}</td>
                  <td>{{ user.email }}</td>
                  <td>
                    <span [class]="'badge badge-' + user.perfil.toLowerCase()">
                      {{ user.perfil }}
                    </span>
                  </td>
                  <td>{{ user.dataCadastro | date:'dd/MM/yyyy' }}</td>
                  <td>
                    <button class="btn-edit">Editar</button>
                    <button class="btn-delete">Deletar</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Aba: Análises -->
        <div *ngIf="activeTab === 'Análises'" class="tab-content">
          <h2>Histórico de Análises</h2>
          <div class="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Usuário</th>
                  <th>Partida</th>
                  <th>Score IA</th>
                  <th>Data</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let analise of analises">
                  <td>{{ analise.id }}</td>
                  <td>{{ analise.usuario }}</td>
                  <td>{{ analise.partida }}</td>
                  <td>
                    <span [class]="'score score-' + getScoreClass(analise.score)">
                      {{ analise.score }}%
                    </span>
                  </td>
                  <td>{{ analise.data | date:'dd/MM/yyyy HH:mm' }}</td>
                  <td>
                    <span [class]="'status status-' + analise.status.toLowerCase()">
                      {{ analise.status }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Aba: Configurações -->
        <div *ngIf="activeTab === 'Configurações'" class="tab-content">
          <h2>Configurações do Sistema</h2>
          <div class="settings-form">
            <div class="setting-group">
              <label for="apiOdds">Chave API - The Odds API</label>
              <input 
                type="password" 
                id="apiOdds" 
                [(ngModel)]="settings.apiOdds"
                placeholder="Insira a chave da API"
              >
            </div>

            <div class="setting-group">
              <label for="apiSports">Chave API - API-Sports</label>
              <input 
                type="password" 
                id="apiSports" 
                [(ngModel)]="settings.apiSports"
                placeholder="Insira a chave da API"
              >
            </div>

            <div class="setting-group">
              <label for="updateInterval">Intervalo de Atualização (horas)</label>
              <input 
                type="number" 
                id="updateInterval" 
                [(ngModel)]="settings.updateInterval"
                min="1"
                max="24"
              >
            </div>

            <div class="setting-group">
              <label for="maxAnalises">Máximo de Análises por Usuário (por dia)</label>
              <input 
                type="number" 
                id="maxAnalises" 
                [(ngModel)]="settings.maxAnalises"
                min="1"
              >
            </div>

            <button class="btn-save" (click)="saveSettings()">Salvar Configurações</button>
          </div>
        </div>

        <!-- Aba: Estatísticas -->
        <div *ngIf="activeTab === 'Estatísticas'" class="tab-content">
          <h2>Estatísticas do Sistema</h2>
          <div class="stats-grid">
            <div class="stat-card">
              <h3>Total de Usuários</h3>
              <p class="stat-number">{{ stats.totalUsuarios }}</p>
            </div>
            <div class="stat-card">
              <h3>Total de Análises</h3>
              <p class="stat-number">{{ stats.totalAnalises }}</p>
            </div>
            <div class="stat-card">
              <h3>Análises Hoje</h3>
              <p class="stat-number">{{ stats.analiseHoje }}</p>
            </div>
            <div class="stat-card">
              <h3>Score Médio IA</h3>
              <p class="stat-number">{{ stats.scoreMedio }}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-container {
      max-width: 1400px;
      margin: 0 auto;
    }

    .admin-container h1 {
      text-align: center;
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 2rem;
    }

    .admin-tabs {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
      background: white;
      padding: 1rem;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .tab-button {
      padding: 0.75rem 1.5rem;
      background: #f0f0f0;
      border: 2px solid transparent;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .tab-button:hover {
      background: #e0e0e0;
    }

    .tab-button.active {
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      color: white;
      border-color: #FF6B6B;
    }

    .admin-content {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .tab-content h2 {
      color: #333;
      margin-bottom: 1.5rem;
      border-bottom: 2px solid #FF6B6B;
      padding-bottom: 1rem;
    }

    .table-container {
      overflow-x: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    table thead {
      background: #f5f5f5;
    }

    table th {
      padding: 1rem;
      text-align: left;
      font-weight: 600;
      color: #333;
      border-bottom: 2px solid #e0e0e0;
    }

    table td {
      padding: 1rem;
      border-bottom: 1px solid #e0e0e0;
    }

    table tbody tr:hover {
      background: #f9f9f9;
    }

    .badge {
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .badge-admin {
      background: #FF6B6B;
      color: white;
    }

    .badge-usuario {
      background: #4CAF50;
      color: white;
    }

    .btn-edit,
    .btn-delete {
      padding: 0.5rem 1rem;
      margin-right: 0.5rem;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-edit {
      background: #4CAF50;
      color: white;
    }

    .btn-edit:hover {
      background: #45a049;
    }

    .btn-delete {
      background: #f44336;
      color: white;
    }

    .btn-delete:hover {
      background: #da190b;
    }

    .score {
      padding: 0.5rem 1rem;
      border-radius: 6px;
      font-weight: 600;
      color: white;
    }

    .score-high {
      background: #4CAF50;
    }

    .score-medium {
      background: #FFC107;
    }

    .score-low {
      background: #f44336;
    }

    .status {
      padding: 0.5rem 1rem;
      border-radius: 6px;
      font-weight: 600;
      color: white;
    }

    .status-ativo {
      background: #4CAF50;
    }

    .status-inativo {
      background: #9E9E9E;
    }

    .settings-form {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .setting-group {
      display: flex;
      flex-direction: column;
    }

    .setting-group label {
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: #333;
    }

    .setting-group input {
      padding: 0.75rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
    }

    .setting-group input:focus {
      outline: none;
      border-color: #FF6B6B;
    }

    .btn-save {
      grid-column: 1 / -1;
      padding: 0.75rem 2rem;
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-save:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(255, 107, 107, 0.3);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
    }

    .stat-card {
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      color: white;
      padding: 2rem;
      border-radius: 12px;
      text-align: center;
    }

    .stat-card h3 {
      margin: 0 0 1rem 0;
      font-size: 1rem;
      opacity: 0.9;
    }

    .stat-number {
      margin: 0;
      font-size: 2.5rem;
      font-weight: 700;
    }

    @media (max-width: 768px) {
      .admin-tabs {
        flex-direction: column;
      }

      .tab-button {
        width: 100%;
      }

      .settings-form {
        grid-template-columns: 1fr;
      }

      .btn-save {
        grid-column: 1;
      }
    }
  `]
})
export class AdminComponent implements OnInit {
  activeTab = 'Usuários';
  tabs = ['Usuários', 'Análises', 'Configurações', 'Estatísticas'];

  users: any[] = [];
  analises: any[] = [];
  settings: any = {};
  stats: any = {};

  ngOnInit() {
    this.loadUsers();
    this.loadAnalises();
    this.loadSettings();
    this.loadStats();
  }

  loadUsers() {
    this.users = [
      { id: 1, email: 'user1@example.com', perfil: 'USUARIO', dataCadastro: new Date('2024-01-15') },
      { id: 2, email: 'user2@example.com', perfil: 'USUARIO', dataCadastro: new Date('2024-01-20') },
      { id: 3, email: 'admin@example.com', perfil: 'ADMIN', dataCadastro: new Date('2024-01-01') }
    ];
  }

  loadAnalises() {
    this.analises = [
      { id: 1, usuario: 'user1@example.com', partida: 'Man U vs Liverpool', score: 78, data: new Date(), status: 'Ativo' },
      { id: 2, usuario: 'user2@example.com', partida: 'Real Madrid vs Barcelona', score: 85, data: new Date(Date.now() - 86400000), status: 'Ativo' }
    ];
  }

  loadSettings() {
    this.settings = {
      apiOdds: '',
      apiSports: '',
      updateInterval: 24,
      maxAnalises: 100
    };
  }

  loadStats() {
    this.stats = {
      totalUsuarios: 150,
      totalAnalises: 1250,
      analiseHoje: 45,
      scoreMedio: 72
    };
  }

  saveSettings() {
    alert('Configurações salvas com sucesso!');
    // TODO: Implementar chamada ao backend
  }

  getScoreClass(score: number): string {
    if (score >= 70) return 'high';
    if (score >= 50) return 'medium';
    return 'low';
  }
}
