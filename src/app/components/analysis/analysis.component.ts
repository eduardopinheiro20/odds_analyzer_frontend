import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-analysis',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="analysis-container">
      <h1>Análise de Odds em Tempo Real</h1>
      
      <div class="filters">
        <div class="filter-group">
          <label for="sport">Esporte</label>
          <select id="sport" [(ngModel)]="selectedSport" (change)="onSportChange()">
            <option value="">Selecione um esporte</option>
            <option value="soccer">Futebol</option>
            <option value="basketball">Basquete</option>
            <option value="tennis">Tênis</option>
          </select>
        </div>

        <div class="filter-group">
          <label for="league">Liga/Campeonato</label>
          <select id="league" [(ngModel)]="selectedLeague">
            <option value="">Selecione uma liga</option>
            <option *ngFor="let league of leagues" [value]="league">{{ league }}</option>
          </select>
        </div>

        <button class="btn-search" (click)="searchMatches()">Buscar Partidas</button>
      </div>

      <div class="results">
        <div *ngIf="loading" class="loading">
          <p>Carregando dados...</p>
        </div>

        <div *ngIf="!loading && matches.length > 0" class="matches-list">
          <div *ngFor="let match of matches" class="match-card">
            <div class="match-header">
              <h3>{{ match.homeTeam }} vs {{ match.awayTeam }}</h3>
              <span class="match-date">{{ match.date | date:'dd/MM/yyyy HH:mm' }}</span>
            </div>

            <div class="match-body">
              <div class="odds-section">
                <h4>Melhores Odds</h4>
                <div class="odds-grid">
                  <div class="odd-item">
                    <span class="odd-label">{{ match.homeTeam }}</span>
                    <span class="odd-value">{{ match.bestOdd?.homeOdd }}</span>
                  </div>
                  <div class="odd-item">
                    <span class="odd-label">Empate</span>
                    <span class="odd-value">{{ match.bestOdd?.drawOdd }}</span>
                  </div>
                  <div class="odd-item">
                    <span class="odd-label">{{ match.awayTeam }}</span>
                    <span class="odd-value">{{ match.bestOdd?.awayOdd }}</span>
                  </div>
                </div>
              </div>

              <div class="stats-section">
                <h4>Estatísticas</h4>
                <div class="stats-grid">
                  <div class="stat-item">
                    <span class="stat-label">H2H</span>
                    <span class="stat-value">{{ match.h2h }}</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-label">Forma Recente</span>
                    <span class="stat-value">{{ match.recentForm }}</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-label">Desfalques</span>
                    <span class="stat-value">{{ match.injuries }}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="match-footer">
              <div class="ai-score">
                <span class="score-label">Score IA</span>
                <span class="score-value" [ngClass]="'score-' + getScoreClass(match.aiScore)">
                  {{ match.aiScore }}%
                </span>
              </div>
              <button class="btn-favorite" (click)="toggleFavorite(match)">
                {{ match.isFavorite ? '⭐ Favorito' : '☆ Adicionar Favorito' }}
              </button>
            </div>
          </div>
        </div>

        <div *ngIf="!loading && matches.length === 0 && selectedSport" class="no-results">
          <p>Nenhuma partida encontrada para os filtros selecionados.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .analysis-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .analysis-container h1 {
      text-align: center;
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 2rem;
    }

    .filters {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .filter-group {
      display: flex;
      flex-direction: column;
    }

    .filter-group label {
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: #333;
    }

    .filter-group select {
      padding: 0.75rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
    }

    .filter-group select:focus {
      outline: none;
      border-color: #FF6B6B;
    }

    .btn-search {
      align-self: flex-end;
      padding: 0.75rem 2rem;
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-search:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(255, 107, 107, 0.3);
    }

    .results {
      margin-top: 2rem;
    }

    .loading {
      text-align: center;
      padding: 2rem;
      color: #666;
    }

    .matches-list {
      display: grid;
      gap: 1.5rem;
    }

    .match-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      transition: all 0.3s ease;
    }

    .match-card:hover {
      box-shadow: 0 12px 24px rgba(255, 107, 107, 0.2);
      transform: translateY(-4px);
    }

    .match-header {
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      color: white;
      padding: 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .match-header h3 {
      margin: 0;
      font-size: 1.3rem;
    }

    .match-date {
      font-size: 0.9rem;
      opacity: 0.9;
    }

    .match-body {
      padding: 1.5rem;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
    }

    .odds-section h4,
    .stats-section h4 {
      margin: 0 0 1rem 0;
      color: #333;
      font-size: 1.1rem;
    }

    .odds-grid,
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }

    .odd-item,
    .stat-item {
      background: #f5f5f5;
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
    }

    .odd-label,
    .stat-label {
      display: block;
      font-size: 0.9rem;
      color: #666;
      margin-bottom: 0.5rem;
    }

    .odd-value,
    .stat-value {
      display: block;
      font-size: 1.3rem;
      font-weight: 700;
      color: #FF6B6B;
    }

    .match-footer {
      padding: 1.5rem;
      background: #f9f9f9;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid #e0e0e0;
    }

    .ai-score {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .score-label {
      font-weight: 600;
      color: #333;
    }

    .score-value {
      font-size: 1.5rem;
      font-weight: 700;
      padding: 0.5rem 1rem;
      border-radius: 8px;
      color: white;
    }

    .score-high {
      background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
    }

    .score-medium {
      background: linear-gradient(135deg, #FFC107 0%, #FFB300 100%);
    }

    .score-low {
      background: linear-gradient(135deg, #f44336 0%, #da190b 100%);
    }

    .btn-favorite {
      padding: 0.75rem 1.5rem;
      background: white;
      border: 2px solid #FF6B6B;
      color: #FF6B6B;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-favorite:hover {
      background: #FF6B6B;
      color: white;
    }

    .no-results {
      text-align: center;
      padding: 3rem;
      color: #666;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    @media (max-width: 768px) {
      .match-body {
        grid-template-columns: 1fr;
      }

      .odds-grid,
      .stats-grid {
        grid-template-columns: 1fr;
      }

      .match-footer {
        flex-direction: column;
        gap: 1rem;
      }
    }
  `]
})
export class AnalysisComponent implements OnInit {
  selectedSport = '';
  selectedLeague = '';
  leagues: string[] = [];
  matches: any[] = [];
  loading = false;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    // Inicializar com dados de exemplo
    this.loadExampleMatches();
  }

  onSportChange() {
    this.selectedLeague = '';
    this.leagues = this.getLeaguesForSport(this.selectedSport);
  }

  getLeaguesForSport(sport: string): string[] {
    const leagueMap: { [key: string]: string[] } = {
      soccer: ['Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1'],
      basketball: ['NBA', 'EuroLeague'],
      tennis: ['Grand Slams', 'ATP', 'WTA']
    };
    return leagueMap[sport] || [];
  }

  searchMatches() {
    if (!this.selectedSport) {
      alert('Por favor, selecione um esporte');
      return;
    }
    this.loading = true;
    // TODO: Implementar chamada ao backend
    setTimeout(() => {
      this.loading = false;
      this.loadExampleMatches();
    }, 1000);
  }

  loadExampleMatches() {
    this.matches = [
      {
        id: 1,
        homeTeam: 'Manchester United',
        awayTeam: 'Liverpool',
        date: new Date(),
        bestOdd: { homeOdd: 2.50, drawOdd: 3.20, awayOdd: 2.80 },
        h2h: 'Man U: 45% | Draw: 30% | Liverpool: 25%',
        recentForm: 'Man U: VVDVV | Liverpool: VVVVD',
        injuries: 'Man U: 2 | Liverpool: 1',
        aiScore: 78,
        isFavorite: false
      },
      {
        id: 2,
        homeTeam: 'Real Madrid',
        awayTeam: 'Barcelona',
        date: new Date(Date.now() + 86400000),
        bestOdd: { homeOdd: 2.10, drawOdd: 3.50, awayOdd: 3.40 },
        h2h: 'Real: 50% | Draw: 25% | Barca: 25%',
        recentForm: 'Real: VVVVV | Barca: VVDVV',
        injuries: 'Real: 0 | Barca: 3',
        aiScore: 85,
        isFavorite: true
      }
    ];
  }

  toggleFavorite(match: any) {
    match.isFavorite = !match.isFavorite;
  }

  getScoreClass(score: number): string {
    if (score >= 70) return 'high';
    if (score >= 50) return 'medium';
    return 'low';
  }
}
