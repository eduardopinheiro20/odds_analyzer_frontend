import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="navbar-container">
        <div class="navbar-logo">
          <a routerLink="/">
            <span class="logo-icon">📊</span>
            <span class="logo-text">Odds Analyzer</span>
          </a>
        </div>
        <ul class="navbar-menu">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a></li>
          <li><a routerLink="/analysis" routerLinkActive="active">Análise</a></li>
          <li><a routerLink="/admin" routerLinkActive="active">Admin</a></li>
          <li><a routerLink="/login" class="btn-login">Login</a></li>
        </ul>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      padding: 1rem 0;
      box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .navbar-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 2rem;
    }

    .navbar-logo a {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: white;
      text-decoration: none;
      font-size: 1.5rem;
      font-weight: 700;
    }

    .logo-icon {
      font-size: 2rem;
    }

    .navbar-menu {
      display: flex;
      list-style: none;
      gap: 2rem;
      margin: 0;
      padding: 0;
    }

    .navbar-menu a {
      color: white;
      text-decoration: none;
      font-weight: 500;
      transition: all 0.3s ease;
      padding: 0.5rem 1rem;
      border-radius: 4px;
    }

    .navbar-menu a:hover {
      background-color: rgba(255, 255, 255, 0.2);
    }

    .navbar-menu a.active {
      background-color: rgba(255, 255, 255, 0.3);
      border-bottom: 2px solid white;
    }

    .btn-login {
      background-color: white;
      color: #FF6B6B;
      padding: 0.5rem 1.5rem;
      border-radius: 20px;
      font-weight: 600;
    }

    .btn-login:hover {
      background-color: #f0f0f0;
    }

    @media (max-width: 768px) {
      .navbar-menu {
        gap: 1rem;
      }

      .navbar-container {
        padding: 0 1rem;
      }
    }
  `]
})
export class NavbarComponent {}
