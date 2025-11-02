import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  // Autenticação
  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, { email, password });
  }

  register(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register`, { email, password });
  }

  // Partidas
  getPartida(partidaId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/partidas/${partidaId}`);
  }

  getOdds(sportKey: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/partidas/${sportKey}/odds`);
  }

  // IA
  analyzeMatch(partidaId: number, sportKey: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/ai/analyze/${partidaId}`, {
      params: { sportKey }
    });
  }

  // Análises
  getAnalises(usuarioId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/analises?usuarioId=${usuarioId}`);
  }

  getFavoritos(usuarioId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/analises/favoritos?usuarioId=${usuarioId}`);
  }

  saveAnalise(analise: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/analises`, analise);
  }

  toggleFavorito(analiseId: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/analises/${analiseId}/favorito`, {});
  }

  // Admin
  getUsuarios(): Observable<any> {
    return this.http.get(`${this.apiUrl}/admin/usuarios`);
  }

  deleteUsuario(usuarioId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/admin/usuarios/${usuarioId}`);
  }

  getConfigurações(): Observable<any> {
    return this.http.get(`${this.apiUrl}/admin/configuracoes`);
  }

  saveConfiguracoes(config: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/admin/configuracoes`, config);
  }

  getEstatisticas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/admin/estatisticas`);
  }
}
