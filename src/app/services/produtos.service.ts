import { HttpClient } from '@angular/common/http'; // Importa o recurso para realizar requisições HTTP
import { Injectable } from '@angular/core'; // Permite criar serviços no Angular
import { Observable } from 'rxjs'; // Permite trabalhar com dados recebidos de forma assíncrona
import { Produto } from '../models/produto'; // Importa o modelo de produto

@Injectable({
  providedIn: 'root',
})
export class ProdutosService {
  // Endereço da API responsável por fornecer os produtos
  private apiUrl = 'http://127.0.0.1:8000/produtos';

  // Injeta o HttpClient para realizar requisições à API
  constructor(private http: HttpClient) {}

  // Busca a lista de produtos na API e retorna os dados
  listarProdutos(): Observable<Produto[]> {
    return this.http.get<Produto[]>(this.apiUrl);
  }
}
