import { Injectable } from '@angular/core';
import { Produto } from '../models/produto';

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {

  // Produtos adicionados ao carrinho
  carrinho: Produto[] = [];

  // Forma de consumo: Comer aqui ou Para viagem
  tipoConsumo: string = '';

  constructor() { 
    
  }

  // Define como o cliente deseja consumir
  definirConsumo(tipo: string) {
    this.tipoConsumo = tipo;
  }

  // Calcula o subtotal dos produtos
  get subtotal(): number {
    return this.carrinho.reduce(
      (total, produto) =>
        total + (produto.preco * produto.quantidade),
      0
    );
  }

  // Calcula a quantidade total de produtos
  get quantidadeItens(): number {
    return this.carrinho.reduce(
      (total, produto) => total + produto.quantidade,
      0
    );
  }

  // Calcula o total da compra
  get total(): number {
    return this.subtotal;
  }

  // Limpa o carrinho
  limparCarrinho() {
    this.carrinho = [];
    this.tipoConsumo = '';
  }


}
