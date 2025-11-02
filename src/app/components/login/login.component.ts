import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <h1>{{ isLogin ? 'Login' : 'Cadastro' }}</h1>
        
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="email">Email</label>
            <input 
              type="email" 
              id="email" 
              [(ngModel)]="email" 
              name="email"
              placeholder="seu@email.com"
              required
            >
          </div>

          <div class="form-group">
            <label for="password">Senha</label>
            <input 
              type="password" 
              id="password" 
              [(ngModel)]="password" 
              name="password"
              placeholder="••••••••"
              required
            >
          </div>

          <div *ngIf="!isLogin" class="form-group">
            <label for="confirmPassword">Confirmar Senha</label>
            <input 
              type="password" 
              id="confirmPassword" 
              [(ngModel)]="confirmPassword" 
              name="confirmPassword"
              placeholder="••••••••"
              required
            >
          </div>

          <button type="submit" class="btn-submit">
            {{ isLogin ? 'Entrar' : 'Cadastrar' }}
          </button>
        </form>

        <div class="toggle-form">
          <p>
            {{ isLogin ? 'Não tem conta?' : 'Já tem conta?' }}
            <a (click)="toggleForm()" href="javascript:void(0)">
              {{ isLogin ? 'Cadastre-se' : 'Faça login' }}
            </a>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 100px);
      background: linear-gradient(135deg, rgba(255, 107, 107, 0.1) 0%, rgba(255, 142, 114, 0.1) 100%);
    }

    .login-card {
      background: white;
      padding: 3rem;
      border-radius: 12px;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
      width: 100%;
      max-width: 400px;
    }

    .login-card h1 {
      text-align: center;
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 2rem;
      font-size: 2rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 600;
      color: #333;
    }

    .form-group input {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    .form-group input:focus {
      outline: none;
      border-color: #FF6B6B;
    }

    .btn-submit {
      width: 100%;
      padding: 0.75rem;
      background: linear-gradient(135deg, #FF6B6B 0%, #FF8E72 100%);
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-submit:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(255, 107, 107, 0.3);
    }

    .toggle-form {
      text-align: center;
      margin-top: 1.5rem;
      color: #666;
    }

    .toggle-form a {
      color: #FF6B6B;
      text-decoration: none;
      font-weight: 600;
      cursor: pointer;
    }

    .toggle-form a:hover {
      text-decoration: underline;
    }

    @media (max-width: 480px) {
      .login-card {
        padding: 2rem;
      }
    }
  `]
})
export class LoginComponent {
  isLogin = true;
  email = '';
  password = '';
  confirmPassword = '';

  constructor(private router: Router) {}

  toggleForm() {
    this.isLogin = !this.isLogin;
    this.email = '';
    this.password = '';
    this.confirmPassword = '';
  }

  onSubmit() {
    if (this.isLogin) {
      console.log('Login:', this.email);
      // TODO: Implementar chamada ao backend
    } else {
      if (this.password !== this.confirmPassword) {
        alert('As senhas não coincidem!');
        return;
      }
      console.log('Cadastro:', this.email);
      // TODO: Implementar chamada ao backend
    }
    this.router.navigate(['/analysis']);
  }
}
