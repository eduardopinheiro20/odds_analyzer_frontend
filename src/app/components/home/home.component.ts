import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="home-container">
      <section class="hero">
        <div class="hero-content">
          <h1>Análise Inteligente de Odds</h1>
          <p>Encontre as melhores oportunidades de apostas esportivas com IA avançada</p>
          <div class="hero-buttons">
            <button class="btn btn-primary" routerLink="/analysis">Começar Análise</button>
            <button class="btn btn-secondary" routerLink="/login">Fazer Login</button>
          </div>
        </div>
        <div class="hero-image">
          <div class="illustration">📈</div>
        </div>
      </section>

      <section class="features">
        <h2>Recursos Principais</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🎯</div>
            <h3>Análise de Odds</h3>
            <p>Compare as melhores odds de múltiplas casas de apostas em tempo real</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📊</div>
            <h3>Dados Estatísticos</h3>
            <p>Acesse histórico de confrontos, forma recente e desfalques dos times</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🤖</div>
            <h3>IA Preditiva</h3>
            <p>Receba recomendações baseadas em análise inteligente de dados</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⭐</div>
            <h3>Favoritos</h3>
            <p>Salve suas análises favoritas e acompanhe seu histórico</p>
          </div>
        </div>
      </section>

      <section class="sports">
        <h2>Esportes Suportados</h2>
        <div class="sports-list">
          <div class="sport-item">⚽ Futebol</div>
          <div class="sport-item">🏀 Basquete</div>
          <div class="sport-item">🎾 Tênis</div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .hero {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      align-items: center;
      padding: 4rem 0;
      background: linear-gradient(135deg, rgba(255, 107, 107, 0.1) 0%, rgba(255, 142, 114, 0.1) 100%);
      border-radius: 12px;
      padding: 4rem;
      margin-bottom: 4rem;
    }

    .hero-content h1 {
      font-size: 3rem;
      font-weight: 700;
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin: 0 0 1rem 0;
    }

    .hero-content p {
      font-size: 1.2rem;
      color: #666;
      margin-bottom: 2rem;
    }

    .hero-buttons {
      display: flex;
      gap: 1rem;
    }

    .btn {
      padding: 1rem 2rem;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      color: white;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(255, 107, 107, 0.3);
    }

    .btn-secondary {
      background-color: white;
      color: #FF6B6B;
      border: 2px solid #FF6B6B;
    }

    .btn-secondary:hover {
      background-color: #FF6B6B;
      color: white;
    }

    .hero-image {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .illustration {
      font-size: 8rem;
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }

    .features {
      margin: 4rem 0;
    }

    .features h2 {
      font-size: 2.5rem;
      text-align: center;
      margin-bottom: 3rem;
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .feature-card {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      text-align: center;
      transition: all 0.3s ease;
    }

    .feature-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 24px rgba(255, 107, 107, 0.2);
    }

    .feature-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .feature-card h3 {
      font-size: 1.3rem;
      margin: 1rem 0;
      color: #333;
    }

    .feature-card p {
      color: #666;
      line-height: 1.6;
    }

    .sports {
      margin: 4rem 0;
      text-align: center;
    }

    .sports h2 {
      font-size: 2.5rem;
      margin-bottom: 3rem;
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .sports-list {
      display: flex;
      justify-content: center;
      gap: 3rem;
      flex-wrap: wrap;
    }

    .sport-item {
      font-size: 1.5rem;
      font-weight: 600;
      padding: 1rem 2rem;
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      color: white;
      border-radius: 8px;
      min-width: 150px;
    }

    @media (max-width: 768px) {
      .hero {
        grid-template-columns: 1fr;
        padding: 2rem;
      }

      .hero-content h1 {
        font-size: 2rem;
      }

      .illustration {
        font-size: 5rem;
      }

      .hero-buttons {
        flex-direction: column;
      }

      .sports-list {
        gap: 1rem;
      }
    }
  `]
})
export class HomeComponent {}
